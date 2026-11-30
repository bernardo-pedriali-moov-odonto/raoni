import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { hostingRoutes } from "./hosting-seo";

type Chunk = { file: string; imports?: string[]; dynamicImports?: string[]; css?: string[] };
const directory = path.resolve("dist/hostinger");
const manifest: Record<string, Chunk> = JSON.parse(await readFile(path.join(directory, ".vite/manifest.json"), "utf8"));
const entry = "index.html";
const pageEntries = {
  home: "src/pages/HomePage.tsx",
  "clinico-geral": "src/pages/ClinicoGeralPage.tsx",
  lentes: "src/pages/LentesPage.tsx",
  implantes: "src/pages/ImplantesPage.tsx",
};

// Count the entire startup graph, not just the small entry file. Vite preloads
// static dependencies; the current route's dynamic chunk is needed to activate it.
function dependencies(key: string, visited = new Set<string>()) {
  if (visited.has(key)) return visited;
  assert.ok(manifest[key], `Chunk ausente: ${key}`);
  visited.add(key);
  for (const dependency of manifest[key].imports ?? []) dependencies(dependency, visited);
  return visited;
}

async function sizes(files: Set<string>) {
  let bytes = 0;
  let gzip = 0;
  for (const file of files) {
    const content = await readFile(path.join(directory, file));
    bytes += content.length;
    gzip += gzipSync(content).length;
  }
  return { bytes, gzip };
}

const baseline = { bytes: 571888, gzip: 179399, cssGzip: 17090 };
console.log("Referência antes da divisão (JS):", baseline);
const results = [];
for (const route of hostingRoutes) {
  const currentPage = pageEntries[route.slug];
  assert.ok(manifest[entry].dynamicImports?.includes(currentPage), `Página sem carregamento sob demanda: ${route.path}`);
  const chunks = dependencies(currentPage, dependencies(entry));
  for (const otherPage of Object.values(pageEntries)) {
    if (otherPage !== currentPage) assert.ok(!chunks.has(otherPage), `${route.path} carrega outra página: ${otherPage}`);
  }
  const js = new Set([...chunks].map(key => manifest[key].file));
  const css = new Set([...chunks].flatMap(key => manifest[key].css ?? []));
  const jsSizes = await sizes(js);
  const cssSizes = await sizes(css);
  assert.ok(jsSizes.gzip < baseline.gzip * 0.9, `${route.path}: redução de JS gzip inferior a 10%.`);
  results.push({
    route: route.path,
    jsBytes: jsSizes.bytes,
    jsGzip: jsSizes.gzip,
    cssGzip: cssSizes.gzip,
    totalGzip: jsSizes.gzip + cssSizes.gzip,
    reduction: `${((1 - jsSizes.gzip / baseline.gzip) * 100).toFixed(1)}%`,
  });
}
console.table(results);
console.log("Gzip calculado por arquivo; não inclui HTML, imagens, fontes, cabeçalhos HTTP ou cache. A compressão real depende da hospedagem.");
