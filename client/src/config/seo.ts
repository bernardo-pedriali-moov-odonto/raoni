import { localePath, translations, type Locale, type PageSlug } from "../i18n/translations";
import { siteConfig } from "./siteConfig";

// Confirmed by the clinic for the static Hostinger/HostGator export.
export const publicSiteOrigin = siteConfig.publicUrl;
export const seoLocales: Locale[] = ["pt", "es", "en"];
export const seoPages: PageSlug[] = ["home", "clinico-geral", "lentes", "implantes"];

export function pageMetadata(locale: Locale, slug: PageSlug) {
  const copy = translations[locale];
  const page = slug === "home" ? copy.home : copy.specialty[slug];
  return {
    title: slug === "home" ? `Raoni Odontologia Estética | ${copy.home.eyebrow}` : copy.specialty[slug].title,
    description: slug === "home" ? copy.home.subheadline : copy.specialty[slug].description,
    headline: page.headline,
    language: copy.language,
    ogLocale: locale === "pt" ? "pt_BR" : locale === "es" ? "es_ES" : "en_US",
    canonical: `${publicSiteOrigin}${localePath(locale, slug)}`,
    alternates: [
      ...seoLocales.map((language) => ({
        language: translations[language].language,
        href: `${publicSiteOrigin}${localePath(language, slug)}`,
      })),
      { language: "x-default", href: `${publicSiteOrigin}${localePath("pt", slug)}` },
    ],
  };
}
