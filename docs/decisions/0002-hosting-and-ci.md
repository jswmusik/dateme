# ADR-0002: Hosting & CI/CD — GitHub + GitHub Actions + Vercel

- **Date:** 2026-07-03
- **Status:** Accepted
- **Deciders:** orchestrator, approved by founder: yes

## Context
Per the platform principles and MVP spec, every project begins with a walking
skeleton: a git repo, CI on pull requests, and a hello-world deployed across
dev / staging / production before any feature work. The stack (ADR-0001) is a
Next.js app backed by Supabase (EU region). We need hosting and CI that give
PR-based flow, preview environments, and a gated production deploy, at low cost.

## Decision
- **Source control:** GitHub. `main` is protected; all changes land via pull
  request. A long-lived `staging` branch feeds the staging environment.
- **CI:** **GitHub Actions** runs lint + test + build on every PR and on `main`.
- **App hosting:** **Vercel** for the Next.js app:
  - **Preview deployment per PR** (ephemeral dev/review environment).
  - **`staging` branch → staging environment.**
  - **`main` → production**, executed only with **explicit founder approval**
    (production deploy is a hard gate).
- **Data:** stays in the **Supabase EU region** regardless of app hosting, to
  keep personal data in the EU/EEA for GDPR.
- **Secrets:** managed via Vercel and GitHub environment secrets; **never**
  committed to the repo.

## Alternatives considered
- **Railway (app + Postgres) + GitHub Actions:** single-vendor and low cost, but
  its preview-per-PR flow is less polished than Vercel's for Next.js, and we
  already get EU Postgres from Supabase; rejected for slightly weaker DX.
- **Self-managed VPS / Docker:** maximum control, but far more ops overhead and
  no free preview environments; contradicts the low-cost, fast-moving goal.
- **Netlify / Cloudflare Pages:** capable, but Vercel is the most first-class
  host for Next.js features.

## Consequences
- **Easier:** automatic per-PR previews, straightforward staging→prod promotion,
  standard CI, and generous free tiers (low cost). Matches the MVP spec exactly.
- **Harder / committed to:** two hosting vendors to configure (Vercel + Supabase)
  and a discipline of keeping data in the EU region. Production stays behind a
  manual founder-approval gate — no auto-deploy to prod.
- **Follow-ups created:**
  - T-003 (devops): create GitHub repo, protect `main`, PR-only flow, GitHub
    Actions running lint/test/build, verified green on a test PR.
  - T-004 (devops): deploy hello-world with PR previews, staging from `staging`,
    and one gated production deploy; document `docs/environments.md` and
    `docs/dev-setup.md`.
  - Document Vercel/Supabase secret management in `docs/environments.md`.
