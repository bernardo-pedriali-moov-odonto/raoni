import assert from "node:assert/strict";
import { test } from "node:test";
import { siteConfig, whatsappLink } from "../config/siteConfig";
import { getImplantSolutionMessage, getTriageMessage } from "./specialtyInteractions";
import { translations, implantOptions, localizedWhatsApp, localeFromPath, localePath, slugFromPath } from "../i18n/translations";

test("triage has five localized selectable reasons and a valid contextual message", () => {
  for (const locale of ["pt", "es", "en"] as const) {
    const reasons = translations[locale].triage.reasons;
    assert.equal(reasons.length, 5);
    assert.equal(getTriageMessage([], locale), localizedWhatsApp(locale, "lpClinicoGeral"));
    for (const reason of reasons) {
      const message = getTriageMessage([reason], locale);
      assert.ok(message.includes(reason));
      assert.equal(new URL(whatsappLink(message)).searchParams.get("text"), message);
    }
  }
});

test("triage handles multiple selections, removes duplicates and rejects unknown injected options", () => {
  for (const locale of ["pt", "es", "en"] as const) {
    const reasons = translations[locale].triage.reasons;
    const message = getTriageMessage([reasons[3], reasons[0], reasons[0], "not a configured reason"], locale);
    assert.ok(message.includes(reasons[0]));
    assert.ok(message.includes(reasons[3]));
    assert.ok(!message.includes(reasons[1]));
    assert.ok(!message.includes("not a configured reason"));
    assert.equal(message.split(reasons[0]).length, 2);
    assert.equal(getTriageMessage(["unknown"], locale), getTriageMessage([], locale));
  }
});

test("each implant tab has its own complete content and personalized WhatsApp link", () => {
  for (const locale of ["pt", "es", "en"] as const) {
    const options = implantOptions[locale];
    assert.equal(options.length, 4);
    assert.equal(new Set(options.map(s => s.id)).size, 4);
    assert.equal(new Set(options.map(s => getImplantSolutionMessage(s.id, locale))).size, 4);
    for (const solution of options) {
      assert.ok(solution.description.length > 30);
      assert.ok(solution.indication.length > 30);
      assert.ok(solution.stages.length > 30);
      const message = getImplantSolutionMessage(solution.id, locale);
      assert.equal(new URL(whatsappLink(message)).searchParams.get("text"), message);
    }
    assert.equal(getImplantSolutionMessage("unknown", locale), localizedWhatsApp(locale, "lpImplantes"));
  }
});

test("locale URLs use the explicitly requested English prefix and retain specialty", () => {
  assert.equal(localePath("en", "home"), "/in");
  assert.equal(localePath("en", "lentes"), "/in/lentes");
  assert.equal(localeFromPath("/in/implantes"), "en");
  assert.equal(localeFromPath("/es/lentes"), "es");
  assert.equal(localeFromPath("/pt/clinico-geral"), "pt");
  assert.equal(slugFromPath("/es/implantes"), "implantes");
});

test("independent specialty case areas have two lenses pairs and three implant pairs", () => {
  assert.equal(siteConfig.showLentesCases, false);
  assert.equal(siteConfig.showImplantesCases, true);
  assert.equal(siteConfig.showCases, false);
  assert.equal(siteConfig.specialtyAssets.lentes.cases.length, 2);
  assert.equal(siteConfig.specialtyAssets.implantes.cases.length, 3);
  assert.deepEqual(siteConfig.specialtyAssets.implantes.cases.map(item => item.title), [
    "PROTOCOLO TOTAL", "REABILITAÇÃO COMPLETA", "IMPLANTE UNITÁRIO",
  ]);
  const paths = [
    siteConfig.specialtyAssets.lentes.hero, siteConfig.specialtyAssets.lentes.detail,
    siteConfig.specialtyAssets.implantes.hero, siteConfig.specialtyAssets.implantes.laboratory,
    siteConfig.specialtyAssets["clinico-geral"].hero, siteConfig.specialtyAssets["clinico-geral"].care,
    ...[...siteConfig.specialtyAssets.lentes.cases, ...siteConfig.specialtyAssets.implantes.cases].flatMap(pair => [pair.before, pair.after]),
  ];
  assert.equal(paths.length, 16);
  assert.equal(new Set(paths).size, 16);
  for (const path of paths) assert.match(path, /^\/images\/[a-z0-9-]+\.(jpg|png)$/);
});
