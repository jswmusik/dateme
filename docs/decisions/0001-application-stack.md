# ADR-0001: Application stack — Next.js + TypeScript + Supabase

- **Date:** 2026-07-03
- **Status:** Accepted
- **Deciders:** orchestrator, approved by founder: yes

## Context
The dogfood project (see `docs/brief.md`) is a web-first dating platform whose
v1 core is profiles, search/browse, and real-time 1:1 chat with live
translation, plus a trust foundation (approval, selfie verification,
moderation), in seven languages. Constraints: boring/proven tech, low running
cost, a fast platform, GDPR with EU data residency, and a later native mobile
app. We need one coherent stack that gets us to a working platform quickly with
minimal custom infrastructure.

## Decision
Build with:
- **Next.js (App Router) + TypeScript** as the single full-stack framework for
  web UI and API, with **built-in i18n** for the seven launch languages
  (EN, SV, NO, DA, FI, UK, RU).
- **Tailwind CSS** for styling.
- **Supabase** as the all-in-one backend, in an **EU region**:
  - **PostgreSQL** as the database (full-text search covers v1 profile search).
  - **Supabase Auth** for registration/login and man/woman roles.
  - **Supabase Realtime** for the chat transport.
  - **Supabase Storage** for profile photos and verification images.
- **Chat translation** via an external translation API, chosen in a later ADR
  when chat is built (candidates: DeepL, Google, Azure — must cover Ukrainian
  and Russian well and cheaply).

Row-Level Security (RLS) is used to enforce access rules at the database layer.

## Alternatives considered
- **Modular (managed Postgres + NextAuth + separate realtime + S3 storage):**
  more control and less vendor lock-in, but significantly more to build and
  maintain; rejected because speed-to-working-platform matters more for a test
  bed and Supabase's EU region already satisfies GDPR residency.
- **Rails / Django monolith:** proven, but weaker fit for real-time chat and for
  sharing knowledge with a future React Native app; more infra to self-manage.
- **Separate SPA + standalone API service:** more moving parts and deployment
  surface than a single Next.js app needs at this stage.

## Consequences
- **Easier:** one framework and one backend vendor; auth, realtime, storage, and
  Postgres come integrated with an EU region and a free tier (low cost, fast
  build). React skills transfer to a later React Native mobile app.
- **Harder / committed to:** a Supabase vendor dependency (mitigated by it being
  standard Postgres underneath, which is portable). We commit to writing RLS
  policies carefully — critical for a dating app's privacy and GDPR posture.
- **Follow-ups created:**
  - Later ADR: translation API selection (at chat build time).
  - Later ADR/decision: selfie/ID verification vendor (at trust-feature build).
  - Hosting/CI decided in ADR-0002.
