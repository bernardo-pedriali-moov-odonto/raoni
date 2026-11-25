import { siteConfig } from "@/config/siteConfig";

/** Only configured options become part of the prefilled patient message. */
export function getTriageMessage(reasons: readonly string[]): string {
  const selected = siteConfig.generalTriageReasons.filter((reason) => reasons.includes(reason));
  if (!selected.length) return siteConfig.whatsappMessages.lpClinicoGeral;
  return `Olá! Vim pela página de Clínico Geral da Raoni e gostaria de agendar uma avaliação por conta de: ${selected.join("; ")}.`;
}

export function getImplantSolutionMessage(id: string): string {
  return siteConfig.implantSolutions.find((solution) => solution.id === id)?.whatsappMessage
    ?? siteConfig.whatsappMessages.lpImplantes;
}
