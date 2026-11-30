import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { PrerenderApp as App } from "../entry-prerender";
import { siteConfig } from "../config/siteConfig";
import { translations, localePath, localizedWhatsApp, type Locale, type PageSlug } from "../i18n/translations";

const locales: Locale[] = ["pt", "es", "en"];
const pages: PageSlug[] = ["home", "clinico-geral", "lentes", "implantes"];
const render = (path: string) => renderToStaticMarkup(createElement(Router, { ssrPath: path }, createElement(App)));
const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const plain = (value: string) => value.replace(/<[^>]*>/g, "").replaceAll("&#x27;", "'").replaceAll("&amp;", "&").replaceAll("&quot;", '"').replace(/\s+/g, " ").trim();

for (const locale of locales) {
  for (const slug of pages) {
    test(`${localePath(locale, slug)}: complete localized page, navigation and direct contact`, () => {
      const copy = translations[locale];
      const html = render(localePath(locale, slug));
      const expected = slug === "home" ? copy.home : copy.specialty[slug];
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
      assert.equal((html.match(/<main\b/g) ?? []).length, 1);
      assert.equal(plain(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ""), expected.headline);
      assert.ok(html.includes(escape(expected.subheadline)));
      const nav = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? "";
      for (const page of pages) assert.ok(nav.includes(`href="${localePath(locale, page)}"`));
      assert.equal((nav.match(/aria-current="page"/g) ?? []).length, 1);
      assert.ok(nav.includes(copy.nav[slug]));
      assert.ok(html.includes('id="agendar"'));
      assert.ok(html.includes(`data-page-origin="${slug}"`));
      assert.ok(!/<form\b/.test(html));
      assert.ok(html.includes(escape(copy.privateCare)));
      assert.ok(html.includes(escape(copy.international)));
      assert.ok(html.includes(escape(siteConfig.address.streetViewEmbedUrl)));
      assert.ok(!html.includes('src="/images/clinica-streetview.jpg"'));
      assert.ok(html.includes(`tel:+${siteConfig.whatsappNumber}`));
      assert.ok(html.includes(`wa.me/${siteConfig.whatsappNumber}`));
      assert.ok(html.includes(siteConfig.instagramUrl));
      if (locale !== "pt") {
        for (const ptOnly of ["Agendar avaliação", "Perguntas frequentes", "Fale com a equipe", "Atendimento exclusivamente particular.", "Selecione um motivo"]) {
          assert.ok(!plain(html).includes(ptOnly), `Portuguese UI leaked into ${locale}: ${ptOnly}`);
        }
        const messages = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map(match => new URL(match[1].replaceAll("&amp;", "&")).searchParams.get("text") ?? "");
        assert.ok(messages.length > 2);
        assert.ok(messages.every(message => locale === "es" ? message.startsWith("Hola") : message.startsWith("Hello")), `Wrong language in WhatsApp messages for ${locale}`);
      }
      if (slug !== "home") {
        assert.ok(html.includes(copy.specialty[slug].cro));
        assert.ok(!html.includes('id="team"'));
        assert.ok(!html.includes(copy.home.headline));
      }
    });
  }
}

test("the eight procedures are the second Home section with localized destinations", () => {
  for (const locale of locales) {
    const copy = translations[locale];
    const html = render(localePath(locale, "home"));
    const sections = [...html.matchAll(/<section\b[^>]*>/g)];
    assert.ok(sections[1]?.[0].includes('id="treatments"'), "Procedures must immediately follow the Home hero.");
    assert.equal(copy.treatments.items.length, 8);
    for (const procedure of copy.treatments.items) assert.ok(html.includes(escape(procedure.title)));
    for (const slug of ["clinico-geral", "lentes", "implantes"] as const) assert.ok(html.includes(`href="${localePath(locale, slug)}"`));
  }
});

test("Home Hero keeps its original copy and actions beside one static photo without stories", () => {
  for (const locale of locales) {
    const html = render(localePath(locale, "home"));
    const hero = html.match(/<section id="hero"[\s\S]*?<\/section>/)?.[0] ?? "";
    assert.equal((hero.match(/<img\b/g) ?? []).length, 1);
    assert.ok(hero.includes('src="/images/clinica-planejamento.jpg"'));
    assert.ok(hero.includes(escape(translations[locale].home.headline)));
    assert.ok(hero.includes(escape(translations[locale].home.subheadline)));
    assert.ok(hero.includes('href="#agendar"'));
    assert.ok(hero.includes('href="#treatments"'));
    assert.ok(!/<(?:button|article)\b/.test(hero));
    assert.ok(!hero.includes('aria-roledescription='));
    assert.ok(!/<h1[^>]*class="[^"]*sr-only/.test(html));
    assert.ok(!hero.includes("hero-story"));
    assert.ok(!html.includes(escape(translations[locale].home.illustrative)));
  }
});

