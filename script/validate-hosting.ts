import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";
import { Window } from "happy-dom";
import { pageMetadata, publicSiteOrigin } from "../client/src/config/seo";
import { hostingRoutes } from "./hosting-seo";
import { clinicSchema, clinicSchemaId } from "../client/src/config/clinicSchema";
import { localePath } from "../client/src/i18n/translations";

const execFileAsync = promisify(execFile);

/** Parse inert HTML: the schema must exist before any browser JavaScript runs. */
export function validateClinicSchema(document: Document, label: string) {
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  assert.equal(scripts.length, 1, `${label}: deve haver exatamente um JSON-LD da clínica.`);
  assert.equal(scripts[0].id, clinicSchemaId, `${label}: identificador do JSON-LD incorreto.`);
  assert.equal(scripts[0].parentElement, document.head, `${label}: JSON-LD ausente do head.`);
  const schema = JSON.parse(scripts[0].textContent ?? "");
  assert.deepEqual(schema, clinicSchema(), `${label}: JSON-LD diverge dos dados confirmados ou contém campos não autorizados.`);
}

async function collectFiles(directory: string, prefix = ""): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(async (entry) => {
    const relative = path.posix.join(prefix, entry.name);
    return entry.isDirectory() ? collectFiles(path.join(directory, entry.name), relative) : [relative];
  }))).flat();
}

