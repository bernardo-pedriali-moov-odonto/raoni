import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import type { RequestHandler } from "express";
import type { Pool } from "pg";
import { pool } from "./db";

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds: number;
}

export interface LeadRateLimitStore {
  consume(key: string, limit: number, windowSeconds: number): Promise<RateLimitDecision>;
  prune(): Promise<void>;
}

export class PostgresLeadRateLimitStore implements LeadRateLimitStore {
  constructor(private readonly connection: Pool = pool) {}

  async consume(key: string, limit: number, windowSeconds: number): Promise<RateLimitDecision> {
    // A single atomic upsert serializes competing instances. Database time avoids
    // clock skew; blocked requests do not extend the window or grow the counter.
    const { rows } = await this.connection.query<{ allowed: boolean; retry: number }>(`
      INSERT INTO lead_rate_limits AS current (key, hits, resets_at)
      VALUES ($1, 1, statement_timestamp() + $3 * interval '1 second')
      ON CONFLICT (key) DO UPDATE SET
        hits = CASE WHEN current.resets_at <= statement_timestamp() THEN 1
                    ELSE LEAST(current.hits + 1, $2 + 1) END,
        resets_at = CASE WHEN current.resets_at <= statement_timestamp()
                         THEN statement_timestamp() + $3 * interval '1 second'
                         ELSE current.resets_at END
      RETURNING hits <= $2 AS allowed,
        GREATEST(1, CEIL(EXTRACT(EPOCH FROM (resets_at - statement_timestamp()))))::int AS retry
    `, [key, limit, windowSeconds]);
    if (!rows[0]) throw new Error("Missing rate-limit decision");
    return { allowed: rows[0].allowed, retryAfterSeconds: rows[0].retry };
  }

  async prune() {
    // Indexed, bounded cleanup on traffic; no per-instance scheduler or startup DDL.
    await this.connection.query(`
      DELETE FROM lead_rate_limits WHERE key IN (
        SELECT key FROM lead_rate_limits WHERE resets_at <= statement_timestamp()
        ORDER BY resets_at LIMIT 100
      ) AND resets_at <= statement_timestamp()
    `);
  }
}

export const leadLimits = {
  requests: { limit: 300, seconds: 60 },
  browserRequests: { limit: 20, seconds: 60 },
  submissions: { limit: 100, seconds: 15 * 60 },
  browserSubmissions: { limit: 5, seconds: 15 * 60 },
  contact: { limit: 3, seconds: 15 * 60 },
} as const;

const cookieName = "raoni_lead_visitor";
const visitorLifetime = 24 * 60 * 60;

export function createLeadProtection({
  store = new PostgresLeadRateLimitStore(),
  secret = () => process.env.SESSION_SECRET,
  secureCookies = process.env.NODE_ENV === "production",
}: {
  store?: LeadRateLimitStore;
  secret?: () => string | undefined;
  secureCookies?: boolean;
} = {}) {
  const visitors = new WeakMap<object, string>();

  function digest(value: string) {
    const key = secret();
    if (!key) throw new Error("Lead protection secret unavailable");
    return createHmac("sha256", key).update(`lead-protection:v1:${value}`).digest("hex");
  }

  function visitor(cookie: string | undefined) {
    const token = cookie?.split(";").map((part) => part.trim())
      .find((part) => part.startsWith(`${cookieName}=`))?.slice(cookieName.length + 1);
    if (token && /^[0-9a-f-]{36}\.\d{10}\.[0-9a-f]{64}$/.test(token)) {
      const [id, issued, signature] = token.split(".");
      const age = Date.now() / 1000 - Number(issued);
      const expected = digest(`${id}.${issued}`);
      if (age >= 0 && age < visitorLifetime
        && timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return { id };
    }
    const id = randomUUID();
    const issued = Math.floor(Date.now() / 1000);
    return { id, token: `${id}.${issued}.${digest(`${id}.${issued}`)}` };
  }

  function unavailable(res: Parameters<RequestHandler>[1]) {
    // Never log the exception: driver errors can contain parameters or secrets.
    console.error("Lead protection unavailable");
    res.setHeader("Retry-After", "60");
    res.status(503).json({
      message: "Não foi possível enviar sua solicitação agora. Tente novamente em instantes ou fale conosco pelo WhatsApp.",
    });
  }

  async function check(res: Parameters<RequestHandler>[1], scope: string, policy: { limit: number; seconds: number }) {
    const decision = await store.consume(`lead:v1:${scope}`, policy.limit, policy.seconds);
    if (decision.allowed) return true;
    res.setHeader("Retry-After", String(decision.retryAfterSeconds));
    res.status(429).json({
      message: "Recebemos muitas tentativas em pouco tempo. Aguarde o prazo indicado e tente novamente, ou fale conosco pelo WhatsApp.",
      retryAfterSeconds: decision.retryAfterSeconds,
    });
    return false;
  }

  const requests: RequestHandler = async (req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      // The global guard is deliberately independent of cookies, phone numbers
      // and untrusted forwarding headers. Rotating identifiers cannot bypass it.
      if (!await check(res, "requests", leadLimits.requests)) return;
      const identity = visitor(req.headers.cookie);
      if (identity.token) {
        res.cookie(cookieName, identity.token, {
          httpOnly: true, sameSite: "lax", secure: secureCookies,
          maxAge: visitorLifetime * 1000, path: "/api/leads",
        });
      }
      visitors.set(req, identity.id);
      if (!await check(res, `browser-requests:${digest(identity.id)}`, leadLimits.browserRequests)) return;
      await store.prune();
      next();
    } catch {
      unavailable(res);
    }
  };

  // Called only after shared validation, so equivalent WhatsApp formats share a key.
  async function submission(req: Parameters<RequestHandler>[0], res: Parameters<RequestHandler>[1], whatsapp: string) {
    try {
      const id = visitors.get(req);
      if (!id) throw new Error("Missing visitor identity");
      // Rejected attempts count, but never postpone expiry.
      return await check(res, `contact:${digest(whatsapp)}`, leadLimits.contact)
        && await check(res, `browser-submissions:${digest(id)}`, leadLimits.browserSubmissions)
        && await check(res, "submissions", leadLimits.submissions);
    } catch {
      unavailable(res);
      return false;
    }
  }

  return { requests, submission };
}
