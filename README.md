# Agent Farm — Starter Kit

An orchestrated multi-agent platform where you (the founder) describe what you want
to build, an orchestrator agent turns that into a project brief, and a team of
specialized agents builds, tests, documents, and improves the product — while you
handle the business.

This starter kit turns **Claude Code into your first orchestrator** (Phase 0),
and contains the full specification for building the platform itself (Phase 1+).

## How to use this kit

1. Copy this folder to your machine and open it in VS Code.
2. Initialize git: `git init && git add . && git commit -m "Agent farm v0"`
3. Open a terminal and start Claude Code in this directory: `claude`
4. Say: **"Read CLAUDE.md and docs/VISION.md, then start an intake conversation
   with me for my first project."**
5. The orchestrator (Claude Code) will interview you, write a project brief to
   `docs/brief.md`, propose an agent roster, and start delegating work to the
   subagents defined in `.claude/agents/`.

## What's in here

| Path | Purpose |
|---|---|
| `CLAUDE.md` | The orchestrator's operating instructions. Claude Code reads this automatically at session start. |
| `docs/VISION.md` | The long-term platform vision, so any agent understands where this is going. |
| `docs/MVP-SPEC.md` | What to build for the platform MVP — phases, scope, out of scope. |
| `docs/LEARNINGS.md` | Platform-level lessons. Grows over time; this is how the farm gets smarter. |
| `docs/templates/brief-template.md` | Template the orchestrator uses during intake. |
| `docs/templates/adr-template.md` | Template for Architecture Decision Records. |
| `docs/decisions/` | ADRs live here, numbered (`0001-...md`). |
| `.claude/agents/pm.md` | Project Manager subagent — decomposes work, tracks the board, enforces gates. |
| `.claude/agents/builder.md` | Fullstack builder subagent — writes the actual code. |
| `.claude/agents/devops.md` | DevOps subagent — environments, CI/CD, deployments. |
| `.claude/agents/docs-agent.md` | Documentation subagent — keeps docs and ADRs alive. |
| `TASKS.md` | The task board. Single source of truth for what's happening. |

## The rules that make this work

1. **Everything is markdown in git.** Briefs, decisions, tasks, lessons. Agents
   read and write files; git gives you history, diffs, and rollback.
2. **Docs are a gate, not an afterthought.** A task is not DONE until
   documentation and the task board are updated.
3. **Human gates.** Deployments to production, spending money, and deleting data
   always stop and ask you first.
4. **Every failure becomes a lesson.** When an agent messes up, the fix includes
   an entry in `docs/LEARNINGS.md` and, if warranted, an edit to that agent's
   definition file. This is the platform learning loop.
5. **Recruit agents as needed.** Start with PM + builder + devops + docs. Add
   QA, payments, content, SEO agents when a real gap appears — the orchestrator
   proposes them, you approve, it writes the definition file.

## Roadmap (short version — full version in docs/MVP-SPEC.md)

- **Phase 0 (now):** Claude Code as orchestrator, manual cockpit. Run a real
  project through it (the dating site) and tune the agent definitions.
- **Phase 1:** Extract the loop into a real runtime (Claude Agent SDK), project
  repo templates, SQLite task store.
- **Phase 2:** Environment scaffolding as the DevOps agent's first-class skill
  (GitHub + CI + dev/staging/prod hosting).
- **Phase 3:** Dashboard — project overview, agent activity, approval buttons,
  intake chat UI.
- **Phase 4:** Multi-project. Phase 5+ (parked): agent marketplace / rental.