/** Check the files actually being delivered, not just whether Vite compiled. */
export async function validateHostingPackage(directory: string, archive: string) {
  const files = await collectFiles(directory);
  for (const required of ["index.html", ".htaccess", "LEIA-ME.txt", "favicon.png", "favicon.ico", "sitemap.xml", "robots.txt"]) {
    assert.ok(files.includes(required), `Arquivo obrigatório ausente: ${required}`);
  }
  assert.ok(!files.some((file) => /(^|\/)(?:\.env(?:\.|$)|node_modules|server|\.git)(\/|$)/.test(file)), "O pacote contém arquivos privados ou de servidor.");
  assert.ok(!files.some((file) => file.endsWith(".map")), "O pacote não deve incluir mapas de código-fonte.");

  const html = await readFile(path.join(directory, "index.html"), "utf8");
  assert.ok(!html.includes("/src/main.tsx"), "O HTML ainda aponta para o código de desenvolvimento.");
  assert.ok(!html.includes("/@vite/client"), "O cliente de desenvolvimento do Vite não deve ser distribuído.");
  const rootBrowser = new Window();
  rootBrowser.document.write(html);
  validateClinicSchema(rootBrowser.document as unknown as Document, "/");
  await rootBrowser.happyDOM.close();
  // Body images can intentionally use the site's missing-photo placeholders.
  // Verify build resources in the head, not optional clinic image candidates.
  const head = html.match(/<head>[\s\S]*?<\/head>/)?.[0] ?? "";
  const localReferences = [...head.matchAll(/(?:src|href)="(\/[^"]*)"/g)].map((match) => match[1].split(/[?#]/)[0]);
  assert.ok(localReferences.some((url) => url.endsWith(".js")), "Bundle JavaScript não referenciado.");
  assert.ok(localReferences.some((url) => url.endsWith(".css")), "CSS não referenciado.");
  for (const url of localReferences) {
    if (hostingRoutes.some(route => route.path === url)) continue;
    const file = path.join(directory, url.slice(1));
    assert.ok((await stat(file)).isFile(), `Recurso referenciado no HTML ausente: ${url}`);
  }

  const sitemap = new Window();
  const sitemapText = await readFile(path.join(directory, "sitemap.xml"), "utf8");
  const xml = new sitemap.DOMParser().parseFromString(sitemapText, "application/xml");
  assert.equal(xml.querySelectorAll("parsererror").length, 0, "XML inválido.");
  const entriesXml = [...xml.querySelectorAll("url")];
  assert.equal(entriesXml.length, 12, "O sitemap deve conter exatamente 12 URLs.");
  const expectedUrls = hostingRoutes.map(route => `${publicSiteOrigin}${route.path}`).sort();
  assert.deepEqual(entriesXml.map(entry => entry.querySelector("loc")?.textContent).sort(), expectedUrls);

  for (const route of hostingRoutes) {
    const metadata = pageMetadata(route.locale, route.slug);
    const pageHtml = await readFile(path.join(directory, route.path, "index.html"), "utf8");
    const browser = new Window();
    browser.document.write(pageHtml);
    const document = browser.document;
    validateClinicSchema(document as unknown as Document, route.path);
    assert.equal(document.documentElement.lang, metadata.language, `${route.path}: idioma do HTML incorreto.`);
    assert.equal(document.title, metadata.title);
    assert.equal(document.querySelector('meta[name="description"]')?.getAttribute("content"), metadata.description);
    assert.equal(document.querySelector('meta[property="og:title"]')?.getAttribute("content"), metadata.title);
    assert.equal(document.querySelector('meta[property="og:description"]')?.getAttribute("content"), metadata.description);
    assert.equal(document.querySelector('meta[property="og:locale"]')?.getAttribute("content"), metadata.ogLocale);
    assert.equal(document.querySelector('meta[property="og:url"]')?.getAttribute("content"), metadata.canonical);
    assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 1);
    assert.equal(document.querySelector('link[rel="canonical"]')?.getAttribute("href"), metadata.canonical);
    assert.equal(document.querySelectorAll('link[rel="alternate"][hreflang]').length, 4);
    assert.equal(document.querySelectorAll("h1").length, 1, `${route.path}: conteúdo não foi pré-renderizado.`);
    assert.ok(!pageHtml.includes("<!--$!-->") && !pageHtml.includes("<!--$?-->"), `${route.path}: exportação contém uma página suspensa em vez do conteúdo completo.`);
    assert.ok(pageHtml.includes("<noscript><style>#root [style] { opacity: 1 !important; transform: none !important; }</style></noscript>"), `${route.path}: animações escondem conteúdo sem JavaScript.`);
    for (const slug of ["home", "clinico-geral", "lentes", "implantes"] as const) {
      assert.ok(document.querySelector(`nav a[href="${localePath(route.locale, slug)}"]`), `${route.path}: navegação sem JavaScript ausente para ${slug}.`);
    }
    assert.equal(document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim(), metadata.headline);
    assert.ok(document.querySelector('#root main a[href^="https://wa.me/"]'), `${route.path}: contato ausente do HTML.`);
    assert.ok(!document.querySelector('meta[name="robots"][content*="noindex"]'));
    assert.ok(!pageHtml.includes(".replit.dev") && !pageHtml.includes("/@vite/client"));
    const entry = entriesXml.find(node => node.querySelector("loc")?.textContent === metadata.canonical)!;
    const xmlLinks = [...entry.children].filter(node => node.localName === "link");
    assert.equal(xmlLinks.length, 4);
    for (const alternate of metadata.alternates) {
      assert.equal(document.querySelector(`link[hreflang="${alternate.language}"]`)?.getAttribute("href"), alternate.href);
      assert.equal(xmlLinks.find(node => node.getAttribute("hreflang") === alternate.language)?.getAttribute("href"), alternate.href);
    }
    await browser.happyDOM.close();
  }
  await sitemap.happyDOM.close();
  assert.ok((await readFile(path.join(directory, "robots.txt"), "utf8")).includes(`Sitemap: ${publicSiteOrigin}/sitemap.xml`));

  const rules = await readFile(path.join(directory, ".htaccess"), "utf8");
  assert.ok(rules.includes("RewriteCond %{REQUEST_FILENAME} -f"), "O fallback deve preservar arquivos existentes.");
  assert.ok(rules.includes("RewriteCond %{REQUEST_FILENAME} -d"), "O fallback deve preservar diretórios existentes.");
  assert.ok(rules.includes("RewriteRule ^ index.html [L]"), "O fallback SPA para idiomas e páginas internas está ausente.");
  assert.ok(rules.includes("$1/index.html [L]"), "As rotas devem entregar seu HTML traduzido.");
  assert.ok(rules.includes("RewriteRule ^$ /pt [R=301,L]"), "A raiz deve redirecionar permanentemente para PT.");
  const guide = await readFile(path.join(directory, "LEIA-ME.txt"), "utf8");
  for (const locale of ["pt", "es", "in"]) {
    for (const page of ["", "/clinico-geral", "/lentes", "/implantes"]) {
      assert.ok(guide.includes(`/${locale}${page}`), `Rota não documentada: /${locale}${page}`);
    }
  }

  const { stdout } = await execFileAsync("unzip", ["-Z1", archive]);
  const entries = stdout.trim().split("\n").filter((entry) => !entry.endsWith("/"));
  assert.equal(entries.length, files.length, "O ZIP e a pasta de exportação têm quantidades diferentes de arquivos.");
  for (const file of files) {
    assert.ok(entries.includes(file), `Arquivo ausente do ZIP ou dentro de pasta extra: ${file}`);
  }
  await execFileAsync("unzip", ["-t", archive]);
  console.log(`Pacote validado: ${files.length} arquivos, 12 páginas pré-renderizadas, JSON-LD da clínica, canonical/hreflang recíprocos, sitemap e ZIP íntegro.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  validateHostingPackage(path.resolve("dist/hostinger"), path.resolve("dist/hostinger.zip")).catch((error) => {
    console.error("Falha na validação do pacote:", error);
    process.exitCode = 1;
  });
}