test("institutional clinic gallery retains its five-photo marquee instead of the Hero design", () => {
  const gallery = render("/pt").match(/<section id="clinic"[\s\S]*?<\/section>/)?.[0] ?? "";
  for (const filename of ["clinica-recepcao.jpg", "clinica-planejamento.jpg", "clinica-balcao.jpg", "clinica-consultorio.jpg", "clinico-atendimento.jpg"]) {
    assert.ok(gallery.includes(`/images/${filename}`));
  }
  assert.ok(gallery.includes("clinic-gallery-marquee"));
  assert.ok(gallery.includes("clinic-gallery-duplicate"));
  assert.ok(!gallery.includes("data-clinic-featured-photo"));
});

test("clinic gallery is the third Home section before Experience in every locale", () => {
  for (const locale of locales) {
    const html = render(localePath(locale, "home"));
    const sections = [...html.matchAll(/<section\b[^>]*>/g)].map(match => match[0]);
    assert.ok(sections[0]?.includes('id="hero"'));
    assert.ok(sections[1]?.includes('id="treatments"'));
    assert.ok(sections[2]?.includes('id="clinic"'));
    assert.ok(!sections[2]?.includes("hero-story"));
  }
});

test("requested Portuguese copy and clinician information are exact", () => {
  const general = translations.pt.specialty["clinico-geral"];
  assert.equal(general.headline, "Cuidado preventivo e diagnóstico preciso para manter seu sorriso saudável o ano todo.");
  assert.equal(general.subheadline, "Consultas de check-up com câmera intraoral, limpeza profissional, restaurações estéticas e alívio de dor ou sensibilidade — em um atendimento calmo, transparente e sem pressa em Alphaville.");
  assert.equal(general.clinician, "Dra. Verônica Paula do Nascimento");
  assert.equal(general.cro, "CRO-SP 177272-PV");
  assert.equal(translations.pt.specialty.lentes.headline, "Lentes de contato dental planejadas para valorizar a sua naturalidade.");
  assert.equal(translations.pt.specialty.lentes.subheadline, "Esqueça sorrisos padronizados ou artificiais. Unimos planejamento digital, Test-Drive do Sorriso e cerâmicas esculpidas sob medida pelo laboratório Custom Smile para harmonizar cor, forma e textura respeitando o seu rosto.");
  const presentation = "Cada sorriso carrega a identidade de quem o tem. Por isso, na Raoni, as lentes de contato dental não seguem moldes prontos: começamos analisando suas proporções faciais, a linha do lábio e a translucidez natural dos seus dentes. Com o planejamento integrado ao laboratório Custom Smile e o Test-Drive em boca antes da etapa definitiva, você visualiza o resultado com segurança, preservando ao máximo a estrutura saudável dos seus dentes.";
  assert.ok(render("/pt/lentes").includes(escape(presentation)));
});

test("the complete translation dictionaries have the same structure and no empty values", () => {
  const shape = (value: unknown): string[] => {
    if (value === undefined) return ["optional"];
    if (typeof value === "string") { assert.ok(value.trim()); return ["text"]; }
    if (Array.isArray(value)) return value.flatMap((item, i) => shape(item).map(key => `${i}.${key}`));
    assert.ok(value && typeof value === "object");
    return Object.entries(value).flatMap(([key, item]) => shape(item).map(child => `${key}.${child}`)).sort();
  };
  const ptShape = shape(translations.pt);
  assert.deepEqual(shape(translations.es), ptShape);
  assert.deepEqual(shape(translations.en), ptShape);
  for (const locale of locales) for (const topic of Object.keys(siteConfig.whatsappMessages)) assert.ok(localizedWhatsApp(locale, topic).length > 20);
});

test("specialty heroes retain optimized WebP and original file fallbacks", () => {
  for (const slug of ["clinico-geral", "lentes", "implantes"] as const) {
    const original = siteConfig.specialtyAssets[slug].hero;
    const html = render(`/pt/${slug}`);
    assert.ok(html.includes(`type="image/webp" srcSet="${original.replace(/\.(jpg|png)$/, ".webp")}"`));
    assert.ok(html.includes(`src="${original}"`));
  }
});

test("Lentes before/after remains disabled and Implant case placeholders stay independent", () => {
  assert.equal(siteConfig.showLentesCases, false);
  const lenses = render("/pt/lentes");
  for (const item of siteConfig.specialtyAssets.lentes.cases) assert.ok(!lenses.includes(item.before));
  const implants = render("/pt/implantes");
  for (const item of siteConfig.specialtyAssets.implantes.cases) assert.ok(implants.includes(item.before));
});
