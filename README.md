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
- `references/` — Design inspiration notes (see `references/zeus-castillo/README.md`).
- `public/`, `src/`, `tests/` — Website assets, Astro source, and Playwright tests.

## Current Status

Phase 4 (QA and testing) is the current phase. The multilingual Astro site is build-validated and the 34-test Playwright suite passes across the documented viewport set. Detailed visual inspection is an accepted owner deferral for the post-launch backlog. Phase 5 deployment to GitHub and Cloudflare remains pending. See `PROJECT_STATE.md` and `ROADMAP.md` for details.
