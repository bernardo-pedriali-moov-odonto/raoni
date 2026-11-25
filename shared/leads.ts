import { z } from "zod";

export const leadInterests = [
  "Reabilitação Oral / Casos Complexos",
  "Troca de Próteses ou Coroas Antigas",
  "Implantes Dentários",
  "Dor na Mandíbula / Mastigação",
  "Facetas Cerâmicas",
  "Alinhadores / Endodontia",
  "Clínico Geral / Prevenção",
] as const;

export const leadPageOrigins = ["home", "clinico-geral", "lentes", "implantes"] as const;
export type LeadPageOrigin = (typeof leadPageOrigins)[number];

const attribution = z.string().trim().max(500).optional();

export const leadSchema = z.object({
  pageOrigin: z.enum(leadPageOrigins).default("home"),
  name: z.string().trim().min(3, "Informe seu nome completo.").max(150)
    .refine((value) => value.split(/\s+/).length >= 2, "Informe nome e sobrenome."),
  whatsapp: z.string().max(30).transform((value) => value.replace(/\D/g, ""))
    .refine((value) => /^[1-9]{2}9\d{8}$/.test(value), "Informe um WhatsApp com DDD e 9 dígitos."),
  interest: z.enum(leadInterests, { errorMap: () => ({ message: "Selecione o principal interesse." }) }),
  observations: z.string().trim().max(2000, "Use até 2.000 caracteres.").optional(),
  utm_source: attribution,
  utm_medium: attribution,
  utm_campaign: attribution,
  utm_term: attribution,
  gclid: attribution,
  fbclid: attribution,
});

export type LeadInput = z.infer<typeof leadSchema>;

export interface StoredLead {
  id: string;
  pageOrigin: LeadPageOrigin;
  createdAt: string;
  source: string;
  status: string;
  contact: { name: string; whatsapp: string };
  interest: string;
  observations: string;
  attribution: Record<"utm_source" | "utm_medium" | "utm_campaign" | "utm_term" | "gclid" | "fbclid", string | null>;
  integration: { crm: string; clinicorp: string };
}
