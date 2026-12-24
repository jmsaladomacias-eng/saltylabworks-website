# PROJECT_STATE.md

Operational source of truth for current project status. Update this file after significant tasks and before handing work to another agent.

## Project objective

Build and launch the multilingual (`en`, `es`, `fr`) static professional portfolio website for **SaltyLabWorks** (`saltylabworks.com`), positioning its owner as a Principal Enterprise Technology Solutions Architect (15+ years across enterprise architecture, infrastructure, cloud/multicloud, sales engineering, and AI) while establishing an independent brand for potential future consulting.

## Approved decisions

Brand (`SaltyLabWorks`), domain (`saltylabworks.com`), hybrid brand/personal identity, languages (`en` primary; `es`/`fr` secondary), portfolio-first initial visibility, static website architecture (no backend/database/CMS), Astro static output, GitHub → Cloudflare deployment direction, and interchangeable multi-agent governance on a single shared repository are approved. See [`DECISIONS.md`](./DECISIONS.md).

## Current phase

- **Phase 0 (Development environment and governance):** **Complete** (repository, governance, living diagrams, and Node.js LTS setup ready).
- **Phase 1 (Discovery and content):** **Complete** (`d7bd438`; outstanding `NEEDS CONFIRMATION` publication details tracked as open items).
- **Phase 2 (Information architecture and UX/UI):** **Complete** (Tasks 2A design system, 2B IA/content mapping, and 2C desktop/mobile wireframes complete; remaining owner decisions are tracked separately).
- **Phase 3 (Technology selection and frontend development):** **Complete** (Tasks 3A–3D implemented and approved from source, CSS, and production-build validation).
- **Phase 4 (QA and testing):** **Current** (automated QA is complete; detailed visual inspection and additional responsive optimization remain explicitly deferred).
- **Phase 5 (Cloudflare deployment and launch):** **Complete** (Cloudflare deployment succeeded on 19 December 2026; final owner verification/launch confirmation was recorded on 20 December 2026).

## Current status

