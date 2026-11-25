import { randomUUID } from "node:crypto";
import type { Express } from "express";
import { leadSchema, type LeadInput, type StoredLead } from "../shared/leads";
import { storage, type LeadStorage } from "./storage";

export async function persistLead(input: LeadInput, repository: LeadStorage = storage) {
  const lead: StoredLead = {
    id: randomUUID(),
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

export function registerLeadRoutes(app: Express, repository: LeadStorage = storage) {
  app.post("/api/leads", async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: parsed.error.issues[0].message,
        field: parsed.error.issues[0].path.join("."),
      });
      return;
    }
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
