# Dating Platform (working title)

The product app for the Scandinavian ↔ Eastern-European dating platform. It is
built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS**, per
`../docs/decisions/0001-application-stack.md`.

This is currently the **Milestone 0 walking skeleton**: a hello-world page that
exists to prove the build/test/deploy pipeline works end to end. There are no
product features yet.

## Prerequisites

- **Node.js 22 LTS** (or any of Node `^20.19`, `^22.13`, `>=24`). CI runs on
  Node 22.
- **npm** (bundled with Node).

## Install

```bash
cd product
npm install
```

## Run locally (dev)

```bash
npm run dev
```

Then open http://localhost:3000.

## Available scripts

| Script               | What it does                                     |
| -------------------- | ------------------------------------------------ |
| `npm run dev`        | Start the Next.js dev server (hot reload).       |
| `npm run build`      | Production build (compiles + type-checks).       |
| `npm start`          | Serve the production build (run `build` first).  |
| `npm run lint`       | Run ESLint.                                      |
| `npm test`           | Run the Vitest suite once (used by CI).          |
| `npm run test:watch` | Run Vitest in watch mode for local development.  |

## Testing

Unit tests use **Vitest** + **React Testing Library** (`jsdom` environment).
Test files live in `__tests__/`. `npm test` runs the suite once and is what CI
executes; use `npm run test:watch` while developing.

## Environment variables & secrets

None are required for the walking skeleton. Secrets (e.g. Supabase keys) are
**never** committed — they will be provided via the host's secret storage and
documented by name only in `../docs/environments.md`.

## CI

Every pull request and every push to `main` runs lint + test + build via GitHub
Actions (`../.github/workflows/ci.yml`).
