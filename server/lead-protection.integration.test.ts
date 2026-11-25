import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import pg from "pg";
import { pool } from "./db";
import { PostgresLeadRateLimitStore } from "./lead-protection";

test("independent database clients share atomic limits and recover after expiry without a restart", async () => {
  const secondPool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const key = `test:lead-limit:${randomUUID()}`;
  const first = new PostgresLeadRateLimitStore(pool);
  const second = new PostgresLeadRateLimitStore(secondPool);
  try {
    const decisions = await Promise.all(Array.from({ length: 24 }, (_, i) =>
      (i % 2 ? first : second).consume(key, 3, 900)));
    assert.equal(decisions.filter((result) => result.allowed).length, 3);
    assert.ok(decisions.every((result) => result.retryAfterSeconds > 0 && result.retryAfterSeconds <= 900));
    const { rows: [counter] } = await pool.query("SELECT hits, resets_at FROM lead_rate_limits WHERE key = $1", [key]);
    assert.equal(counter.hits, 4); // Bounded even under repeated denials.
    assert.equal((await second.consume(key, 3, 900)).allowed, false);
    const { rows: [unchanged] } = await pool.query("SELECT resets_at FROM lead_rate_limits WHERE key = $1", [key]);
    assert.equal(unchanged.resets_at.getTime(), counter.resets_at.getTime());
    await pool.query("UPDATE lead_rate_limits SET resets_at = statement_timestamp() - interval '1 second' WHERE key = $1", [key]);
    assert.equal((await second.consume(key, 3, 900)).allowed, true);
    const freshInstance = new PostgresLeadRateLimitStore(secondPool);
    assert.equal((await freshInstance.consume(key, 3, 900)).allowed, true);
    assert.equal((await first.consume(key, 3, 900)).allowed, true);
    assert.equal((await freshInstance.consume(key, 3, 900)).allowed, false);
    await pool.query("UPDATE lead_rate_limits SET resets_at = statement_timestamp() - interval '1 second' WHERE key = $1", [key]);
    await first.prune();
    const { rowCount } = await pool.query("SELECT key FROM lead_rate_limits WHERE key = $1", [key]);
    assert.equal(rowCount, 0);
  } finally {
    await pool.query("DELETE FROM lead_rate_limits WHERE key = $1", [key]);
    await Promise.all([pool.end(), secondPool.end()]);
  }
});
