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

for (const slug of ["clinico-geral", "lentes", "implantes"] as const) {
  test(`${slug}: dedicated content, valid preselected interest, attribution field and private-care notice`, () => {
    const page = siteConfig.landingPages[slug];
    const html = render(`/${slug}`);
    assert.ok(html.includes(page.headline));
    assert.ok(html.includes(page.cro));
    assert.match(html, new RegExp(`name="pageOrigin"[^>]*value="${slug}"`));
    assert.ok(html.includes(`selected="">${page.interest}</option>`));
    assert.ok(html.split(notice).length >= 3, "Notice must appear below hero CTAs and the form");
    assert.ok(html.includes("google.com/maps"));
    assert.ok(html.includes("wa.me/5511967408035"));
    assert.ok(!html.includes("CASOS CLÍNICOS AUTORIZADOS"));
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

test("Home retains direct specialty links, a home form and the mobile photo treatment", () => {
  const html = render("/");
  for (const slug of ["clinico-geral", "lentes", "implantes"]) {
    assert.ok(html.includes(`href="/${slug}"`));
  }
  assert.match(html, /name="pageOrigin"[^>]*value="home"/);
  assert.ok(html.includes("opacity-25 md:hidden"));
  assert.ok(!html.includes("MINI BIO"));
});

test("unknown routes have safe Home content instead of a broken page", () => {
  const html = render("/pagina-inexistente");
  assert.ok(html.includes("Reabilitação oral e próteses com"));
  assert.match(html, /name="pageOrigin"[^>]*value="home"/);
});
