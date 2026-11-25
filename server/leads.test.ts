import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, readdir, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { leadSchema, leadInterests } from "../shared/leads";
import { persistLead } from "./leads";

const input = {
  name: "Paciente Teste",
  whatsapp: "(11) 99999-0000",
  interest: leadInterests[0],
};

test("validates required fields and normalizes a Brazilian WhatsApp", () => {
  assert.equal(leadSchema.parse(input).whatsapp, "11999990000");
  for (const changes of [
    { name: "" }, { name: "Nome" }, { whatsapp: "123" },
    { whatsapp: "00000000000" }, { interest: "inválido" },
    { observations: "x".repeat(2001) }, { utm_campaign: "x".repeat(501) },
  ]) {
    assert.equal(leadSchema.safeParse({ ...input, ...changes }).success, false);
  }
  for (const interest of leadInterests) {
    assert.equal(leadSchema.safeParse({ ...input, interest }).success, true);
  }
});

test("persists concurrent leads without losing attribution or exposing private files", async () => {
  const directory = await mkdtemp(join(tmpdir(), "raoni-leads-"));
  try {
    const parsed = leadSchema.parse({
      ...input, observations: "Registro sintético para teste",
      utm_source: "test", utm_medium: "cpc", utm_campaign: "evaluation",
      utm_term: "oral", gclid: "test-gclid", fbclid: "test-fbclid",
    });
    const leads = await Promise.all(Array.from({ length: 8 }, () => persistLead(parsed, directory)));
    assert.equal(new Set(leads.map((lead) => lead.id)).size, 8);
    assert.equal((await readdir(directory)).length, 8);
    const path = join(directory, `${leads[0].id}.json`);
    const stored = JSON.parse(await readFile(path, "utf8"));
    assert.equal(stored.contact.whatsapp, "11999990000");
    assert.equal(stored.attribution.utm_campaign, "evaluation");
    assert.equal(stored.attribution.gclid, "test-gclid");
    assert.equal(stored.attribution.fbclid, "test-fbclid");
    assert.equal(stored.integration.clinicorp, "pending");
    assert.ok(!Number.isNaN(Date.parse(stored.createdAt)));
    assert.equal((await stat(path)).mode & 0o777, 0o600);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
