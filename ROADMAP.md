# ROADMAP.md

## Project Phases

| Phase | Description | Status |
|---|---|---|
| 0 | Development environment and governance | Complete |
| 1 | Discovery and content | Complete |
| 2 | Information architecture and UX/UI | Complete |
| 3 | Technology selection and frontend development | Complete |
| 4 | QA and testing | In progress |
| 5 | Cloudflare deployment and launch | Pending |

## Phase Notes

- **Phase 0 (Development environment and governance):** Repository structure, multi-agent governance, foundational documentation, and Node.js LTS setup are complete.
- **Phase 1 (Discovery and content):** Complete. The signed-off discovery deliverables are committed; remaining `NEEDS CONFIRMATION` publication details are tracked as unresolved owner decisions.
- **Phase 2 (Information architecture and UX/UI):** Complete. Design system (`2A`), hybrid IA and content mapping (`2B`), and desktop/mobile wireframes (`2C`) are documented and reflected in the implementation. Any remaining owner decisions are recorded in `DECISIONS.md` and do not change the phase status.
- **Phase 3 (Technology selection and frontend development):** **Complete.** Tasks 3A–3D are implemented and approved from source, CSS, and production-build validation. Rendered browser QA is explicitly deferred to Phase 4.
- **Phase 4 (QA and testing):** **Current.** Automated validation is complete: build PASS and 34/34 Playwright tests PASS across 1440px, 1024px, 768px, 640px, 561px, 390px, and 320px. Detailed visual inspection and additional responsive optimization are accepted owner deferrals for the post-launch backlog.

- **Publication preparation:** The owner approved a public GitHub repository named `saltylabworks-website`. The local initial commit is `cac4dea` (`feat: launch multilingual SaltyLabWorks portfolio foundation`), and the working tree was clean after that commit. Public repository creation is the next pending action; GitHub remote configuration, initial push, CI/CD, and Cloudflare deployment have not occurred.

## Task 3A — Initialize SaltyLabWorks Development Environment

**Status:** Complete.

Final validation was confirmed from the owner’s normal VS Code terminal. No application code was changed in this validation update.

## Task 3B — Multilingual Static Page Foundation

### Implemented scope

- Replace the starter Astro page with the approved portfolio-first single-page structure.
- Preserve static routes `/`, `/es/`, and `/fr/`.
- Establish shared layout, navigation, language switching, and page-section components.
- Apply the approved responsive and accessible design-system foundation.
- Use verified content only; leave unresolved publication details as explicit placeholders.
- Avoid UI frameworks, backend services, CMS, contact integrations, and deployment work.

### Acceptance criteria status

- `npm run build` succeeds and emits static HTML for all three language routes.
- Each route includes Hero, Expertise/Capabilities, Projects, Career, Contact, and Footer sections.
- Language links resolve directly to all three routes and expose correct document language metadata.
- Shared components/layout prevent unrelated duplication across language pages.
- Layout matches the documented desktop/mobile direction and has no horizontal overflow at 390px.
- Accessibility baseline includes semantic landmarks, heading hierarchy, skip link, visible focus states, and accessible mobile navigation.
- No fabricated professional claims, customers, metrics, projects, credentials, or contact details are introduced.

**Status:** Foundation implemented and build-validated. Detailed visual inspection is deferred by owner decision until after initial publication.

## Task 3C — Editorial Visual Refinement

**Status:** Implemented; detailed visual inspection explicitly deferred by owner decision until after initial publication.

- Reduced the hero ornament and vertical dominance.
- Refined Expertise into a lighter two-column editorial layout.
- Refined Projects into a one-column editorial project list with subtle metadata and technology tags.
- Refined Career into a clean date/content timeline with thin separators.
- Kept the approved information architecture, content restrictions, cobalt identity, and EN/ES/FR routes unchanged.

## Task 3D — Visual QA Corrections

**Status:** Complete; detailed visual inspection explicitly deferred by owner decision until after initial publication.

- Completed visible ES/FR translations, including capability cards, career content, credentials, labels, and accessibility text.
- Corrected Astro conditional classes for active language and current timeline marker.
- Kept the project list single-column at tablet widths and corrected timeline rail/marker alignment across desktop and mobile layouts.
- Added absolute production canonical/hreflang URLs with local/preview origin fallback.
- Confirmed Inter and IBM Plex Mono font files are not currently available; the approved system font stacks remain in use.

## Continuous Operation & Improvement — Post-Launch Mode

After Phase 5 launch, the project enters a repeatable operating mode rather than ending. Each change moves through:

**Backlog → Prioritization → Planning → Development → Validation → Pull Request → Preview → Approval → Production deployment → Verification → Rollback if required.**

The target model uses feature branches, Pull Requests, GitHub CI, Cloudflare Pull Request previews, explicit approval, and automatic production deployment after an approved merge to `main`. These technical capabilities are proposed target configuration and are not currently active.

## Phase 4 — QA and Testing

**Status:** In progress.

### Acceptance requirements

- Complete automated rendered browser QA at 1440px, 1024px, 768px, 640px, 561px, 390px, and 320px.
- Verify navigation, mobile menu, language switching, anchor links, focus states, and horizontal overflow.
- Validate the completed 561–767px timeline alignment and localized brand-link `aria-label`, page titles, date descriptors, and Python Basic label at all requested viewports.
- Record build PASS, 34/34 Playwright tests PASS, and `git diff --check` PASS.
- Treat detailed visual inspection and additional responsive optimization as accepted post-launch backlog, not completed visual QA.

### Task 4A — Automated Browser QA (Playwright)

- **Implemented:** `@playwright/test` devDependency, `playwright.config.ts` (running `npm run build` + `astro preview` on `127.0.0.1:4321`), and `tests/portfolio.spec.ts` covering `/`, `/es/`, `/fr/`, SEO metadata, landmarks, heading hierarchy, nav anchors, language selector, mobile menu + Escape, and overflow at `1440`/`1024`/`768`/`640`/`561`/`390`/`320` px.
- **Verified:** `npm run build` passes and `npm test` executes successfully with all 34 tests passing.

### Phase 4 QA Remediation — Six Playwright Failures

- **Root cause:** Astro’s preview development toolbar injected four additional H1 elements and contributed the 320px horizontal overflow. The application document itself contained one H1.
- **Correction:** Disabled the Astro development toolbar in `astro.config.mjs`; compacted the localized mobile menu label at very narrow widths while retaining its accessible name.
- **Historical validation:** `npm run build` passed and `npm test` passed all 28 tests before the final test expansion.
- **Remaining:** Detailed visual inspection and additional responsive optimization are accepted owner deferrals for post-launch; they are not represented as completed visual QA.
