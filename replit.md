# Raoni Odontologia Estética

## Overview

Public Brazilian Portuguese website for a premium dental clinic in Alphaville, Barueri/SP. The core message is natural-looking oral rehabilitation and prostheses through direct collaboration with Custom Smile laboratory. Dedicated campaign pages cover general dentistry, ceramic veneers and implants.

Preserve the existing sophisticated visual language and Home font families when editing. Specialty pages intentionally have distinct directions per the user's redesign. Do not add invented reviews, testimonials, unauthorized before/after photos, treatment prices, or guaranteed-result claims.

## Stack

- React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide.
- Wouter routing: Home `/`, `/clinico-geral`, `/lentes`, `/implantes`, with safe fallback to Home and route-aware scrolling.
- Each route has its own page entry (`HomePage`, `ClinicoGeralPage`, `LentesPage`, `ImplantesPage`). The three specialties have distinct page compositions and never render Home. The header exposes four direct tabs with active-page styling; its booking CTA opens contextual WhatsApp directly for the current page. The `#agendar` direct-contact card and old `#contact` anchor remain available.
- Existing DM Sans body/headings, Cormorant Garamond editorial accents and Libre Baskerville serif utilities.
- Express 5 backend; `npm run dev` serves the app on port 5000.
- `npm run check` checks TypeScript; `npm run build` bundles frontend and server.
- `npm run test:pages` checks route-exclusive content, all four navigation tabs, active-page indicators and direct contact without forms. The test config enables automatic JSX for the Node test runner.
- `npm run test:specialty-ui` checks the specialty interactions in a browser-like DOM: implant tabs, multiple triage choices, missing-image fallbacks and comparison activation after both photos load.

## Editable clinic information

`client/src/config/siteConfig.ts` centralizes contact information, exact map query, team details and visibility, hours, responsible dentist/CRO and contextual WhatsApp messages.

Professional names and CROs have been supplied. The responsible-dentist identification is still marked for confirmation. Specialty-focused bios and opening hours remain editable placeholders; do not fabricate credentials. Keep the Home team cards compact and without minibios.

Official PNG logos are checked at `/brand/logo-raoni.png` and `/brand/logo-raoni-light.png`. Until provided, use a typographic fallback on light backgrounds and the supplied original JPEG on the dark footer. Do not recreate the logo as SVG.

Clinic and team photographs supplied by the user are under `client/public/images/`.

## Page

On mobile/tablet below `lg`, Lentes and Implantes use a soft full-hero photo background with the same opacity protection and bottom fade as Clínico Geral. Their framed/side-by-side image layouts remain desktop-only and must not change when adjusting mobile.

The Home Hero preserves its original visible headline, description, buttons, private-care qualification and international-care note on the left, with the original static planning-room photograph in a medium size on the right; stack responsively on mobile. The user clarified that ONLY the stories below the photo should be removed, not the text of the first section. Keep one visible h1 and do not reintroduce illustrative stories, captions, carousel controls, lightbox or image animation in the Hero. Treatments remain second and “A clínica · Alphaville” is third, before Experience; its Home-only sand background preserves the warm color sequence without changing specialty pages. Keep the institutional gallery's original continuous marquee, five real photos, localized captions and lightbox. Other components cover patient concerns, Custom Smile/planning, configurable team, FAQ, direct contact/Street View/map and the footer/privacy dialog.

