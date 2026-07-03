# Project Brief — Scandinavian ↔ Eastern-European Dating Platform (working title)

> Written by the orchestrator after the intake conversation.
> Status: APPROVED (by founder, 2026-07-03)

## One-liner
A traditional, profile-and-chat-centric dating website connecting Scandinavian
men with women from Ukraine and Eastern Europe, with built-in live chat
translation so a shared language is never required — built primarily as the
first real project to exercise and prove out the agent-farm platform.

## Problem & goal
There are many single men in Scandinavia and many women in Ukraine / Eastern
Europe, and the language barrier plus the lack of a *trustworthy* platform in
this niche makes it hard for them to meet. Existing options in this category are
widely associated with scams and fake profiles, so the real opening is a
platform that feels **safe and real**.

Two goals, in priority order:
1. **Primary (platform goal):** serve as the dogfood project that proves the
   agent-farm loop works — intake → brief → environments → agents build →
   docs & learnings accumulate. Every friction point we hit becomes a learning
   and, where warranted, an agent-definition improvement.
2. **Secondary (product goal):** build a dating platform that genuinely works —
   real people can create profiles, find each other, and communicate across
   languages. Monetization and growth come *after* the core product works well.

**Success, sequenced:** first the platform works and connects people; then
marketing to grow users; then a conversion strategy to get men to upgrade to
paid (studying competitors such as Badoo and RussianCupid). Earning money is a
later-stage goal, not a v1 goal.

## Target users
- **Paying side — men:** from Scandinavia (Sweden primary; also Norway, Denmark,
  Finland), ages ~30–65, looking for serious connections. Men pay for the
  service (subscription).
- **Free side — women:** from Ukraine and Eastern Europe. Free to use. The
  platform's health depends on this side being real and verified.
- **Cold-start reality:** a dating marketplace is only as valuable as its
  women's side; men will not pay to browse empty profiles. How we attract and
  seed the women's side is an open business question (see risks). Initial
  operation is on test/seed data.

## Core features (v1)
The first valuable release is the **core dating loop**. Nothing beyond this ships
in v1.
1. **Registration & authentication** — sign up, log in, basic role (man / woman)
   and country.
2. **Profiles** — create and edit a profile (photos, age, location, interests,
   about); browse other users' profiles.
3. **Search & browse discovery** — find profiles by filters (age, country,
   interests). Discovery is search/browse-driven, **not** swipe-driven.
4. **1:1 chat with live translation** — real-time messaging where each user
   reads/writes in their own language; messages are translated via a proven
   translation API. This is the signature feature.
5. **Trust & safety foundation (v1-critical):**
   - Manual profile approval before a new profile goes live.
   - Photo/selfie verification with a "verified" badge (via a 3rd-party
     verification/KYC API).
   - Report, block, and a moderation queue.
6. **Multi-language UI** — interface available in the seven launch languages.

**Launch languages (UI + chat):** English, Swedish, Norwegian, Danish, Finnish,
Ukrainian, Russian.

## Explicitly out of scope (for now)
Discussed and deliberately postponed to keep v1 focused:
- **Payments / subscriptions.** Built in the release *after* the core works
  (v1.1). Success of v1 is measured by connection, not revenue.
- **In-chat automated scam detection** (pattern/LLM-based). The next feature
  after core; not in the first release.
- **Travel-buddy feature** (travel ads to find companions). A differentiator,
  deferred to a later phase after core dating works.
- **Engagement extras** — interest-based conversation starters, prompts, boosts.
  Lightweight and desirable, but post-core.
- **Native mobile apps.** Web first; mobile app later.
- **Swiping** — deliberately not the interaction model.
- **Marketing & conversion strategy** — a separate later workstream (study
  Badoo, RussianCupid, etc.).

## Constraints
- **Cost:** keep all running costs as low as possible while still delivering a
  fast, usable platform. Any paid service (hosting, translation API,
  verification API) is behind the founder spending gate.
- **Compliance:** GDPR applies (EU/EEA + Ukrainian users). Build with GDPR in
  mind from the start (consent, data minimization, right to deletion, no secrets
  in the repo). Note: while running on test/seed data only, GDPR is a design
  target rather than live legal exposure; it becomes a live obligation the moment
  real personal data enters the system.
- **Legal entity:** founder has a company set up. Platform is for **test purposes
  initially** — not a public launch to real users yet.
- **Brand:** no name, domain, or brand assets yet — created as we go. This is
  acceptable because the primary purpose is testing the agent-farm.
- **Tech:** prefer boring, proven technology (per platform principles). Any
  exotic choice requires an ADR.

## Key risks & open questions
- **Trust is the whole game.** In this niche, scams and fake profiles are the
  default failure mode and the source of the category's bad reputation. If the
  platform doesn't feel safe and real, no feature saves it. Trust & safety is
  treated as core, not an add-on.
- **Cold-start / supply side (open):** no confirmed channel yet to attract
  Ukrainian / Eastern-European women. To be figured out as we go; affects
  onboarding design and what "launch" means.
- **Translation quality & cost (open):** which API best covers Ukrainian and
  Russian well and cheaply (e.g. DeepL vs Google vs Azure). To be settled in an
  ADR.
- **Verification vendor & cost (open):** which selfie/ID verification provider
  fits the budget and the launch countries. To be settled when trust features
  are built.
- **Reputational / ethical care:** the "Scandinavian men + Eastern-European
  women, men pay" category sits near exploitative "mail-order bride" territory.
  Design and copy should treat both sides with respect and center genuine
  connection and safety.
- **Regulatory:** age verification (18+) and GDPR data-subject rights must be
  designed in before real users.

## Success metrics
Because this is first a platform test bed, metrics are two-tier:

**Agent-farm (primary):**
- The core dating loop is delivered end-to-end by the subagents, with the
  founder as the only UI.
- Walking skeleton (repo + CI + hello-world across dev/staging/prod) delivered
  before any feature work.
- ≥5 entries in `docs/LEARNINGS.md` and ≥1 approved agent-definition
  improvement by the end of Milestone 0.

**Product (secondary, once core ships):**
- Real people can register, get verified/approved, search profiles, and hold a
  translated conversation end-to-end.
- Qualitative "it connects people": at least one real cross-language
  conversation that would not have been possible without the translation.
- (Later, post-payments) conversion of men to paid — target set when marketing
  workstream begins.

## Approval
- [x] Founder has read and approved this brief. (2026-07-03)
