import { execFile } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { build as viteBuild } from "vite";
import { validateHostingPackage } from "./validate-hosting";

const execFileAsync = promisify(execFile);
const outputDir = path.resolve("dist/hostinger");
const archivePath = path.resolve("dist/hostinger.zip");

const apacheRules = `# Rotas do site React: mantém arquivos existentes e envia páginas ao index.html
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]
  RewriteRule ^ index.html [L]
</IfModule>

# Evita manter uma versão antiga do HTML após uma nova publicação.
<IfModule mod_headers.c>
  <FilesMatch "^index\\.html$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.(css|js)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
`;

const deploymentGuide = `PACOTE ESTÁTICO — RAONI ODONTOLOGIA ESTÉTICA

INSTALAÇÃO EM HOSTINGER / HOSTGATOR (APACHE OU LITESPEED)
1. Extraia este ZIP no computador.
2. Envie o CONTEÚDO desta pasta para a pasta pública do domínio:
   - Hostinger: public_html
   - HostGator: public_html (ou a raiz configurada para o domínio)
3. Confirme que index.html, .htaccess, assets/ e images/ estão diretamente
   dentro da pasta pública, e não dentro de uma subpasta hostinger/.
4. Se o painel ocultar arquivos iniciados por ponto, ative "mostrar arquivos
   ocultos" e confirme que .htaccess foi enviado.
5. Abra o domínio e teste as 12 rotas abaixo, inclusive atualizando a página
   diretamente em cada uma delas:
   Português: /pt, /pt/clinico-geral, /pt/lentes, /pt/implantes
   Espanhol:  /es, /es/clinico-geral, /es/lentes, /es/implantes
   Inglês:    /in, /in/clinico-geral, /in/lentes, /in/implantes
   O prefixo inglês é /in (não /en). A raiz / encaminha para /pt.
   Links antigos /clinico-geral, /lentes e /implantes encaminham para PT.

NGINX
O Nginx não lê .htaccess. Configure a raiz do domínio para apontar para esta
pasta e use dentro do bloco server:

  location / {
      try_files $uri $uri/ /index.html;
  }

OBSERVAÇÕES
- Este pacote é somente estático: não precisa de Node.js, banco de dados ou
  processo de servidor para exibir as páginas atuais.
- Não abra o index.html por duplo clique (file://). Envie os arquivos para
  uma hospedagem HTTP/HTTPS, pois os recursos usam caminhos da raiz do domínio.
- Os botões de contato abrem WhatsApp/telefone. Mapas, Street View e fontes
  dependem de conexão com os serviços externos do Google.
- Publique os arquivos na raiz do domínio (ou na raiz configurada para ele).
  O site usa caminhos absolutos como /images/ e não foi preparado para uma
  URL de subpasta, por exemplo dominio.com/site/.
- O ZIP inclui .htaccess para hospedagens Apache/LiteSpeed e fallback para
  abrir e atualizar links internos diretamente.
`;

async function buildStaticHostingPackage() {
  await rm(outputDir, { recursive: true, force: true });
  await rm(archivePath, { force: true });
  await mkdir(outputDir, { recursive: true });

  console.log("Gerando site estático para hospedagem compartilhada...");
  await viteBuild({
    configFile: path.resolve("vite.config.ts"),
    base: "/",
    build: {
      outDir: outputDir,
      emptyOutDir: true,
      sourcemap: false,
    },
  });

  await writeFile(path.join(outputDir, ".htaccess"), apacheRules, "utf8");
  await writeFile(path.join(outputDir, "LEIA-ME.txt"), deploymentGuide, "utf8");
  await mkdir(path.dirname(archivePath), { recursive: true });

  try {
    await execFileAsync("zip", ["-q", "-r", "-X", archivePath, "."], { cwd: outputDir });
  } catch (error) {
    throw new Error("Não foi possível criar dist/hostinger.zip. Confirme que o comando zip está instalado.", { cause: error });
  }

  await validateHostingPackage(outputDir, archivePath);
  console.log(`Arquivos do site: ${outputDir}`);
  console.log(`Pacote para upload: ${archivePath}`);
}

buildStaticHostingPackage().catch((error) => {
  console.error("Falha ao gerar pacote estático:", error);
  process.exit(1);
});