- **Completed:** Independent repository (`main`), governance docs (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`), core docs (`README.md`, `PROJECT_BRIEF.md`, `ROADMAP.md`, `DECISIONS.md`, `PROJECT_STATE.md`), operational docs (`docs/WORKFLOW.md`, `docs/DEPLOYMENT.md`, `docs/PROJECT_RESET.md`), living Mermaid diagrams (`docs/diagrams/*.mmd`), Phase 1 content inventory (`docs/content/content-inventory.md`), Phase 2 deliverables (`docs/design/design-system.md`, `components.md`, `visual-references.md`, `information-architecture.md`, `wireframes.md`, `wireframes-desktop.mmd`, `wireframes-mobile.mmd`, `docs/content/content-mapping.md`, updated `docs/diagrams/information-architecture.mmd`), Phase 3 Astro frontend (`src/`, `astro.config.mjs`, `package.json`), and Phase 4A Playwright QA suite (`playwright.config.ts`, `tests/portfolio.spec.ts`, `@playwright/test` devDependency).
- **Pending:** Detailed visual inspection and additional responsive optimization remain deferred. A verify-only GitHub Actions CI workflow (`.github/workflows/ci.yml`) is implemented locally on `feature/github-actions-ci` and validated locally, but it is uncommitted and has never been executed remotely; CI is not claimed as active.
- **Blockers:** None for the production launch. Local validation is recorded as Astro build PASS, 34/34 Playwright tests PASS, and `git diff --check` PASS. A post-deployment accessibility incident from multiple Spanish network connections resumed without intervention; its cause remains unconfirmed and should be monitored for recurrence.

## Current work

The production source is public at `https://github.com/jmsaladomacias-eng/saltylabworks-website` on `main`. The latest repository commit is `c90de4f` (`docs: remove third-party design reference material`). The latest verified production deployment remains Cloudflare Pages deployment `6e951f08-514f-4905-b48e-55925a84f741`, built from commit `96fa712` (`docs: prepare public GitHub publication`) on 19 December 2026. Final owner verification/launch confirmation was recorded on 20 December 2026. Production URLs are `https://saltylabworks.com`, `https://www.saltylabworks.com`, and `https://saltylabworks-website.pages.dev`. Detailed visual inspection remains explicitly deferred.

### Production accessibility observation

After launch, access failed from multiple Spanish network connections with timeouts, QUIC errors, and a judicial blocking notice observed on a Digi mobile connection. The site loaded through a VPN exit outside Spain and later became accessible from Spain without any deployment, DNS, or code change. During investigation, Cloudflare Pages DNS resolved to `188.114.96.5` and `188.114.97.5`; Cloudflare deployment/domain status remained healthy and Cloudflare URL Scanner retrieved the Pages and apex URLs. This is recorded as a suspected collateral IP-blocking/network-path accessibility incident involving shared Cloudflare infrastructure, not a confirmed Cloudflare outage, security incident, ISP-specific cause, or confirmed blocklist entry. Current status: access has resumed without intervention; monitor for recurrence.

## Completed work

- **Task 0 — Project Initialization and Lightweight Multi-Agent Governance:**
  - Created `/home/developer/Projects/portfolio/saltylabworks-website` and initialized independent Git repository on branch `main` (`ed2b260`).
  - Created governance, planning, workflow, deployment, reset, and reference documentation plus `.gitignore`, `.env.example`, and empty `public/`, `src/`, `tests/` directories.
- **Task 1A — Import and Review Design Reference:**
  - Reviewed third-party reference material (since removed from the public repository) and synthesized IA, design tokens, responsive behavior, and candidate patterns (`3320b03`).
- **Task 1B & 1B.1 — Git Consolidation, Living Diagrams, C4 Review & Content Discovery Preparation:**
  - Created and syntax-validated five living Mermaid diagrams in `docs/diagrams/` (`information-architecture.mmd`, `c4-context.mmd`, `c4-container.mmd`, `deployment.mmd`, `project-roadmap.mmd`), added Section 5 policy to `AGENTS.md`, and committed (`8cb8322`).
- **Task 1C & 1D — Professional Content Discovery & Positioning:**
  - Added `references/private/` to `.gitignore`, analyzed `CV_JMSM_2026_MASTER_v5.pptx`, created `docs/content/content-inventory.md` and `docs/diagrams/career-timeline.mmd`, and recorded positioning/metric exclusions in `DECISIONS.md`.
- **Task 1E — Phase 1 Content Discovery Sign-off:**
  - Verified exclusions (`references/private/`), confidentiality rules, and committed Phase 1 deliverables (`d7bd438`).
- **Task 2A — SaltyLabWorks Design System:**
  - Documented proposed Executive Minimal + subtle Modern Tech design system in `docs/design/design-system.md`, `docs/design/components.md`, and `docs/design/visual-references.md`.
  - Updated `ROADMAP.md` (Phase 1 Complete, Phase 2 In progress) and `DECISIONS.md`.
- **Task 2B — SaltyLabWorks Information Architecture & Content Mapping:**
  - Defined proposed Hybrid IA (single-page core flow per `/`, `/es/`, `/fr/` + optional future project detail pages) in `docs/design/information-architecture.md`.
  - Mapped verified CV content and flagged gaps in `docs/content/content-mapping.md`.
  - Updated `docs/diagrams/information-architecture.mmd` and recorded approved visual/routing decisions in `DECISIONS.md`.
- **Task 2C — SaltyLabWorks UX Wireframes:**
  - Created desktop (`1440px`) and mobile (`390px`) low-fidelity wireframes in `docs/design/wireframes.md`, `docs/design/wireframes-desktop.mmd`, and `docs/design/wireframes-mobile.mmd` covering all 7 sections and accessibility/responsive rules.
- **Task 3A — Initialize SaltyLabWorks Development Environment:**
  - Installed Node.js LTS through NVM and initialized Astro with strict TypeScript, static output, and minimal dependencies.
  - Added static route entry points for `/`, `/es/`, and `/fr/`; production build generated all three HTML routes.
  - **Status: Complete.** Owner confirmed NVM, Node.js, npm, and the production build from the normal VS Code terminal.
- **Task 3B — SaltyLabWorks Design System & Frontend Foundation:**
  - Implemented shared layout, header/navigation, language selector, footer, section heading, and portfolio page components.
  - Added localized EN/ES/FR content data and the approved core sections: Hero, Expertise, Projects, Career, and Contact.
  - Added responsive design tokens, mobile navigation behavior, semantic landmarks, focus states, skip link, and reduced-motion support.
  - **Status: Foundation implemented; full website content and QA remain out of scope.**
- **Task 3B — Multilingual Static Page Foundation:**
  - Replaced the starter Astro page with the approved portfolio-first single-page structure.
  - Preserved the static language routes: `/`, `/es/`, and `/fr/`.
  - Established shared layout, navigation, language switching, and page-section components.
  - Implemented the responsive, accessible, zero-backend design-system foundation from `docs/design/`.
  - Used verified content only and kept unresolved publication details out of public-facing claims.
  - **Acceptance verified:** all three routes build as static HTML; core sections, metadata, shared structure, responsive behavior, accessibility baseline, and content restrictions are implemented.
- **Design Revision — Stronger Visual Reference Alignment:**
  - Reworked spacing, typography scale, hero treatment, rounded card geometry, pill CTAs, sticky navigation proportions, and responsive section rhythm.
  - Preserved SaltyLabWorks cobalt accents, approved information architecture, localized static HTML, and Enterprise Experience vs. Personal / Homelab separation.
  - **Status: Implemented; rendered-browser visual comparison remains outstanding.**
- **Task 3C — Editorial Visual Refinement:**
  - Reduced hero ornament and vertical dominance; refined the hero into a lighter editorial composition.
  - Changed Expertise to a lighter two-column editorial grid, Projects to a one-column editorial list, and Career to a date/content timeline with thin separators.
  - Preserved cobalt accents, EN/ES/FR routes, approved information architecture, accessibility behavior, and content restrictions.
  - **Status: Implemented; detailed visual inspection is explicitly deferred by owner decision until after initial publication.**
- **Task 3D — Visual QA Corrections:**
  - Completed ES/FR translations for visible content and accessibility labels, corrected Astro `class:list` directives, fixed tablet project-list behavior, aligned timeline rails and markers, and refined responsive H1 measure.
  - Added production absolute canonical/hreflang URLs with local/preview origin fallback.
  - Confirmed no Inter or IBM Plex Mono font assets are present; retained the approved system font stacks without downloading or adding assets.
  - **Status: Complete and approved from source/CSS/build validation.** Detailed visual inspection is deferred by owner decision until after initial publication.
- **Task 4A — Automated Browser QA (Playwright):**
  - Added `@playwright/test` devDependency, `playwright.config.ts` (running `npm run build` + `astro preview` on `127.0.0.1:4321`), `tests/portfolio.spec.ts` (34 tests across `/`, `/es/`, `/fr/` and `1440`/`1024`/`768`/`640`/`561`/`390`/`320` px viewports), `"test": "playwright test"` script in `package.json`, and `test-results/` + `playwright-report/` in `.gitignore`.
  - Downloaded Playwright Chromium headless shell and verified the suite executes successfully in the current development environment.
  - `npm run build` passes cleanly (3 static pages built).
- **Phase 4 QA Remediation — Six Playwright Failures:**
  - Root cause: Astro’s preview development toolbar injected four additional `<h1>` elements and contributed the 320px overflow. The page itself contained one H1.
  - Disabled Astro’s development toolbar in `astro.config.mjs` and compacted the narrow mobile menu label while preserving its accessible `aria-label`.
  - **Historical validation:** `npm run build` passed and `npm test` passed all 28 tests before the final test expansion.
- **Phase 4 QA Polish — Responsive timeline and multilingual metadata:**
  - Aligned the timeline rail and markers with the date/content columns from `561px` through `767px` without changing the mobile or desktop breakpoints.
  - Localized the brand link accessible name, page titles, career date descriptors, and `Python (Basic)` labels through the typed content model.
  - Strengthened Playwright coverage for exact localized page titles and brand-link labels.
  - Confirmed no Inter or IBM Plex Mono font assets are present; the owner approved retaining system font stacks.
- **Phase 4 validation:**
  - Verified build PASS, 34/34 Playwright tests PASS, and `git diff --check` PASS.
  - Coverage includes 1440px, 1024px, 768px, 640px, 561px, 390px, and 320px viewports.
  - Detailed visual inspection and further responsive optimization are explicitly deferred by owner decision, not represented as completed visual QA.
- **Task R1 — Verify-only CI (local implementation; remote verification pending):**
  - Added `.github/workflows/ci.yml` on branch `feature/github-actions-ci` (base `c90de4f`): triggers on Pull Requests targeting `main`; GitHub Actions with Node.js `26.15.0`; runs `npm ci`, Playwright Chromium install, `npm test` (build + 34 Playwright tests), and `npm audit --audit-level=high`. No deployment steps; Cloudflare Pages remains the sole deployment mechanism.
  - **Local validation:** `npm ci` PASS, `npm test` 34/34 PASS, `npm audit --audit-level=high` PASS. Four moderate vulnerabilities remain identified; no forced updates applied and Astro not downgraded.
  - **Status:** Implementation done locally. Branch commit and publication pending. Pull Request, remote GitHub Actions execution, and merge into `main` pending. Branch protection, required checks, and Cloudflare PR previews are not claimed as active.

## Phase 4 QA backlog

The automated rendered browser suite passes all 34 tests. Detailed visual inspection and additional responsive optimization are accepted owner deferrals and belong in the post-launch backlog; they do not block the immediate publication workflow.

## Open issues

- Remaining `NEEDS CONFIRMATION` items in `docs/content/content-inventory.md`: Immich on Kubernetes personal project details (not currently public), relative depth across Cloud/K8s/Terraform tools, anonymized enterprise pattern selection, Telco cert years (if desired), and portrait photo. Public contact is resolved as LinkedIn only.
- Detailed deployment automation settings and remaining content confirmations are not fully documented; production hosting itself is active.

## Immediate next actions

1. Review and approve the R1 workflow (`.github/workflows/ci.yml`) and this documentation update; then commit, publish the branch, and open a Pull Request targeting `main`.
2. Verify the first remote GitHub Actions run on the Pull Request before merging. Do not treat CI as active until a remote run passes.
3. Track detailed visual inspection and additional responsive optimization in the post-launch backlog.
4. Resolve remaining content `NEEDS CONFIRMATION` items before future content updates.
5. Monitor production accessibility for recurrence of the suspected network-path filtering incident.

Continuous post-launch operation is governed by the lifecycle documented in `docs/WORKFLOW.md`; GitHub Actions CI has no remote execution yet. Pull Request previews and rollback infrastructure remain unverified target capabilities. Cloudflare Pages production deployment from main is active.

## Audit allowlist work (uncommitted)

- **Branch:** `chore/npm-audit-allowlist` (from `main`; PR #2 branch `docs/m1-ci-state-reconciliation` untouched).
- **Change:** temporary, owner-authorized exception for nine transitive GHSA advisories (domutils/css-what). New gate `scripts/check-audit-allowlist.mjs` (exact-GHSA matching, fail-closed) with `node:test` suite `scripts/check-audit-allowlist.test.mjs` (15 tests, scenarios A–I); CI audit step replaced in `.github/workflows/ci.yml`; docs in `docs/security/npm-audit-allowlist.md` + `DECISIONS.md` entry. No dependency, Astro, or lockfile changes.
- **Validation:** `npm run test:audit` 15/15 PASS; `npm run audit:gate` PASS on live data (2 allowlisted HIGH accepted, 0 blocking); `npm ci` PASS; `npm test` 34/34 PASS (requires localhost proxy bypass in sandboxed shells); `git diff --check` PASS.
- **Hardening (`30cb638`, same branch/PR):** entries without `via` and dangling string references now fail the gate (`AuditInputError`); new tests added. Revalidated: `test:audit` 18/18 PASS, `audit:gate` PASS live, `npm ci` PASS, `npm test` 34/34 PASS, `git diff --check` PASS. PR #2 branch verified intact at `dfded0e`.

## Last handover

- **Last working agent:** Muse Code
- **Last completed task:** R1 verify-only CI documentation update (uncommitted; workflow `.github/workflows/ci.yml` implemented locally on this branch)
- **Git branch:** `feature/github-actions-ci`
- **Base commit:** `c90de4f` (`docs: remove third-party design reference material`)
- **Outstanding changes:** One untracked R1 workflow file (`.github/workflows/ci.yml`) plus uncommitted documentation updates in `PROJECT_STATE.md`, `DECISIONS.md`, `ROADMAP.md`, `docs/DEPLOYMENT.md`, and `docs/WORKFLOW.md`. No commit, push, Pull Request, or remote GitHub Actions execution has occurred.
- **Next recommended action:** Owner review and approval of the workflow and documentation; then commit, publish the branch, open a Pull Request targeting `main`, and verify the first remote CI run before merging. Do not treat CI, branch protection, required checks, or PR previews as active.
