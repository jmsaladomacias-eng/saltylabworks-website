# SaltyLabWorks Website

Repository for **SaltyLabWorks** (`saltylabworks.com`), a multilingual static professional website and technology portfolio.

## Repository Overview

- `AGENTS.md` — Canonical shared instructions and Project Alignment Protocol for all AI coding agents.
- `CLAUDE.md` / `GEMINI.md` — Agent-specific entry points referencing `AGENTS.md`.
- `PROJECT_BRIEF.md` — Project identity, positioning, scope, constraints, and Definition of Done.
- `ROADMAP.md` — Project phases and current phase status.
- `DECISIONS.md` — Approved architectural/product decisions, proposals, and open questions.
- `PROJECT_STATE.md` — Operational source of truth for current progress and agent handover.
- `docs/` — Operational guides (`WORKFLOW.md`, `DEPLOYMENT.md`, `PROJECT_RESET.md`).
- `references/` — Reserved for private reference material; no third-party material is published.
- `public/`, `src/`, `tests/` — Website assets, Astro source, and Playwright tests.

## Current Status

SaltyLabWorks is publicly deployed. The public source repository is [`jmsaladomacias-eng/saltylabworks-website`](https://github.com/jmsaladomacias-eng/saltylabworks-website), and the production site is [`saltylabworks.com`](https://saltylabworks.com). Cloudflare Pages builds the Astro static site from `main` with `npm run build` and publishes `dist/`; the `www` and `pages.dev` URLs are also available. Detailed visual inspection remains deferred, while automated build and browser QA are complete. See [`PROJECT_STATE.md`](./PROJECT_STATE.md), [`ROADMAP.md`](./ROADMAP.md), and [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) for operational details.
