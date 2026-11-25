import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { leads } from "../shared/schema";
import { db, pool } from "./db";

// Real PostgreSQL writes and reads in separate Node processes simulate a restart.
// Only synthetic rows created by this test are removed; legacy data is untouched.
test("PostgreSQL retains all lead fields across process restarts and rejects writes after disconnect", async () => {
  const id = randomUUID();
  function run(code: string) {
    const result = spawnSync(process.execPath, ["--import", "tsx", "--input-type=module", "-e", code], {
      cwd: process.cwd(), encoding: "utf8", timeout: 30000,
    });
    assert.equal(result.status, 0, `Child verification failed: ${result.stderr}`);
    return result.stdout.trim();
  }
  try {
    run(`
      import assert from "node:assert/strict";
      import { DatabaseStorage } from "./server/storage.ts";
      import { persistLead } from "./server/leads.ts";
      import { leadSchema, leadInterests } from "./shared/leads.ts";
      import { pool } from "./server/db.ts";
      const storage = new DatabaseStorage();
      try {
        await persistLead(leadSchema.parse({
          pageOrigin: "lentes",
          name: "Contato Sintetico", whatsapp: "11999990000", interest: leadInterests[0],
          observations: "Teste de persistencia", utm_source: "test", utm_medium: "cpc",
          utm_campaign: "restart", utm_term: "oral", gclid: "test-gclid", fbclid: "test-fbclid"
        }), { createLead: lead => storage.createLead({ ...lead, id: ${JSON.stringify(id)} }) });
      } finally { await pool.end(); }
    `);
    run(`
      import assert from "node:assert/strict";
      import express from "express";
      import { storage } from "./server/storage.ts";
      import { registerLeadRoutes } from "./server/leads.ts";
      import { leadInterests } from "./shared/leads.ts";
      import { pool } from "./server/db.ts";
      try {
        const lead = await storage.getLead(${JSON.stringify(id)});
        assert.equal(lead.contact.name, "Contato Sintetico");
        assert.equal(lead.contact.whatsapp, "11999990000");
        assert.equal(lead.interest, leadInterests[0]);
        assert.equal(lead.observations, "Teste de persistencia");
        assert.deepEqual(lead.attribution, {
          utm_source: "test", utm_medium: "cpc", utm_campaign: "restart",
          utm_term: "oral", gclid: "test-gclid", fbclid: "test-fbclid"
        });
        assert.deepEqual(lead.integration, { crm: "pending", clinicorp: "pending" });
        assert.equal(lead.source, "raoni-website");
        assert.equal(lead.status, "new");
        assert.equal(lead.pageOrigin, "lentes");
        assert.ok(!Number.isNaN(Date.parse(lead.createdAt)));
      } finally { await pool.end(); }
      const app = express();
      app.use(express.json());
      registerLeadRoutes(app);
      const server = app.listen(0, "127.0.0.1");
      await new Promise(resolve => server.once("listening", resolve));
      try {
        const response = await fetch("http://127.0.0.1:" + server.address().port + "/api/leads", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: "Contato Sintetico", whatsapp: "11999990000", interest: leadInterests[0] })
        });
        assert.equal(response.status, 503);
        assert.match((await response.json()).message, /Tente novamente/);
      } finally { await new Promise(resolve => server.close(resolve)); }
    `);
  } finally {
    await db.delete(leads).where(eq(leads.id, id));
    await pool.end();
  }
});
