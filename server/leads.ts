import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import type { Express } from "express";
import { leadSchema, type LeadInput } from "../shared/leads";

// Deliberately kept outside public/ and excluded from source control/deploy bundles.
export const leadsDirectory = resolve(".local/private/leads");

export async function persistLead(input: LeadInput, directory = leadsDirectory) {
  const lead = {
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
  await mkdir(directory, { recursive: true, mode: 0o700 });
  await writeFile(join(directory, `${lead.id}.json`), JSON.stringify(lead, null, 2), {
    encoding: "utf8", mode: 0o600, flag: "wx",
  });
  return lead;
}

export function registerLeadRoutes(app: Express) {
  app.post("/api/leads", async (req, res, next) => {
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        message: parsed.error.issues[0].message,
        field: parsed.error.issues[0].path.join("."),
      });
      return;
    }
    try {
      const lead = await persistLead(parsed.data);
      res.status(201).json({
        id: lead.id,
        createdAt: lead.createdAt,
        message: "Solicitação recebida. Nossa equipe entrará em contato para alinhar seu horário.",
      });
    } catch (error) {
      next(error);
    }
  });
}
