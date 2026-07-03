# Vision — The Agent Farm Platform

## One sentence

A platform where a founder describes an idea in conversation, and a team of
specialized AI agents is assembled to build, deploy, test, document, and
continuously improve it — while the founder focuses on the business.

## The experience we are building toward

1. **Intake.** The user talks with an orchestrator agent about their idea —
   a real conversation, with follow-up questions, until shared understanding
   is reached. The user can also hand over documents. The output is an
   approved project brief.
2. **Foundation.** Before any features, the platform scaffolds a professional
   setup: git repository, CI/CD, and dev / staging / production environments,
   verified working end to end (walking skeleton).
3. **The team.** The orchestrator proposes a minimal agent roster (PM,
   builder, devops, docs) and recruits more agents as the project grows
   (QA, payments, content, SEO, test users...). Agents coordinate through
   shared state — the repo and the task board — not through chatter.
4. **The loop.** Agents build → test → measure → improve, mostly autonomously,
   with human gates at production deploys, spending, and destructive actions.
5. **The memory.** Everything is documented: project docs, decision records
   (ADRs), and platform-level learnings. New agents (or new model versions)
   can onboard from the docs alone. Lessons from every project flow back into
   agent definitions — the platform gets smarter with every project.

## Strategic principles

- **Dogfood first.** The platform's first customer is our own project
  (a dating site). Every platform feature must be justified by a real failure
  or friction encountered while building it.
- **No custom IDE.** Agents work headlessly on files, shell, and git. The
  human-facing surface is a dashboard (status, activity, approvals, intake
  chat), not an editor.
- **Ride the frontier.** We do not train foundation models. We use the best
  available models through a model-router: each agent declares a tier
  (frontier / mid / cheap), never a hardcoded model. Fine-tuning on our own
  accumulated data is a possible year-two optimization.
- **The moat is accumulated knowledge.** Playbooks, agent definitions,
  decision records, and measured track records — assets that compound and
  cannot be copied by pointing a raw model at the same task.
- **Git is the backbone.** Branches, PRs, reviews, history. We integrate with
  GitHub/GitLab, Vercel/Railway/Fly-class hosting, and Stripe — we do not
  rebuild them.

## Later (parked, intentionally)

- **Agent marketplace / rental:** users rent out proven agents with
  platform-verified track records. Requires the measurement and learning
  infrastructure we are building anyway. Revisit after multi-project works.
- **Fine-tuned in-house models** for narrow, high-volume agent roles.
