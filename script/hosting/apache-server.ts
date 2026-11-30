import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import net from "node:net";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const quote = (value: string) => `"${value.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;

async function availablePort() {
  const socket = net.createServer();
  await new Promise<void>((resolve, reject) => {
    socket.once("error", reject);
    socket.listen(0, "127.0.0.1", resolve);
  });
  const port = (socket.address() as net.AddressInfo).port;
  await new Promise<void>((resolve, reject) => socket.close(error => error ? reject(error) : resolve()));
  return port;
}

/** Real Apache, with all routing left to the exported .htaccess, not this config. */
export async function startApache(documentRoot: string) {
  const executable = process.env.APACHE_HTTPD ?? "httpd";
  let version: string;
  try {
    ({ stdout: version } = await execFileAsync(executable, ["-V"]));
  } catch (cause) {
    throw new Error("Apache necessário: instale apacheHttpd no Replit ou defina APACHE_HTTPD com o caminho do httpd.", { cause });
  }
  const serverRoot = version.match(/HTTPD_ROOT="([^"]+)"/)?.[1];
  if (!serverRoot) throw new Error("Não foi possível localizar HTTPD_ROOT no Apache instalado.");
  const modules = path.join(serverRoot, "modules");
  const artifacts = path.resolve("generated-artifacts/hosting-http");
  await mkdir(artifacts, { recursive: true });
  const runtime = await mkdtemp(path.join(artifacts, "apache-"));
  const port = await availablePort();
  const origin = `http://127.0.0.1:${port}`;
  const config = path.join(runtime, "httpd.conf");
  await writeFile(config, `
ServerRoot ${quote(serverRoot)}
DefaultRuntimeDir ${quote(runtime)}
PidFile ${quote(path.join(runtime, "httpd.pid"))}
Listen 127.0.0.1:${port}
ServerName 127.0.0.1
LoadModule mpm_event_module ${quote(path.join(modules, "mod_mpm_event.so"))}
LoadModule unixd_module ${quote(path.join(modules, "mod_unixd.so"))}
LoadModule authz_core_module ${quote(path.join(modules, "mod_authz_core.so"))}
LoadModule dir_module ${quote(path.join(modules, "mod_dir.so"))}
LoadModule mime_module ${quote(path.join(modules, "mod_mime.so"))}
LoadModule rewrite_module ${quote(path.join(modules, "mod_rewrite.so"))}
LoadModule headers_module ${quote(path.join(modules, "mod_headers.so"))}
TypesConfig ${quote(path.join(serverRoot, "conf/mime.types"))}
ErrorLog ${quote(path.join(runtime, "error.log"))}
LogLevel warn
DocumentRoot ${quote(documentRoot)}
DirectoryIndex index.html
<Directory />
  AllowOverride None
  Require all denied
</Directory>
<Directory ${quote(documentRoot)}>
  Options FollowSymLinks
  AllowOverride FileInfo Indexes Options
  Require all granted
</Directory>
`);
  const child = spawn(executable, ["-f", config, "-DFOREGROUND"], { stdio: ["ignore", "pipe", "pipe"] });
  const exited = once(child, "exit");
  // Attach immediately so a missing executable cannot become an unhandled error.
  void exited.catch(() => {});
  let output = "";
  child.stdout.on("data", chunk => { output += chunk; });
  child.stderr.on("data", chunk => { output += chunk; });
  child.on("error", error => { output += error.message; });
  const stop = async () => {
    if (child.exitCode === null && child.signalCode === null && child.pid) {
      child.kill("SIGTERM");
      const killTimer = setTimeout(() => child.kill("SIGKILL"), 3_000);
      try { await exited; } finally { clearTimeout(killTimer); }
    }
  };
  try {
    for (let attempt = 0; attempt < 100; attempt++) {
      if (child.exitCode !== null || child.signalCode !== null || !child.pid) break;
      try {
        const response = await fetch(`${origin}/robots.txt`, {
          redirect: "manual", signal: AbortSignal.timeout(500),
        });
        await response.text();
        if (response.status === 200 && response.headers.get("server")?.includes("Apache")) {
          return {
            origin,
            version: version.split("\n")[0],
            async close(passed: boolean) {
              await stop();
              // Keep config and server errors only when a test fails.
              if (passed) await rm(runtime, { recursive: true, force: true });
              else console.error(`Diagnóstico Apache: ${runtime}`);
            },
          };
        }
      } catch { /* Wait for Apache to bind its loopback-only listener. */ }
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    throw new Error("Apache não ficou disponível.");
  } catch (cause) {
    await stop();
    const errors = await readFile(path.join(runtime, "error.log"), "utf8").catch(() => "");
    throw new Error(`Falha no Apache local (${runtime}):\n${output}\n${errors}`, { cause });
  }
}
