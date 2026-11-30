import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { Window } from "happy-dom";
import { pageMetadata } from "../../client/src/config/seo";
import { hostingRoutes } from "../hosting-seo";
import { startApache } from "./apache-server";

const root = path.resolve("dist/hostinger");
// Explicit contract, independent of the regular expressions under test.
const redirects = [
  ["/", "/pt"],
  ...["clinico-geral", "lentes", "implantes"].flatMap(slug => [
    [`/${slug}`, `/pt/${slug}`],
    [`/${slug}/`, `/pt/${slug}`],
  ]),
  ...["pt", "es", "in"].flatMap(locale =>
    ["", "/clinico-geral", "/lentes", "/implantes"].map(slug => [
      `/${locale}${slug}/`, `/${locale}${slug}`,
    ])),
];

test("Pacote estático no Apache real com mod_rewrite e .htaccess", { timeout: 60_000 }, async t => {
  const apache = await startApache(root);
  let passed = false;
  try {
    t.diagnostic(apache.version);
    let failed = false;
    const check = (name: string, run: () => Promise<void>) => t.test(name, async () => {
      try {
        await run();
      } catch (error) {
        failed = true;
        throw error;
      }
    });
    for (const [source, destination] of redirects) {
      for (const query of ["", "?utm_source=legacy&utm_campaign=consulta%20internacional&ref=a%2Fb"]) {
        await check(`301 direto: ${source}${query} → ${destination}${query}`, async () => {
          for (const method of ["GET", "HEAD"]) {
            const response = await fetch(`${apache.origin}${source}${query}`, {
              method, redirect: "manual", signal: AbortSignal.timeout(3_000),
            });
            await response.text();
            assert.equal(response.status, 301, `${method} ${source}: esperado HTTP 301`);
            const location = response.headers.get("location");
            assert.ok(location, `${source}: Location ausente`);
            const target = new URL(location, apache.origin);
            assert.equal(target.href, `${apache.origin}${destination}${query}`, "Destino ou parâmetros alterados");
            // Never follow automatically: the very next response must be 200,
            // not a second redirect, a cycle, or a successful SPA fallback.
            const final = await fetch(target, {
              method, redirect: "manual", signal: AbortSignal.timeout(3_000),
            });
            const body = await final.text();
            assert.equal(final.status, 200, `${source}: cadeia ou ciclo após o primeiro 301`);
            assert.equal(final.headers.get("location"), null);
            assert.match(final.headers.get("content-type") ?? "", /^text\/html\b/);
            if (method === "GET") {
              assert.equal(body, await readFile(path.join(root, destination, "index.html"), "utf8"));
            }
          }
        });
      }
    }
    for (const route of hostingRoutes) {
      await check(`Atualização direta entrega HTML traduzido: ${route.path}`, async () => {
        const expected = pageMetadata(route.locale, route.slug);
        // A second independent request simulates refreshing the canonical URL.
        for (let refresh = 0; refresh < 2; refresh++) {
          const response = await fetch(`${apache.origin}${route.path}`, {
            redirect: "manual", signal: AbortSignal.timeout(3_000),
          });
          const html = await response.text();
          assert.equal(response.status, 200);
          assert.equal(response.headers.get("location"), null);
          assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/);
          assert.equal(html, await readFile(path.join(root, route.path, "index.html"), "utf8"));
          const browser = new Window(); // Parse only; no scripts or external services.
          try {
            browser.document.write(html);
            const document = browser.document;
            assert.equal(document.documentElement.lang, expected.language);
            assert.equal(document.title, expected.title);
            assert.equal(document.querySelector('link[rel="canonical"]')?.getAttribute("href"), expected.canonical);
            assert.equal(document.querySelectorAll("h1").length, 1);
            assert.equal(document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim(), expected.headline);
            assert.equal(document.querySelector('meta[http-equiv="refresh"]'), null);
          } finally {
            await browser.happyDOM.close();
          }
        }
      });
    }
    passed = !failed;
  } finally {
    await apache.close(passed);
  }
});
