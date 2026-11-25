import assert from "node:assert/strict";
import { test } from "node:test";
import type { AddressInfo } from "node:net";
import express from "express";
import { registerLeadRoutes } from "./leads";
import { createLeadProtection, leadLimits, type LeadRateLimitStore } from "./lead-protection";
import { leadInterests } from "../shared/leads";
import { leadRetrySeconds } from "../client/src/lib/lead-retry";

const input = { name: "Contato Sintetico", whatsapp: "11999990000", interest: leadInterests[0] };

class TestStore implements LeadRateLimitStore {
  now = 0;
  counters = new Map<string, { hits: number; until: number }>();
  async consume(key: string, limit: number, seconds: number) {
    let counter = this.counters.get(key);
    if (!counter || counter.until <= this.now) {
      counter = { hits: 0, until: this.now + seconds };
      this.counters.set(key, counter);
    }
    counter.hits++;
    return { allowed: counter.hits <= limit, retryAfterSeconds: counter.until - this.now };
  }
  async prune() {}
}

async function withApi(
  store: LeadRateLimitStore,
  run: (post: (body?: unknown, cookie?: string, headers?: Record<string, string>) => Promise<Response>, saved: () => number) => Promise<void>,
) {
  let saved = 0;
  const app = express();
  registerLeadRoutes(app, { async createLead(lead) { saved++; return lead; } }, createLeadProtection({
    store, secret: () => "test-only-secret", secureCookies: true,
  }));
  const server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const post = (body: unknown = input, cookie?: string, headers?: Record<string, string>) => fetch(
    `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(cookie ? { Cookie: cookie } : {}), ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    },
  );
  try { await run(post, () => saved); }
  finally { await new Promise<void>((resolve) => server.close(() => resolve())); }
}

function phone(index: number) { return `119${String(index).padStart(8, "0")}`; }
function cookie(response: Response) { return response.headers.get("set-cookie")!.split(";")[0]; }

test("contact limit ignores cookie resets, spoofed forwarding headers and phone formatting; recovers without extending expiry", async () => {
  const store = new TestStore();
  await withApi(store, async (post, saved) => {
    for (let i = 0; i < leadLimits.contact.limit; i++) {
      assert.equal((await post()).status, 201);
    }
    store.now = 10;
    const blocked = await post({ ...input, whatsapp: "(11) 99999-0000" }, undefined, {
      "X-Forwarded-For": "203.0.113.2", "X-Real-IP": "203.0.113.3",
    });
    assert.equal(blocked.status, 429);
    assert.equal(blocked.headers.get("cache-control"), "no-store");
    assert.equal(blocked.headers.get("retry-after"), "890");
    assert.equal((await blocked.json()).retryAfterSeconds, 890);
    assert.equal(saved(), 3);
    // Other people on the same network are not blocked by this contact's limit.
    assert.equal((await post({ ...input, whatsapp: phone(1) })).status, 201);
    store.now = 899;
    assert.equal((await post()).headers.get("retry-after"), "1");
    store.now = 900;
    assert.equal((await post()).status, 201);
  });
});

test("a signed browser cookie limits changing contacts, and is HttpOnly, Secure and SameSite", async () => {
  const store = new TestStore();
  await withApi(store, async (post, saved) => {
    const first = await post({ ...input, whatsapp: phone(10) });
    const identity = cookie(first);
    assert.match(first.headers.get("set-cookie")!, /HttpOnly/);
    assert.match(first.headers.get("set-cookie")!, /Secure/);
    assert.match(first.headers.get("set-cookie")!, /SameSite=Lax/);
    for (let i = 1; i < leadLimits.browserSubmissions.limit; i++) {
      assert.equal((await post({ ...input, whatsapp: phone(i + 10) }, identity)).status, 201);
    }
    assert.equal((await post({ ...input, whatsapp: phone(20) }, identity)).status, 429);
    assert.equal(saved(), 5);
    assert.equal((await post({ ...input, whatsapp: phone(21) })).status, 201);
  });
});

test("invalid and malformed bodies are throttled before validation and automatically recover", async () => {
  const store = new TestStore();
  await withApi(store, async (post, saved) => {
    const first = await post("{");
    assert.equal(first.status, 400);
    const identity = cookie(first);
    for (let i = 1; i < leadLimits.browserRequests.limit; i++) {
      assert.equal((await post({}, identity)).status, 400);
    }
    assert.equal((await post({}, identity)).status, 429);
    assert.equal(saved(), 0);
    store.now = 60;
    assert.equal((await post(input, identity)).status, 201);
    const tooLarge = await post({ ...input, observations: "x".repeat(40000) }, identity);
    assert.equal(tooLarge.status, 413);
    assert.match((await tooLarge.json()).message, /Reduza/);
  });
});

test("global limits survive cookie rotation and varied contact details", async () => {
  const store = new TestStore();
  await withApi(store, async (post, saved) => {
    for (let i = 0; i < leadLimits.submissions.limit; i++) {
      assert.equal((await post({ ...input, whatsapp: phone(i) })).status, 201);
    }
    assert.equal((await post({ ...input, whatsapp: phone(200) })).status, 429);
    assert.equal(saved(), leadLimits.submissions.limit);
    assert.ok([...store.counters.keys()].every((key) => !key.includes(input.whatsapp)));
    store.now = 900;
    assert.equal((await post({ ...input, whatsapp: phone(201) })).status, 201);
  });
});

test("the global request ceiling also bounds invalid requests without cookies", async () => {
  const store = new TestStore();
  await withApi(store, async (post, saved) => {
    for (let i = 0; i < leadLimits.requests.limit; i++) assert.equal((await post({})).status, 400);
    assert.equal((await post({})).status, 429);
    assert.equal(saved(), 0);
    store.now = 60;
    assert.equal((await post({})).status, 400);
  });
});

test("parser and protection failures do not leak personal data, cookies or database errors", async () => {
  const logs: string[] = [];
  const original = console.error;
  console.error = (...values) => { logs.push(values.join(" ")); };
  try {
    await withApi(new TestStore(), async (post) => {
      const response = await post('{"name":"PRIVATE_SENTINEL", "whatsapp":"11999990000",');
      assert.equal(response.status, 400);
      assert.ok(!(await response.text()).includes("PRIVATE_SENTINEL"));
    });
    await withApi({
      async consume() { throw new Error("PRIVATE_SENTINEL 11999990000 secret-cookie SQL"); },
      async prune() {},
    }, async (post, saved) => {
      const response = await post();
      assert.equal(response.status, 503);
      assert.equal(response.headers.get("retry-after"), "60");
      assert.match((await response.json()).message, /Tente novamente/);
      assert.equal(saved(), 0);
    });
    assert.deepEqual(logs, ["Lead protection unavailable"]);
  } finally { console.error = original; }
});

test("client honors Retry-After and supplies a recoverable fallback", () => {
  assert.equal(leadRetrySeconds(429, "75", 2), 75);
  assert.equal(leadRetrySeconds(429, null, 120), 120);
  assert.equal(leadRetrySeconds(429, "invalid", undefined), 60);
  assert.equal(leadRetrySeconds(429, "-20", -20), 60);
  assert.equal(leadRetrySeconds(429, "Wed, 25 Nov 2026 10:01:00 GMT", undefined, Date.parse("2026-11-25T10:00:00Z")), 60);
  assert.equal(leadRetrySeconds(503, "60", undefined), 60);
  assert.equal(leadRetrySeconds(400, null, undefined), 0);
});
