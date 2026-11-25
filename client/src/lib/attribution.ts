export const attributionKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "gclid", "fbclid"] as const;
type Attribution = Partial<Record<(typeof attributionKeys)[number], string>>;
let sessionAttribution: Attribution = {};

export function getAttribution(): Attribution {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem("raoni-attribution") || "{}");
    if (stored && typeof stored === "object") {
      for (const key of attributionKeys) {
        const value = (stored as Record<string, unknown>)[key];
        if (typeof value === "string") sessionAttribution[key] = value.slice(0, 500);
      }
    }
  } catch {
    // Attribution is optional; blocked storage must not prevent a patient's request.
    console.warn("Armazenamento de origem da visita indisponível nesta sessão.");
  }
  const params = new URLSearchParams(window.location.search);
  for (const key of attributionKeys) {
    const value = params.get(key);
    if (value) sessionAttribution[key] = value.slice(0, 500);
  }
  return { ...sessionAttribution };
}

export function captureAttribution() {
  const attribution = getAttribution();
  try {
    sessionStorage.setItem("raoni-attribution", JSON.stringify(attribution));
  } catch {
    console.warn("A origem da visita será mantida apenas enquanto esta página estiver aberta.");
  }
}
