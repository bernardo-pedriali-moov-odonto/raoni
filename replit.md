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
- `server/leads.ts` saves a structured JSON document per request in `.local/private/leads/`, with timestamp, attribution and pending CRM/Clinicorp status. No external CRM/webhook is connected.
- Files are private, excluded from Git/deployment bundles and blocked by Vite's filesystem deny list. Never echo contact payloads in server logs.
- **Publication limitation:** local files do not provide durable storage on a published Replit app. Arrange persistent storage before accepting real production leads.
- Tests: `npx tsx --test server/leads.test.ts`.

## Existing database

The original PostgreSQL/Drizzle `inquiries` table and `POST /api/inquiries` remain intact; they were not migrated, deleted or replaced. The new landing form uses `/api/leads`. The existing database connection still requires `DATABASE_URL`.

## Aliases and external services

- `@/` → `client/src/`; `@shared/` → `shared/`; `@assets/` → `attached_assets/`.
- Fonts load from Google Fonts.
- Map and directions are generated from the same encoded address in siteConfig.
- WhatsApp and Instagram URLs come from siteConfig.
- Original Google Tag Manager snippet was retained. No new custom analytics events were configured.
