# Platform Learnings

> The farm's long-term memory. Every incident, failed handoff, or repeated
> mistake becomes an entry here. When a lesson changes how an agent should
> behave, the agent's definition file is updated (founder approves).
>
> Entry format:
> ## YYYY-MM-DD — Short title
> - **What happened:**
> - **Root cause:**
> - **Rule going forward:**
> - **Agent definition changed?** none | <agent>: <summary of edit>

---

## Seed lessons (adopted from the design phase)

## 2026-07-03 — Walking skeleton before features
- **What happened:** (design decision) Risk identified that building features
  before the deploy pipeline hides integration problems until late.
- **Root cause:** Features feel like progress; pipelines feel like overhead.
- **Rule going forward:** Milestone 1 of every project is repo + CI +
  deployed hello-world across dev/staging/prod. No feature work before it.
- **Agent definition changed?** pm, devops: rule embedded.

## 2026-07-03 — Docs as a gate
- **What happened:** (design decision) Documentation written "later" rots or
  never happens, breaking agent onboarding.
- **Root cause:** Docs have no natural deadline unless tied to task completion.
- **Rule going forward:** A task cannot be DONE until affected docs are
  updated. The pm enforces; docs-agent verifies.
- **Agent definition changed?** pm, docs-agent: rule embedded.

## 2026-07-03 — Tasks must fit one session
- **What happened:** (design decision) Big tasks cause agents to lose the
  thread, half-finish, and mis-report status.
- **Root cause:** Context limits and long horizons degrade agent reliability.
- **Rule going forward:** Any task without concrete acceptance criteria, or
  larger than one focused session, gets split before assignment.
- **Agent definition changed?** pm: rule embedded.
