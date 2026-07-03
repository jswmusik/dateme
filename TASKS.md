# Task Board

> Single source of truth for work status. Maintained by the pm agent.
> Statuses: TODO | IN-PROGRESS | BLOCKED | REVIEW | DONE
> Format per task — keep exactly this structure:
>
> ### T-### — Title
> - **Status:** TODO
> - **Owner:** builder | devops | docs-agent | pm | orchestrator
> - **Depends on:** T-### (or —)
> - **Acceptance criteria:**
>   - Concrete, verifiable criterion
> - **Notes:** (history, blockers, evidence when done)

---

## Milestone 0 — Bootstrap the farm

### T-001 — Intake conversation and project brief
- **Status:** DONE
- **Owner:** orchestrator
- **Depends on:** —
- **Acceptance criteria:**
  - Intake conversation with founder completed
  - `docs/brief.md` written from the template
  - Founder has explicitly approved the brief (checkbox ticked, date noted)
- **Notes:** DONE 2026-07-03. Brief approved by founder; see `docs/brief.md`.
  Dogfood project: Scandinavian↔Eastern-European dating platform, built to
  exercise the agent-farm. v1 = core dating loop (profiles, search, translated
  chat, trust foundation) in 7 languages. Payments/travel/marketing deferred.

### T-002 — Stack and hosting decision
- **Status:** DONE
- **Owner:** orchestrator
- **Depends on:** T-001
- **Acceptance criteria:**
  - ADR-0001 (application stack) written and Accepted
  - ADR-0002 (hosting/CI choice) written and Accepted
- **Notes:** DONE 2026-07-03, founder-approved. Stack: Next.js + TypeScript +
  Tailwind + Supabase (Postgres/Auth/Realtime/Storage, EU region); translation
  API chosen later. Hosting/CI: GitHub + GitHub Actions + Vercel (PR previews,
  staging branch, gated prod). See `docs/decisions/0001-*` and `0002-*`.

### T-003 — Walking skeleton: repo and CI
- **Status:** IN-PROGRESS
- **Owner:** devops
- **Depends on:** T-002
- **Acceptance criteria:**
  - GitHub repo configured, main protected, PR-only flow
  - CI runs lint + test + build on PRs and main, verified green on a test PR
- **Notes:** Split into local (ungated) and external (needs founder accounts).
  - LOCAL (in progress, devops, 2026-07-03): git init this folder; scaffold
    Next.js+TS+Tailwind app in `product/`; hello-world page; lint/test/build
    scripts + one passing test; `.github/workflows/ci.yml`; `.gitignore`;
    initial commit on main. App lives in `product/` subdir of this repo
    (Phase-0 simplification; separate repos come in Phase 1).
  - EXTERNAL (blocked on founder): create GitHub repo, push, protect `main`,
    open a test PR and verify CI green. Founder handling accounts + CLI auth
    (gh/vercel/supabase) per decision 2026-07-03. Free tier only; anything
    that would cost money stops for founder approval.

### T-004 — Walking skeleton: hello-world across environments
- **Status:** TODO
- **Owner:** devops
- **Depends on:** T-003
- **Acceptance criteria:**
  - Hello-world app deployed; PR previews working
  - Staging auto-deploys from `staging` branch; URL recorded
  - Production deploy performed once, WITH founder approval; URL recorded
  - `docs/environments.md` and `docs/dev-setup.md` written and verified
- **Notes:** Production deploys always gate on founder approval.

### T-005 — Milestone 0 retrospective
- **Status:** TODO
- **Owner:** pm
- **Depends on:** T-004
- **Acceptance criteria:**
  - Retro written; at least 3 entries added to `docs/LEARNINGS.md`
  - Any proposed agent-definition improvements listed for founder approval
- **Notes:**
