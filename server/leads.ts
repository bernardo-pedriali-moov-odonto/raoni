import { randomUUID } from "node:crypto";
import express, { type Express, type ErrorRequestHandler, type Request, type Response } from "express";
import { leadSchema, type LeadInput, type StoredLead } from "../shared/leads";
import { storage, type LeadStorage } from "./storage";
import { createLeadProtection } from "./lead-protection";

export async function persistLead(input: LeadInput, repository: LeadStorage = storage) {
  const lead: StoredLead = {
    id: randomUUID(),
    pageOrigin: input.pageOrigin,
    createdAt: new Date().toISOString(),
    source: "raoni-website",
    status: "new",
    contact: { name: input.name, whatsapp: input.whatsapp },
    interest: input.interest,
    observations: input.observations ?? "",
    attribution: {
      utm_source: input.utm_source ?? null,
      utm_medium: input.utm_medium ?? null,
      utm_campaign: input.utm_campaign ?? null,
      utm_term: input.utm_term ?? null,
      gclid: input.gclid ?? null,
      fbclid: input.fbclid ?? null,
    },
    integration: { crm: "pending", clinicorp: "pending" },
  };
  // Await the committed database write. There is deliberately no local-file fallback.
  return await repository.createLead(lead);
}

export function registerLeadRoutes(
  app: Express,
  repository: LeadStorage = storage,
  protection = createLeadProtection(),
) {
  const invalidBody: ErrorRequestHandler = (error, _req, res, _next) => {
    // JSON parser errors contain the raw body: never forward or log them.
    res.status(error?.type === "entity.too.large" ? 413 : 400).json({
      message: error?.type === "entity.too.large"
        ? "Sua solicitação excedeu o tamanho permitido. Reduza a mensagem e tente novamente."
        : "Não foi possível ler sua solicitação. Confira os campos e tente novamente.",
    });
  };
  app.post("/api/leads", protection.requests, express.json({ limit: "32kb" }), invalidBody, async (req: Request, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: parsed.error.issues[0].message,
        field: parsed.error.issues[0].path.join("."),
      });
      return;
    }
    if (!await protection.submission(req, res, parsed.data.whatsapp)) return;
    try {
      const lead = await persistLead(parsed.data, repository);
      res.status(201).json({
        id: lead.id,
        createdAt: lead.createdAt,
        message: "Solicitação recebida. Nossa equipe entrará em contato para alinhar seu horário.",
      });
    } catch {
      // Database errors may contain SQL parameters, credentials or contact details.
      // Do not send them to the client or forward them to the generic error logger.
      console.error("Lead persistence failed");
      res.status(503).json({
        message: "Não foi possível salvar sua solicitação agora. Tente novamente ou fale conosco pelo WhatsApp.",
      });
    }
  });
}