The three specialty pages share peripheral clinic gallery, direct-contact/Street View/map, navigation, common aligned hero structure, footer and portrait fallback, but keep their dedicated content and interactions. The current brief specifies Cormorant Garamond and Plus Jakarta Sans throughout. Preserve the warm palette (#FAF8F5, #F3ECE4, #E8DDD1, #8C735B, #B8965A, #2E241C). The shared footer is light warm taupe. Implantes retains its solution explorer; Clínico Geral has selected-reason WhatsApp triage and a six-step scroll-progress journey. Scroll MUST only change the journey's color highlights and progress line, never expand/collapse cards; descriptions change only on manual clicks to prevent layout shifts.

## Languages and static hosting

Clinic JSON-LD is generated centrally in `client/src/config/clinicSchema.ts` from confirmed `siteConfig` fields, including `publicUrl` and service languages. The static export embeds one script in every HTML head; client metadata updates reuse it across routes. Do not include pending responsible-dentist details, placeholder hours, ratings or credentials. `npm run test:seo` covers schema safety and validation; `verify:hosting` checks the schema in the delivered HTMLs.

`npm run test:seo:browser` builds a fresh static export and serves it without Vite or a backend on test-only port 4179. Playwright/Chromium checks all 12 HTMLs with JavaScript disabled, then clicks Home/specialty links and PT/ES/EN controls and traverses back/forward history. It verifies canonical/hreflang, stable JSON-LD content and reuse of the original exported script from before React starts. Chromium is supplied by Nix in Replit; elsewhere run `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. Failure screenshots/traces stay in ignored `generated-artifacts/seo-browser/`. Third-party fonts/maps are blocked, not local assets.

The browser suite runs in `desktop-chromium` and `mobile-chromium` (Pixel 7 touch/viewport emulation), sharing one static export. The mobile path opens the actual disclosure for navigation and language changes, checks its four tabs and active specialty, verifies Tab/Escape focus behavior and closure after touch actions or back/forward, and repeats the same metadata/schema identity assertions.

Public routes use `/pt`, `/es`, and `/in`, each with Home plus `/clinico-geral`, `/lentes`, and `/implantes`. English deliberately uses the URL prefix `/in` while its language code/selector label is EN. `/` and legacy unprefixed specialty links redirect to Portuguese. Language switching must keep the current specialty; all visible text, accessibility labels, metadata and WhatsApp messages must follow the language rather than only translating navigation. Dictionary content lives in `client/src/i18n/translations.ts`.

`npm run build:hosting` produces `dist/hostinger.zip` for extraction directly into the domain's public root. It includes `.htaccess` for Apache/LiteSpeed SPA fallback, favicon R, images, CSS/JS and `LEIA-ME.txt` with all 12 routes and Nginx fallback guidance. `npm run verify:hosting` checks the actual export, HTML resources, ZIP integrity and installation guide. Do not include server code, environment files, database credentials or development sources in the static ZIP.

`npm run test:hosting:http` builds a fresh export and runs 50 HTTP scenarios against real Apache with `mod_rewrite`, `mod_dir` and the exported `.htaccess`. Replit supplies `apacheHttpd` through Nix; the fixture expects `httpd` on PATH (or `APACHE_HTTPD` pointing to it), with modules and `conf/mime.types` under its compiled `HTTPD_ROOT`. It listens only on a temporary loopback port, stops at the end and keeps failure diagnostics under ignored `generated-artifacts/hosting-http/`. Tests cover the root, all three unprefixed specialties with/without slashes, and trailing slashes on all 12 localized pages. Each redirect must be exactly one HTTP 301 followed by 200, including GET/HEAD and preserved tracking parameters. All 12 canonical URLs must return their actual translated HTML on direct requests and refreshes without JavaScript. No production access is used. The Express browser fixture deliberately does not test rewrite rules.

The export disables automatic directory slashes, enables slashless directory rewriting and prohibits directory listings. Without this, Apache can alternate `/pt` → `/pt/` → `/pt` (also on specialties) because localized pages are physical directories. Shared hosting must allow `.htaccess` directives in the FileInfo, Indexes and Options categories. This suite validates Apache behavior, not a separately installed LiteSpeed or Nginx instance.

Browser pages load on demand; React and animation dependencies have separate cacheable chunks. The build-only prerender entry supplies eager pages so `renderToString` still exports complete content on all 12 routes. Public pages do not mount the unused query, toast and tooltip providers; the legacy inquiry hooks remain available but unused. Initial startup waits for the selected page module before replacing the exported HTML. The interaction tests exercise both eager rendering and the browser's lazy routes/mobile navigation.

After `build:hosting`, run `npm run measure:hosting` to sum the entry, selected page and all transitive static imports from Vite's manifest. It checks that unrelated page entries stay deferred and every route stays at least 10% below the measured original 179,399-byte gzip JavaScript baseline (571,888 uncompressed). The optimized initial JS is approximately 143–146 kB gzip depending on the page, versus 179.4 kB before (19–20% less); CSS remains approximately 17.1 kB gzip. These are per-file gzip estimates, not measured network timings; HTML, images, fonts, HTTP overhead and server compression settings are separate.

SEO configuration lives in `client/src/config/seo.ts`, using the same translated content as the pages. The hosting build pre-renders each of the 12 routes with its translated content and metadata, reciprocal hreflang (`pt-BR`, `es`, `en`, plus `x-default` to the same Portuguese page), self-canonical and Open Graph URL. It exports `sitemap.xml` and `robots.txt`; the temporary Node rendering bundle is removed and never packaged. Existing client rendering activates the interactions; a noscript style makes animation-hidden text visible without JavaScript. Apache rules serve each route's own HTML and redirect the root, legacy routes and trailing slashes. Canonical paths have no trailing slash. Nginx requires the equivalent rules in the packaged guide. No automatic publishing.

Each specialty has its own educational content, professional focus, FAQ, WhatsApp message and metadata via `useSpecialtyPage`. Display the exact private-care qualification below primary calls to action and direct-contact cards. Home's `showCases` stays false. Lentes before/after is hidden at the user's request (`showLentesCases: false`); `showImplantesCases` stays true. The reusable 4:5 `BeforeAfterSlider` uses a responsive three-column grid, and only enables comparison after both images load. Missing photos get filename placeholders, not invented clinical images. Asset filenames and recommended proportions are in `GUIA_ASSETS.md`.

## Leads

Public registration forms were removed from all four pages at the user's request. Contact is exclusively direct through contextual WhatsApp, Instagram and telephone links. The existing lead endpoints, database records and abuse protections below remain intact for compatibility; the public pages no longer submit to them.

- `POST /api/leads` uses the shared validation contract in `shared/leads.ts`.
- Required: full name, Brazilian WhatsApp and one of the configured interests. Optional: observations and six marketing attribution parameters. `pageOrigin` accepts only `home`, `clinico-geral`, `lentes`, or `implantes` and defaults to `home` for older clients.
- Page origin is persisted in the `leads.page_origin` column. Existing records default to `home`; other lead fields and legacy inquiries are preserved.
- Attribution is captured from the landing URL and retained for the browser session; public pages do not send a lead payload.
- `server/leads.ts` awaits PostgreSQL persistence via `server/storage.ts` in the separate `leads` table, with timestamp, attribution and pending CRM/Clinicorp status. No external CRM/webhook is connected.
- A database failure returns 503 with a safe retry message, never success or a local-file fallback. Never echo contact payloads or raw database errors in logs or responses. There is no public endpoint for reading leads.
- Abuse protection uses atomic PostgreSQL counters in `lead_rate_limits`, shared by all instances. Keep `SESSION_SECRET` stable and identical across instances: it signs a one-day HttpOnly/SameSite visitor cookie and HMACs contact/browser keys. Missing secret or unavailable protection fails safely with 503; no in-memory fallback.
- Limits: 300 requests/minute overall, 20/minute per signed browser; valid submissions additionally allow 3 per WhatsApp, 5 per browser and 100 overall per 15 minutes. Attempts count, blocked retries never extend expiry. The general ceilings also cover bots that discard cookies or rotate contacts; browser/contact limits alone are not bot identity proof. No IP or forwarded header is trusted or stored, avoiding shared-network lockouts. These are moderate-traffic clinic defaults, not a substitute for upstream DDoS protection.
- Limited API responses use 429 with `Retry-After`. An indexed, bounded cleanup removes expired counters during traffic. Leads have a dedicated 32 KB JSON parser after request protection; malformed/oversized body errors never log or echo raw payloads.
- Existing JSON files in `.local/private/leads/` remain untouched, private, excluded from Git/deployment bundles and blocked by Vite's filesystem deny list. They are not automatically imported; new contacts go only to PostgreSQL.
- Schema changes use `npm run db:push` in development and Replit's schema diff during publishing for production. Never run schema changes at application startup or in the production build.
- Tests: `npx tsx --test server/leads.test.ts server/leads.integration.test.ts server/lead-protection.test.ts server/lead-protection.integration.test.ts` (requires the development database; synthetic records and counters are cleaned up).

## Existing database

The original PostgreSQL/Drizzle `inquiries` table and `POST /api/inquiries` remain intact; they were not migrated, deleted or replaced. The legacy landing endpoint `/api/leads` is preserved but no longer used by public pages. The existing database connection still requires `DATABASE_URL`.

## Aliases and external services

- `@/` → `client/src/`; `@shared/` → `shared/`; `@assets/` → `attached_assets/`.
- Fonts load from Google Fonts.
- Map and directions are generated from the same encoded address in siteConfig.
- WhatsApp and Instagram URLs come from siteConfig.
- Google Tag Manager is optional through `siteConfig.gtmId` and disabled by default. The previous hardcoded container was removed. Only enable the configured container after the clinic's tracking/consent setup is ready; never send contact details or form messages to analytics.
