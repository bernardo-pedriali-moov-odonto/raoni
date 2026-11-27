import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";

const execFileAsync = promisify(execFile);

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
  for (const required of ["index.html", ".htaccess", "LEIA-ME.txt", "favicon.png", "favicon.ico"]) {
    assert.ok(files.includes(required), `Arquivo obrigatório ausente: ${required}`);
  }
  assert.ok(!files.some((file) => /(^|\/)(?:\.env(?:\.|$)|node_modules|server|\.git)(\/|$)/.test(file)), "O pacote contém arquivos privados ou de servidor.");
  assert.ok(!files.some((file) => file.endsWith(".map")), "O pacote não deve incluir mapas de código-fonte.");

  const html = await readFile(path.join(directory, "index.html"), "utf8");
  assert.ok(!html.includes("/src/main.tsx"), "O HTML ainda aponta para o código de desenvolvimento.");
  assert.ok(!html.includes("/@vite/client"), "O cliente de desenvolvimento do Vite não deve ser distribuído.");
  const localReferences = [...html.matchAll(/(?:src|href)="(\/[^"]*)"/g)].map((match) => match[1].split(/[?#]/)[0]);
  assert.ok(localReferences.some((url) => url.endsWith(".js")), "Bundle JavaScript não referenciado.");
  assert.ok(localReferences.some((url) => url.endsWith(".css")), "CSS não referenciado.");
  for (const url of localReferences) {
    const file = path.join(directory, url.slice(1));
    assert.ok((await stat(file)).isFile(), `Recurso referenciado no HTML ausente: ${url}`);
  }

  const rules = await readFile(path.join(directory, ".htaccess"), "utf8");
  assert.ok(rules.includes("RewriteCond %{REQUEST_FILENAME} -f"), "O fallback deve preservar arquivos existentes.");
  assert.ok(rules.includes("RewriteCond %{REQUEST_FILENAME} -d"), "O fallback deve preservar diretórios existentes.");
  assert.ok(rules.includes("RewriteRule ^ index.html [L]"), "O fallback SPA para idiomas e páginas internas está ausente.");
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
  console.log(`Pacote validado: ${files.length} arquivos, assets presentes, 12 rotas documentadas e ZIP íntegro.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  validateHostingPackage(path.resolve("dist/hostinger"), path.resolve("dist/hostinger.zip")).catch((error) => {
    console.error("Falha na validação do pacote:", error);
    process.exitCode = 1;
  });
}
