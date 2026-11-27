import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import App from "../App";
import { siteConfig } from "../config/siteConfig";
import { leadSchema, type LeadPageOrigin } from "../../../shared/leads";

const notice = "Atendimento exclusivamente particular. Não atendemos SUS, convênios ou planos de saúde.";

function render(path: string) {
  return renderToStaticMarkup(createElement(Router, { ssrPath: path }, createElement(App)));
}

function checkNavigation(html: string, activePath: string) {
  const desktop = html.match(/<nav aria-label="Navegação principal"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(desktop);
  for (const [path, label] of [["/", "Início"], ["/clinico-geral", "Clínico Geral"], ["/lentes", "Lentes"], ["/implantes", "Implantes"]]) {
    assert.ok(desktop.includes(`href="${path}"`));
    assert.ok(desktop.includes(`>${label}</a>`));
  }
  const activeLinks = desktop.match(/<a\b[^>]*aria-current="page"[^>]*>/g) || [];
  assert.equal(activeLinks.length, 1);
  assert.ok(activeLinks[0].includes(`href="${activePath}"`));
  assert.ok(desktop.includes('href="#agendar"'));
  assert.ok(!desktop.includes("Tratamentos"));
  assert.ok(html.includes('id="agendar"'));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/<main\b/g) || []).length, 1);
}

for (const slug of ["clinico-geral", "lentes", "implantes"] as const) {
  test(`${slug}: dedicated content, contextual direct contact and private-care notice`, () => {
    const page = siteConfig.landingPages[slug];
    const html = render(`/${slug}`);
    checkNavigation(html, `/${slug}`);
    assert.ok(!html.includes("Reabilitação oral e próteses com"));
    assert.ok(!html.includes('id="team"'));
    for (const [otherSlug, otherPage] of Object.entries(siteConfig.landingPages)) {
      if (otherSlug !== slug) assert.ok(!html.includes(otherPage.headline));
    }
    const headline = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]
      .replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    assert.equal(headline, page.headline);
    assert.ok(html.includes(page.cro));
    assert.ok(html.includes(`data-page-origin="${slug}"`));
    assert.ok(!/<form\b|<input\b[^>]*name="pageOrigin"|<select\b/.test(html));
    assert.ok(html.split(notice).length >= 3, "Notice must appear below hero CTAs and direct contact");
    assert.ok(html.includes(siteConfig.address.streetViewEmbedUrl.replaceAll("&", "&amp;")));
    assert.ok(html.includes('title="Street View 360° da Alameda Grajaú, 614, em Alphaville"'));
    assert.ok(html.includes("Fachada (Street View)"));
    assert.ok(html.includes("Mapa Interativo"));
    assert.ok(html.includes(siteConfig.instagramUrl));
    assert.ok(html.includes("google.com/maps"));
    assert.ok(html.includes(`wa.me/${siteConfig.whatsappNumber}`));
    assert.ok(!html.includes("MINI BIO"));
    assert.equal(page.pillars.length, 4);
    assert.equal(page.faqs.length, 4);
    assert.equal(page.steps.length, slug === "clinico-geral" ? 6 : 4);
    assert.equal(leadSchema.safeParse({
      name: "Contato Sintetico", whatsapp: "11999990000",
      interest: page.interest, pageOrigin: slug satisfies LeadPageOrigin,
    }).success, true);
  });
}

test("Home retains direct specialty links, direct contact and the mobile photo treatment", () => {
  const html = render("/");
  checkNavigation(html, "/");
  for (const slug of ["clinico-geral", "lentes", "implantes"]) {
    assert.ok(html.includes(`href="/${slug}"`));
  }
  assert.ok(html.includes('data-page-origin="home"'));
  assert.ok(!html.includes("<form"));
  assert.ok(html.includes("Conversar pelo WhatsApp"));
  assert.ok(html.includes(siteConfig.address.streetViewEmbedUrl.replaceAll("&", "&amp;")));
  assert.ok(html.includes("opacity-25 md:hidden"));
  assert.ok(!html.includes("MINI BIO"));
});

test("Lentes and Implantes have mobile-only photo backgrounds and keep desktop image layouts", () => {
  for (const slug of ["lentes", "implantes"]) {
    const html = render(`/${slug}`);
    assert.match(html, /class="[^"]*absolute inset-0 lg:hidden" data-mobile-hero-backdrop/);
    assert.ok(html.includes("bg-[#F6F2EA]/[.82]"));
  }
  assert.ok(render("/lentes").includes('class="hidden items-center bg-[#f2eee7] p-6 sm:p-10 lg:flex"'));
  assert.ok(render("/implantes").includes("lg:col-span-5 lg:block lg:max-w-[520px]"));
});

test("specialty heroes offer smaller WebP sources and keep the original fallback images", () => {
  for (const slug of ["clinico-geral", "lentes", "implantes"] as const) {
    const html = render(`/${slug}`);
    const original = siteConfig.specialtyAssets[slug].hero;
    assert.ok(html.includes(`type="image/webp" srcSet="${original.replace(/\.(jpg|png)$/, ".webp")}"`));
    assert.ok(html.includes(`src="${original}"`));
    assert.ok(html.includes('fetchpriority="high"'));
  }
});

test("unknown routes have safe Home content instead of a broken page", () => {
  const html = render("/pagina-inexistente");
  assert.ok(html.includes("Reabilitação oral e próteses com"));
  assert.ok(html.includes('data-page-origin="home"'));
});

test("specialty comparison flags can be switched independently without enabling Home cases", () => {
  const originalLentes = siteConfig.showLentesCases;
  const originalImplantes = siteConfig.showImplantesCases;
  try {
    Object.assign(siteConfig, { showLentesCases: false, showImplantesCases: true });
    assert.ok(!render("/lentes").includes(siteConfig.specialtyAssets.lentes.cases[0].before));
    assert.ok(render("/implantes").includes(siteConfig.specialtyAssets.implantes.cases[0].before));
    Object.assign(siteConfig, { showLentesCases: true, showImplantesCases: false });
    assert.ok(render("/lentes").includes(siteConfig.specialtyAssets.lentes.cases[0].before));
    assert.ok(!render("/implantes").includes(siteConfig.specialtyAssets.implantes.cases[0].before));
    assert.equal(siteConfig.showCases, false);
  } finally {
    Object.assign(siteConfig, { showLentesCases: originalLentes, showImplantesCases: originalImplantes });
  }
});
