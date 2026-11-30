import { pageMetadata, publicSiteOrigin, seoLocales, seoPages } from "../client/src/config/seo";
import { localePath, type Locale, type PageSlug } from "../client/src/i18n/translations";
import { clinicSchemaId, clinicSchemaJson } from "../client/src/config/clinicSchema";

export const escapeHtml = (value: string) => value
  .replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export function localizedHtml(template: string, locale: Locale, slug: PageSlug, markup: string) {
  const metadata = pageMetadata(locale, slug);
  let html = template.replace(/<html lang="[^"]*">/, `<html lang="${metadata.language}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
  for (const [attribute, name, value] of [
    ["name", "description", metadata.description],
    ["property", "og:title", metadata.title],
    ["property", "og:description", metadata.description],
    ["property", "og:locale", metadata.ogLocale],
  ]) {
    html = html.replace(new RegExp(`<meta ${attribute}="${name}" content="[^"]*"\\s*/?>`),
      `<meta ${attribute}="${name}" content="${escapeHtml(value)}" />`);
  }
  return html.replace("</head>", [
    `<link rel="canonical" href="${metadata.canonical}" />`,
    ...metadata.alternates.map(link => `<link rel="alternate" hreflang="${link.language}" href="${link.href}" />`),
    `<meta property="og:url" content="${metadata.canonical}" />`,
    `<script id="${clinicSchemaId}" type="application/ld+json">${clinicSchemaJson()}</script>`,
    "</head>",
  ].join("\n    "));
}

export function sitemapXml() {
  const urls = seoPages.flatMap(slug => seoLocales.map(locale => {
    const metadata = pageMetadata(locale, slug);
    return `  <url>
    <loc>${metadata.canonical}</loc>
${metadata.alternates.map(link => `    <xhtml:link rel="alternate" hreflang="${link.language}" href="${link.href}" />`).join("\n")}
  </url>`;
  }));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

export const robotsTxt = `User-agent: *
Allow: /
Sitemap: ${publicSiteOrigin}/sitemap.xml
`;

export const hostingRoutes = seoLocales.flatMap(locale => seoPages.map(slug => ({
  locale, slug, path: localePath(locale, slug),
})));
