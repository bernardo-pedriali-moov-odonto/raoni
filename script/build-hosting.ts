import { execFile } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { build as viteBuild } from "vite";
import { validateHostingPackage } from "./validate-hosting";
import { hostingRoutes, localizedHtml, robotsTxt, sitemapXml } from "./hosting-seo";
import { publicSiteOrigin } from "../client/src/config/seo";

const execFileAsync = promisify(execFile);
const outputDir = path.resolve("dist/hostinger");
const archivePath = path.resolve("dist/hostinger.zip");

const apacheRules = `# Não liste diretórios nem acrescente barras às URLs canônicas.
Options -Indexes
<IfModule mod_dir.c>
  DirectorySlash Off
</IfModule>

# HTML traduzido por rota, sem exigir JavaScript para buscadores
<IfModule mod_rewrite.c>
  RewriteEngine On
  # As rotas são diretórios reais: reescreva antes de mod_dir adicionar "/".
  RewriteOptions AllowNoSlash
  RewriteRule ^$ /pt [R=301,L]
  RewriteRule ^(clinico-geral|lentes|implantes)/?$ /pt/$1 [R=301,L]
  RewriteRule ^((?:pt|es|in)(?:/(?:clinico-geral|lentes|implantes))?)/$ /$1 [R=301,L]
  RewriteRule ^((?:pt|es|in)(?:/(?:clinico-geral|lentes|implantes))?)$ $1/index.html [L]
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
   Envie também as pastas pt/, es/, in/, sitemap.xml e robots.txt.
4. Se o painel ocultar arquivos iniciados por ponto, ative "mostrar arquivos
   ocultos" e confirme que .htaccess foi enviado.
   O servidor deve permitir as diretivas .htaccess das categorias FileInfo,
   Indexes e Options (normalmente AllowOverride All em hospedagem compartilhada).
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
      rewrite ^/$ /pt permanent;
      rewrite ^/(clinico-geral|lentes|implantes)/?$ /pt/$1 permanent;
      rewrite ^/((?:pt|es|in)(?:/(?:clinico-geral|lentes|implantes))?)/$ /$1 permanent;
      try_files $uri/index.html $uri /index.html;
  }

SEO E HTML TRADUZIDO
- Domínio público confirmado: ${publicSiteOrigin}
- As 12 páginas incluem conteúdo traduzido, title, description, canonical,
  Open Graph e hreflang recíproco no próprio HTML, antes de executar JavaScript.
- O idioma inglês usa hreflang en e URL /in; x-default aponta para a versão PT
  da mesma página. Os endereços canônicos não terminam em barra.
- sitemap.xml lista somente as 12 rotas canônicas; robots.txt informa o sitemap.
- Todas as páginas incluem um único JSON-LD da clínica no HTML, com endereço,
  contato, URL pública e idiomas de atendimento, sem dados profissionais pendentes.
- JavaScript ativa menus, abas e demais interações; sem ele o texto inicial,
  navegação e links de contato continuam disponíveis. Animações são desativadas
  sem JavaScript para não esconder conteúdo pré-renderizado.
- Apache/LiteSpeed com mod_rewrite redireciona raiz, rotas antigas e barras
  finais com HTTP 301. Sem esse módulo, o HTML da raiz encaminha para /pt.
- O .htaccess desativa a inclusão automática de barras em diretórios e sua
  listagem, permitindo URLs canônicas sem barra e evitando ciclos de 301.
- Para mudar de domínio, atualize publicUrl em client/src/config/siteConfig.ts e a imagem OG em
  client/index.html, gere um novo ZIP e substitua todos os arquivos antigos.
- Após o upload, verifique HTTPS, redirecionamento de www para o domínio acima
  no painel da hospedagem e envie o sitemap ao Google Search Console.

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

  // Compile a temporary SSR entry to render the existing pages, not a second
  // copy of their content. Nothing from this Node-only bundle enters the ZIP.
  const renderDir = path.resolve("dist/hosting-render");
  try {
    await viteBuild({
      configFile: path.resolve("vite.config.ts"),
      build: {
        ssr: path.resolve("client/src/entry-prerender.tsx"),
        outDir: renderDir,
        emptyOutDir: true,
        manifest: false,
        rollupOptions: { output: { entryFileNames: "render.mjs" } },
      },
    });
    const { renderPage } = await import(pathToFileURL(path.join(renderDir, "render.mjs")).href);
    const template = await readFile(path.join(outputDir, "index.html"), "utf8");
    for (const route of hostingRoutes) {
      const directory = path.join(outputDir, route.path);
      await mkdir(directory, { recursive: true });
      await writeFile(path.join(directory, "index.html"),
        localizedHtml(template, route.locale, route.slug, renderPage(route.path)), "utf8");
    }
    const rootHtml = localizedHtml(template, "pt", "home", renderPage("/pt"))
      .replace("</head>", '<meta name="robots" content="noindex, follow" /><meta http-equiv="refresh" content="0;url=/pt" /></head>');
    await writeFile(path.join(outputDir, "index.html"), rootHtml, "utf8");
  } finally {
    await rm(renderDir, { recursive: true, force: true });
  }
  await writeFile(path.join(outputDir, "sitemap.xml"), sitemapXml(), "utf8");
  await writeFile(path.join(outputDir, "robots.txt"), robotsTxt, "utf8");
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
