# MVP Specification — Agent Farm Platform

Goal of the MVP: prove the loop **intake → brief → environments → agents build
→ docs & learnings accumulate** on ONE real project, then extract it into a
reusable platform.

## Phase 0 — Claude Code as the cockpit (current phase)

No platform code. Claude Code IS the orchestrator, using `CLAUDE.md` and the
subagents in `.claude/agents/`.

Deliverables:
- [ ] Run a full intake conversation; produce and approve `docs/brief.md`
      for the first real project.
- [ ] First ADRs written (stack choice, hosting choice).
- [ ] Walking skeleton milestone delivered by the subagents: repo, CI,
      hello-world deployed to dev/staging/prod.
- [ ] At least 5 entries in `docs/LEARNINGS.md` and at least one approved
      improvement to an agent definition file.

Exit criteria: the loop works end to end with the founder as the only UI.

## Phase 1 — Extract the runtime

Turn the manual loop into code, using the Claude Agent SDK
(https://docs.claude.com/en/api/agent-sdk/overview — verify current docs).

Components:
- **Project template**: script that scaffolds a new project repo
  (docs tree, templates, agents dir, task store, git init).
- **Task store**: move `TASKS.md` to SQLite (`tasks.db`) with a thin CLI
  (`farm task add|claim|done|block|list`). Keep a generated `TASKS.md`
  as the human-readable view.
- **Runner**: a process that takes a task ID, spawns the right agent from its
  definition file inside the project workspace (Docker container per project),
  streams its log, and enforces gates (a gated action pauses the run and
  notifies the founder).
- **Model router**: agent definitions declare a tier (frontier/mid/cheap);
  a single config file maps tiers to concrete models.

Out of scope: any web UI, multi-user, auth.

## Phase 2 — Environment scaffolding as a first-class skill

The devops agent gets a hardened playbook (stored as a reusable skill/doc):
- Create GitHub repo, protect main, PR-based flow.
- CI on GitHub Actions: lint, test, build on every PR.
- Hosting on Vercel or Railway: preview per PR, staging branch → staging env,
  main → production (production deploy behind human gate).
- Secrets management documented; no secrets in the repo, ever.

Exit criteria: a brand-new project goes from brief to deployed walking
skeleton with zero manual infra clicks except approvals.

## Phase 3 — Dashboard

A simple web app (boring stack, e.g. Next.js + SQLite/Postgres):
- Project list and per-project view: brief, milestones, task board, recent
  ADRs and learnings.
- Live agent activity feed (what each agent is doing / last did).
- **Approval inbox**: pending gates with Approve / Reject and context.
- Intake chat UI wired to the orchestrator (replaces talking via Claude Code).

## Phase 4 — Multi-project

- Start project #2 from the dashboard using the intake flow.
- Platform-level `LEARNINGS.md` and agent definition library shared across
  projects (project-specific overrides allowed).
- Basic cost tracking per project/agent (tokens, hosting).

## Non-goals for the MVP (explicitly parked)

- Custom IDE or code editor of any kind.
- Training or self-hosting LLMs.
- Agent marketplace / rental.
- Multi-tenant SaaS, billing, public signup.

## Success metric for the whole MVP

The founder can take a second idea from conversation to a deployed,
documented walking skeleton in under a day of their own attention,
with agents doing the work.
