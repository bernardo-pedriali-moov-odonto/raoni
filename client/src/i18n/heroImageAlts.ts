import type { Locale, PageSlug } from "./translations";

export const heroImageAlts: Record<Locale, Record<Exclude<PageSlug, "home">, string>> = {
  pt: {
    "clinico-geral": "Atendimento odontológico com profissional usando máscara e luvas.",
    lentes: "Planejamento digital de um sorriso em um tablet.",
    implantes: "Detalhe de um sorriso para ilustrar a página de implantes.",
  },
  es: {
    "clinico-geral": "Atención dental con una profesional que usa mascarilla y guantes.",
    lentes: "Planificación digital de una sonrisa en una tableta.",
    implantes: "Detalle de una sonrisa para ilustrar la página de implantes.",
  },
  en: {
    "clinico-geral": "Dental care by a clinician wearing a mask and gloves.",
    lentes: "Digital smile planning on a tablet.",
    implantes: "Close-up of a smile illustrating the dental implants page.",
  },
};
