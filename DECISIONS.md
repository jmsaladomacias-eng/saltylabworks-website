# DECISIONS.md

This file separates **approved decisions**, **proposals**, and **unresolved questions**. Agents must never treat a proposal as an approved decision.

## 1. Approved Decisions

- **Brand:** SaltyLabWorks.
- **Domain:** `saltylabworks.com`.
- **Brand Identity:** Hybrid — SaltyLabWorks professional brand paired with the owner as the visible person and primary source of credibility.
- **Primary Language:** English.
- **Secondary Languages:** Spanish and French.
- **Initial Visibility:** Professional portfolio (not an actively marketed consulting business; no fabricated team, clients, or testimonials).
- **Architectural Direction:** Simple static website; no backend, database, authentication, CMS, CRM, e-commerce, or Kubernetes in the initial release.
- **Hosting & Deployment:** Cloudflare Pages is the current static hosting provider. The public GitHub repository's `main` branch is the production source, built with Astro and published by Cloudflare Pages at `saltylabworks.com`.
- **Domain and DNS:** Cloudflare manages registration/DNS for `saltylabworks.com`; apex and `www` point to the Pages project through proxied CNAME records. Existing MX and TXT records are preserved.
- **Development Governance:** Interchangeable multi-agent development (Google Anti-gravity, OpenAI Codex, Anthropic Claude Code) sharing one repository and one source of truth (`AGENTS.md` + project docs).
- **Approved Public Employers (Career Timeline):** INSERM, Orange, Schneider Electric, Nokia, and Oracle (consistent with public LinkedIn profile).
- **Commercial Metrics (`NOT FOR PUBLICATION`):** CV pipeline (`€5M+` annual complex opportunity pipeline) and lead-generation (`~30%` qualified leads increase) figures must not be published on the website or replaced with equivalent revenue/pipeline/conversion claims; retained in internal inventory only as `NOT FOR PUBLICATION — Owner decision`.
- **Positioning Emphasis:** Highlight enterprise technology architecture, cloud/infrastructure/multicloud, systems integration and modernization, AI and data platforms, technical leadership and solution engineering, strategic technical customer engagement, business-to-technology translation, and adaptability across enterprise environments and domains.
- **Dual Long-Term Positioning (Implicit Future Advisory):** Strengthen employability for senior/principal enterprise roles while establishing an independent identity (`SaltyLabWorks`) capable of supporting future advisory or freelance work—without announcing an active consulting business, inventing clients/services/testimonials/teams, or running active commercial marketing.
- **Visual Direction & Typography:** Executive Minimal + subtle Modern Tech; light neutral palette with restrained cobalt blue accents; retain the existing system font stacks. This supersedes the earlier self-hosted Inter/IBM Plex Mono direction; those fonts will not be downloaded or added.
- **Multilingual Static Routes:** English primary (`/`), Spanish (`/es/`), and French (`/fr/`) rendered as static language-specific routes.
- **Commercial Services Section:** Omitted from the initial release (portfolio-first positioning).
- **Public Contact:** LinkedIn only. Do not publish an email address or add a contact form; use the verified LinkedIn URL.
- **Personal / Homelab Publication:** Temporarily remove the Personal / Homelab project card from the public website. Preserve underlying project information in project materials and do not publish placeholder or fabricated content.
- **Static Site Generator:** Astro with static output, validated in Task 3A for the approved static, multilingual, SEO-friendly, accessible, Cloudflare-compatible architecture.
- **Lifecycle governance:** The initial build uses Phases 4 and 5 for QA and launch; after launch, changes follow the documented Continuous Operation & Improvement lifecycle in `docs/WORKFLOW.md`.
- **Review and release principles:** Feature branches, Pull Requests, appropriate validation, explicit approval, preview inspection, production verification, and rollback documentation are approved workflow principles. No direct unreviewed production changes are permitted.
- **GitHub Publication:** The repository is public at `https://github.com/jmsaladomacias-eng/saltylabworks-website`; `main` is the production branch. Latest published commit is `c90de4f` (`docs: remove third-party design reference material`).
- **Hosting decision:** Do not migrate to OCI or another hosting provider at this stage. A VM with a reserved public IP remains a possible future alternative, not the current architecture.
- **Temporary npm audit exception (domutils/css-what):** The nine transitive GHSA advisories listed in [`docs/security/npm-audit-allowlist.md`](./docs/security/npm-audit-allowlist.md) (six domutils, three css-what, via css-select 6.0.0 / svgo 4.1.0 / Astro 7.5.2) are accepted temporarily. They are not fixed and the risk is accepted for now because no patched releases are reachable without breaking the Astro 7.5.2 lock. CI enforces the exception by exact GHSA id via `scripts/check-audit-allowlist.mjs` and still fails on any other HIGH/CRITICAL advisory, on unidentifiable advisories, and on audit execution/parse errors. The exception must be retired as soon as compatible patched upstream releases allow a clean `npm audit --audit-level=high` run. The allowlist must not be extended without a new explicit owner decision.

## 2. Proposals (Pending Explicit User Approval)

- **Hybrid Information Architecture (`docs/design/information-architecture.md`):** Single-page core flow per language (`/`, `/es/`, `/fr/`) covering Home/Hero, Expertise/Capabilities, Projects, About/Career, and Contact, with optional dedicated `/projects/<slug>` detail pages reserved for future rich project write-ups.
- **Component & Token Specs (`docs/design/design-system.md`, `docs/design/components.md`):** Specific HEX palette (`#F7F8FA`, `#0F172A`, `#1D4ED8`/`#1E40AF`), `1080px` measure, mobile-first breakpoints, accessible mobile nav, and `Enterprise Experience` vs. `Personal / Homelab` badges.

## 3. Unresolved Questions

- Remaining publication decisions from the content inventory: career narrative wording and any future verified selection of production vs. personal/homelab projects for publication.
- Detailed visual inspection and additional responsive optimization remain deferred.

## 4. Target Technical Configuration — Pending or Unverified

- `main` as the production branch and feature branches for changes.
- GitHub Actions CI for build and test execution (verify-only; workflow `.github/workflows/ci.yml` implemented locally on `feature/github-actions-ci`, pending commit, Pull Request, remote verification, and merge).
- Cloudflare Pages Pull Request previews and production deployment after approved merge.
- Automatic production deployment on approved merge to `main`.
- **CI scope:** GitHub Actions is verify-only — it must never deploy. Cloudflare Pages remains the sole deployment mechanism.

The GitHub Actions CI workflow has been implemented locally but has not yet been executed remotely. Branch protection, required checks, and Cloudflare Pages Pull Request previews remain unverified. Automatic production deployment from `main` through Cloudflare Pages is active. GitHub Actions is strictly verify-only and does not deploy.
