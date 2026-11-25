# Raoni Odontologia Estética

## Overview

Public, single-page Brazilian Portuguese website for a premium dental clinic in Alphaville, Barueri/SP. The core message is natural-looking oral rehabilitation and prostheses through direct collaboration with Custom Smile laboratory.

Preserve the existing sophisticated visual language and font families when editing. Do not add reviews, testimonials, old patient before/after photos, treatment prices, or guaranteed-result claims.

## Stack

- React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide.
- Wouter routing: Home `/` and a 404 fallback.
- Existing DM Sans body/headings, Cormorant Garamond editorial accents and Libre Baskerville serif utilities.
- Express 5 backend; `npm run dev` serves the app on port 5000.
- `npm run check` checks TypeScript; `npm run build` bundles frontend and server.

## Editable clinic information

`client/src/config/siteConfig.ts` centralizes contact information, exact map query, team details and visibility, hours, responsible dentist/CRO and contextual WhatsApp messages.

Names, credentials, short bios, opening hours and responsible dentist/CRO remain explicit editable placeholders. Confirm these before publication; do not fabricate them.

Official PNG logos are checked at `/brand/logo-raoni.png` and `/brand/logo-raoni-light.png`. Until provided, use a typographic fallback on light backgrounds and the supplied original JPEG on the dark footer. Do not recreate the logo as SVG.

Clinic and team photographs supplied by the user are under `client/public/images/`.

## Page

The existing section components cover navigation, hero, patient concerns, Custom Smile and four planning stages, icon-only treatment cards, clinic gallery/lightbox, configurable team, FAQ, contact form/map and footer/privacy dialog.

## Leads

- `POST /api/leads` uses the shared validation contract in `shared/leads.ts`.
- Required: full name, Brazilian WhatsApp and one of the six configured interests. Optional: observations and six marketing attribution parameters.
- Attribution is captured from the landing URL and retained for the browser session. Storage restrictions must not block form submission.
- `server/leads.ts` awaits PostgreSQL persistence via `server/storage.ts` in the separate `leads` table, with timestamp, attribution and pending CRM/Clinicorp status. No external CRM/webhook is connected.
- A database failure returns 503 with a safe retry message, never success or a local-file fallback. Never echo contact payloads or raw database errors in logs or responses. There is no public endpoint for reading leads.
- Abuse protection uses atomic PostgreSQL counters in `lead_rate_limits`, shared by all instances. Keep `SESSION_SECRET` stable and identical across instances: it signs a one-day HttpOnly/SameSite visitor cookie and HMACs contact/browser keys. Missing secret or unavailable protection fails safely with 503; no in-memory fallback.
- Limits: 300 requests/minute overall, 20/minute per signed browser; valid submissions additionally allow 3 per WhatsApp, 5 per browser and 100 overall per 15 minutes. Attempts count, blocked retries never extend expiry. The general ceilings also cover bots that discard cookies or rotate contacts; browser/contact limits alone are not bot identity proof. No IP or forwarded header is trusted or stored, avoiding shared-network lockouts. These are moderate-traffic clinic defaults, not a substitute for upstream DDoS protection.
- Limited responses use 429 with `Retry-After`. The form keeps all fields, shows a countdown, and enables retry automatically. An indexed, bounded cleanup removes expired counters during traffic. Leads have a dedicated 32 KB JSON parser after request protection; malformed/oversized body errors never log or echo raw payloads.
- Existing JSON files in `.local/private/leads/` remain untouched, private, excluded from Git/deployment bundles and blocked by Vite's filesystem deny list. They are not automatically imported; new contacts go only to PostgreSQL.
- Schema changes use `npm run db:push` in development and Replit's schema diff during publishing for production. Never run schema changes at application startup or in the production build.
- Tests: `npx tsx --test server/leads.test.ts server/leads.integration.test.ts server/lead-protection.test.ts server/lead-protection.integration.test.ts` (requires the development database; synthetic records and counters are cleaned up).

## Existing database

The original PostgreSQL/Drizzle `inquiries` table and `POST /api/inquiries` remain intact; they were not migrated, deleted or replaced. The new landing form uses `/api/leads`. The existing database connection still requires `DATABASE_URL`.

## Aliases and external services

- `@/` → `client/src/`; `@shared/` → `shared/`; `@assets/` → `attached_assets/`.
- Fonts load from Google Fonts.
- Map and directions are generated from the same encoded address in siteConfig.
- WhatsApp and Instagram URLs come from siteConfig.
- Original Google Tag Manager snippet was retained. No new custom analytics events were configured.
