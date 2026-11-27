import { localizedWhatsApp, microcopy, translations, implantWhatsAppMessages, type Locale } from "@/i18n/translations";

/** Only configured options become part of the prefilled patient message. */
export function getTriageMessage(reasons: readonly string[], locale: Locale = "pt"): string {
  const allowed = translations[locale].triage.reasons;
  const selected = Array.from(new Set(reasons)).filter((reason) => allowed.includes(reason));
  if (!selected.length) return localizedWhatsApp(locale, "lpClinicoGeral");
  return `${microcopy[locale].triagePrefix} ${selected.join("; ")}.`;
}

export function getImplantSolutionMessage(id: string, locale: Locale = "pt"): string {
  return implantWhatsAppMessages[locale][id] ?? localizedWhatsApp(locale, "lpImplantes");
}
