import { useEffect } from "react";
import { useLocale } from "@/i18n/useLocale";
import { pageMetadata, publicSiteOrigin } from "@/config/seo";
import { syncClinicSchema } from "@/config/clinicSchema";

export function usePageMetadata(title: string, description: string) {
  const { copy, locale, slug } = useLocale();
  useEffect(() => {
    const metadata = pageMetadata(locale, slug);
    syncClinicSchema(document);
    document.documentElement.lang = copy.language;
    document.title = title;
    const setMeta = (attribute: "name" | "property", key: string, content: string) => {
      let node = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!node) {
        node = document.createElement("meta");
        node.setAttribute(attribute, key);
        document.head.appendChild(node);
      }
      node.content = content;
    };
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:locale", metadata.ogLocale);
    setMeta("property", "og:url", metadata.canonical);
    setMeta("property", "og:image", `${publicSiteOrigin}/images/clinica-planejamento.jpg`);
    const setLink = (selector: string, attributes: Record<string, string>) => {
      let node = document.querySelector<HTMLLinkElement>(selector);
      if (!node) {
        node = document.createElement("link");
        document.head.appendChild(node);
      }
      Object.entries(attributes).forEach(([name, value]) => node!.setAttribute(name, value));
    };
    setLink('link[rel="canonical"]', { rel: "canonical", href: metadata.canonical });
    // Replace the complete set so a language/page change cannot retain old targets.
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(node => node.remove());
    metadata.alternates.forEach(alternate => setLink(
      `link[rel="alternate"][hreflang="${alternate.language}"]`,
      { rel: "alternate", hreflang: alternate.language, href: alternate.href },
    ));
  }, [copy.language, locale, slug, title, description]);
}
