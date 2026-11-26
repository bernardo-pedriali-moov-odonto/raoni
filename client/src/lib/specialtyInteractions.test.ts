import assert from "node:assert/strict";
import { test } from "node:test";
import { siteConfig, whatsappLink } from "../config/siteConfig";
import { getImplantSolutionMessage, getTriageMessage } from "./specialtyInteractions";

test("triage has five real selectable reasons and a valid default contact message", () => {
  assert.equal(siteConfig.generalTriageReasons.length, 5);
  assert.equal(getTriageMessage([]), siteConfig.whatsappMessages.lpClinicoGeral);
  for (const reason of siteConfig.generalTriageReasons) {
    const message = getTriageMessage([reason]);
    assert.ok(message.includes(reason));
    assert.ok(message.includes("Clínico Geral"));
    assert.equal(new URL(whatsappLink(message)).searchParams.get("text"), message);
  }
});

test("triage handles multiple selections, removes duplicates and rejects unknown injected options", () => {
  const reasons = siteConfig.generalTriageReasons;
  const message = getTriageMessage([reasons[3], reasons[0], reasons[0], "not a configured reason"]);
  assert.ok(message.includes(reasons[0]));
  assert.ok(message.includes(reasons[3]));
  assert.ok(!message.includes(reasons[1]));
  assert.ok(!message.includes("not a configured reason"));
  assert.equal(message.split(reasons[0]).length, 2);
  assert.equal(getTriageMessage(["unknown"]), getTriageMessage([]));
});

test("each implant tab has its own complete content and personalized WhatsApp link", () => {
  assert.equal(siteConfig.implantSolutions.length, 4);
  assert.equal(new Set(siteConfig.implantSolutions.map(s => s.id)).size, 4);
  assert.equal(new Set(siteConfig.implantSolutions.map(s => s.whatsappMessage)).size, 4);
  for (const solution of siteConfig.implantSolutions) {
    assert.ok(solution.description.length > 50);
    assert.ok(solution.indication.length > 50);
    assert.ok(solution.stages.length > 50);
    assert.equal(getImplantSolutionMessage(solution.id), solution.whatsappMessage);
    assert.equal(new URL(whatsappLink(getImplantSolutionMessage(solution.id))).searchParams.get("text"), solution.whatsappMessage);
  }
  assert.equal(getImplantSolutionMessage("unknown"), siteConfig.whatsappMessages.lpImplantes);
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
