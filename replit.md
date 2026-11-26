# Raoni Odontologia Estética

## Overview

Public Brazilian Portuguese website for a premium dental clinic in Alphaville, Barueri/SP. The core message is natural-looking oral rehabilitation and prostheses through direct collaboration with Custom Smile laboratory. Dedicated campaign pages cover general dentistry, ceramic veneers and implants.

Preserve the existing sophisticated visual language and Home font families when editing. Specialty pages intentionally have distinct directions per the user's redesign. Do not add invented reviews, testimonials, unauthorized before/after photos, treatment prices, or guaranteed-result claims.

## Stack

- React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide.
- Wouter routing: Home `/`, `/clinico-geral`, `/lentes`, `/implantes`, with safe fallback to Home and route-aware scrolling.
- Each route has its own page entry (`HomePage`, `ClinicoGeralPage`, `LentesPage`, `ImplantesPage`). The three specialties have distinct page compositions and never render Home. The header exposes four direct tabs with active-page styling; its CTA scrolls to the current page's `#agendar` direct-contact card. The old `#contact` anchor remains compatible.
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

The existing section components cover navigation, hero, patient concerns, Custom Smile and four planning stages, icon-only treatment cards, five-photo bento clinic gallery/lightbox, configurable team, FAQ, direct contact/facade/map and footer/privacy dialog. The gallery uses a fixed-height desktop 3×2 grid with one portrait spanning two rows; all labels are inside the frames. Its fifth photo is configurable in siteConfig.

The three specialty pages share peripheral clinic gallery, direct-contact/facade/map, navigation, footer and portrait fallback, but not the complete page layout. Lentes is ivory/editorial; Implantes, Clínico Geral and Home's highlights use warm pastel brown/taupe (#E8DDD1, #8C735B), without graphite or sage panels. The shared footer is light warm taupe (#E5D9CC). Implantes retains its solution explorer; Clínico Geral has selected-reason WhatsApp triage and a six-step scroll-progress journey. Scroll MUST only change the journey's color highlights and spring-smoothed progress line, never expand/collapse cards; descriptions change only on manual clicks to prevent layout shifts. Home's typography remains unchanged; specialties use Plus Jakarta Sans and Cormorant Garamond.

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
