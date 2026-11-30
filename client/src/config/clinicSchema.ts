import { siteConfig } from "./siteConfig";

export const clinicSchemaId = "raoni-business-schema";

/** Explicit allowlist: unconfirmed hours, responsible dentist and bios stay out. */
export function clinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalClinic"],
    "@id": `${siteConfig.publicUrl}/#clinic`,
    name: siteConfig.brandName,
    url: siteConfig.publicUrl,
    telephone: `+${siteConfig.whatsappNumber}`,
    sameAs: [siteConfig.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.zipCode,
      addressCountry: siteConfig.address.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${siteConfig.whatsappNumber}`,
      availableLanguage: [...siteConfig.availableLanguages],
    },
  };
}

/** JSON inside a script is raw text, not HTML-entity-encoded content. */
export function clinicSchemaJson() {
  return JSON.stringify(clinicSchema())
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

/** Reuse the pre-rendered node across page/language changes and Strict Mode. */
export function syncClinicSchema(document: Document) {
  let script = document.getElementById(clinicSchemaId);
  if (!script) {
    script = document.createElement("script");
    script.id = clinicSchemaId;
    document.head.appendChild(script);
  }
  script.setAttribute("type", "application/ld+json");
  script.textContent = clinicSchemaJson();
}
