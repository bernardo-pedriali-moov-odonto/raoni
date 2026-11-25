import assert from "node:assert/strict";
import { test } from "node:test";
import express from "express";
import type { AddressInfo } from "node:net";
import { leadSchema, leadInterests, leadPageOrigins } from "../shared/leads";
import type { StoredLead } from "../shared/leads";
import { persistLead, registerLeadRoutes } from "./leads";
import type { LeadStorage } from "./storage";
import { createLeadProtection } from "./lead-protection";

const input = {
  name: "Paciente Teste",
  whatsapp: "(11) 99999-0000",
  interest: leadInterests[0],
};

test("validates required fields and normalizes a Brazilian WhatsApp", () => {
  assert.equal(leadSchema.parse(input).whatsapp, "11999990000");
  assert.equal(leadSchema.parse(input).pageOrigin, "home");
  for (const changes of [
    { name: "" }, { name: "Nome" }, { whatsapp: "123" },
    { whatsapp: "00000000000" }, { interest: "inválido" },
    { observations: "x".repeat(2001) }, { utm_campaign: "x".repeat(501) },
    { pageOrigin: "/unknown" }, { pageOrigin: null },
  ]) {
    assert.equal(leadSchema.safeParse({ ...input, ...changes }).success, false);
  }
  for (const interest of leadInterests) {
    assert.equal(leadSchema.safeParse({ ...input, interest }).success, true);
  }
});

test("stores each landing-page origin without losing campaign attribution", async () => {
  for (const pageOrigin of leadPageOrigins) {
    let saved: StoredLead | undefined;
    await withApi({ async createLead(lead) { saved = lead; return lead; } }, async (base) => {
      const response = await fetch(`${base}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...input, pageOrigin, interest: "Clínico Geral / Prevenção",
          utm_source: "campaign-test", utm_medium: "cpc", utm_campaign: "specialties",
          utm_term: "test-term", gclid: "test-gclid", fbclid: "test-fbclid",
        }),
      });
      assert.equal(response.status, 201);
      assert.equal(saved?.pageOrigin, pageOrigin);
      assert.equal(saved?.interest, "Clínico Geral / Prevenção");
      assert.deepEqual(saved?.attribution, {
        utm_source: "campaign-test", utm_medium: "cpc", utm_campaign: "specialties",
        utm_term: "test-term", gclid: "test-gclid", fbclid: "test-fbclid",
      });
    });
  }
});

test("persists concurrent leads without losing attribution", async () => {
    const records: StoredLead[] = [];
    const repository: LeadStorage = { async createLead(lead) { records.push(lead); return lead; } };
    const parsed = leadSchema.parse({
      ...input, observations: "Registro sintético para teste",
      utm_source: "test", utm_medium: "cpc", utm_campaign: "evaluation",
      utm_term: "oral", gclid: "test-gclid", fbclid: "test-fbclid",
    });
    const leads = await Promise.all(Array.from({ length: 8 }, () => persistLead(parsed, repository)));
    assert.equal(new Set(leads.map((lead) => lead.id)).size, 8);
    assert.equal(records.length, 8);
    const stored = records[0];
    assert.equal(stored.contact.whatsapp, "11999990000");
    assert.equal(stored.attribution.utm_campaign, "evaluation");
    assert.equal(stored.attribution.utm_source, "test");
    assert.equal(stored.attribution.utm_medium, "cpc");
    assert.equal(stored.attribution.utm_term, "oral");
    assert.equal(stored.attribution.gclid, "test-gclid");
    assert.equal(stored.attribution.fbclid, "test-fbclid");
    assert.equal(stored.integration.clinicorp, "pending");
    assert.equal(stored.integration.crm, "pending");
    assert.equal(stored.source, "raoni-website");
    assert.equal(stored.status, "new");
    assert.equal(stored.pageOrigin, "home");
    assert.equal(stored.observations, parsed.observations);
    assert.ok(!Number.isNaN(Date.parse(stored.createdAt)));
});

async function withApi(repository: LeadStorage, run: (base: string) => Promise<void>) {
  const app = express();
  registerLeadRoutes(app, repository, createLeadProtection({
    secret: () => "test-only-secret",
    store: {
      async consume() { return { allowed: true, retryAfterSeconds: 60 }; },
      async prune() {},
    },
  }));
  const server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", resolve));
  try {
    await run(`http://127.0.0.1:${(server.address() as AddressInfo).port}`);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("POST preserves its public contract and does not expose contact data", async () => {
  let saved: StoredLead | undefined;
  await withApi({ async createLead(lead) { saved = lead; return lead; } }, async (base) => {
    const response = await fetch(`${base}/api/leads`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input),
    });
    assert.equal(response.status, 201);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const result = await response.json();
    assert.deepEqual(Object.keys(result).sort(), ["createdAt", "id", "message"]);
    assert.equal(result.id, saved?.id);
    assert.ok(!Number.isNaN(Date.parse(result.createdAt)));
    assert.deepEqual(saved?.attribution, {
      utm_source: null, utm_medium: null, utm_campaign: null, utm_term: null, gclid: null, fbclid: null,
    });
    assert.equal((await fetch(`${base}/api/leads`)).status, 404);
  });
});

test("invalid input never reaches storage", async () => {
  await withApi({ async createLead() { assert.fail("storage must not be called"); } }, async (base) => {
    const response = await fetch(`${base}/api/leads`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...input, name: "" }),
    });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).field, "name");
  });
});

test("a pending or failed write never returns success or leaks internal errors", async () => {
  let rejectWrite!: (error: Error) => void;
  let writeStarted!: () => void;
  const started = new Promise<void>((resolve) => { writeStarted = resolve; });
  await withApi({
    createLead() {
      writeStarted();
      return new Promise((_resolve, reject) => { rejectWrite = reject; });
    },
  }, async (base) => {
    let responded = false;
    const responsePromise = fetch(`${base}/api/leads`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input),
    }).then((response) => { responded = true; return response; });
    await started;
    assert.equal(responded, false);
    rejectWrite(new Error("sensitive database details"));
    const response = await responsePromise;
    assert.equal(response.status, 503);
    const body = await response.json();
    assert.deepEqual(Object.keys(body), ["message"]);
    assert.match(body.message, /Tente novamente/);
    assert.ok(!JSON.stringify(body).includes("sensitive"));
  });
});
