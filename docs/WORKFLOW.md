# WORKFLOW.md

Lightweight operational workflow for all AI coding agents working in this repository.

## 1. Start

- Read `AGENTS.md` (including the **PROJECT ALIGNMENT PROTOCOL**), `PROJECT_BRIEF.md`, `ROADMAP.md`, `DECISIONS.md`, and `PROJECT_STATE.md`.
- Inspect `git status`, current branch, and recent commits/diffs (`git log`, `git diff`).
- Confirm the exact task scope, phase alignment, and acceptance criteria before editing any file.

## 2. Execute

- Modify only files within the approved task scope.
- Preserve all existing work, including uncommitted changes left by the user or another agent.
- Avoid unnecessary refactoring, abstractions, or dependencies.
- Record newly discovered risks, blockers, or missing information in `PROJECT_STATE.md` (and `DECISIONS.md` if an architectural question arises).

## 3. Finish

- Run relevant checks, builds, and tests for the changed scope.
- Review `git status` and `git diff` to ensure no unintended changes, secrets, or confidential data are present.
- Update relevant documentation (`DECISIONS.md`, `ROADMAP.md`, etc.) if scope or phase status changed.
- Update `PROJECT_STATE.md`.
- Report changes made, validation results, outstanding issues, and recommended next actions.

## 4. Agent Handover

When switching between agents (Google Anti-gravity, OpenAI Codex, Anthropic Claude Code):

- Update `PROJECT_STATE.md` before finishing.
- Report any outstanding uncommitted changes.
- Identify the current Git branch and last known commit.
- Clearly identify the next concrete task.
- Ensure the incoming agent can resume solely from repository files and Git state without accessing previous agent conversations.

## 5. Operating Modes

### Mode A — Initial Build & Launch

The initial release follows the existing project phases: discovery and design, frontend implementation, **Phase 4 QA & Testing**, and **Phase 5 Cloudflare Deployment & Launch**. Phases 0–3 are complete, Phase 5 is complete, and Phase 4 remains open only for deferred visual inspection and responsive optimization. Production hosting is active; external workflow integrations such as CI must be verified before being described as configured.

### Mode B — Continuous Operation & Improvement

After the initial public launch, every change follows this repeatable lifecycle:

1. **Backlog:** Capture bugs, content updates, improvements, and technical maintenance.
2. **Prioritization:** Define value, urgency, scope, and acceptance criteria.
3. **Planning:** Select one change and create a focused implementation task.
4. **Development:** Implement in a dedicated Git feature branch.
5. **Validation:** Run the appropriate build, automated tests, responsive checks, and accessibility checks.
6. **Pull Request:** Review the change and CI results.
7. **Preview:** Inspect the Cloudflare preview deployment for the Pull Request.
8. **Approval:** Obtain explicit acceptance before merging.
9. **Production deployment:** Merge to `main`; deploy automatically through the configured production pipeline.
10. **Verification:** Check the live site and confirm the change.
11. **Rollback:** If a regression occurs, restore the previous known-good version and document the recovery.

Only one coding agent may modify the shared working tree at a time.

## 6. Responsibilities

- **ChatGPT:** Product Manager; planning, prioritization, decisions, and acceptance.
- **Codex:** Implementation and technical corrections.
- **Antigravity / Muse Code:** Independent review and QA when useful.
- **User:** Repository owner; final approval and production authorization.
- **GitHub:** Source control, Pull Requests, and CI (verify-only workflow `.github/workflows/ci.yml` merged on `main` via PR #1; remote execution pending verification).
- **Cloudflare:** Hosting and deployment.
- **Playwright:** Browser automation and regression testing.

## 7. Change Classification

Use the smallest workflow that provides appropriate confidence:

| Change type | Minimum workflow | Typical validation |
|---|---|---|
| Content or typo correction | Focused branch and PR | Build, affected locale/content check, link check |
| New project or experience update | Focused branch and PR | Content-source review, build, responsive/accessibility checks |
| UI, design, or navigation change | Focused branch and PR | Build, responsive review, accessibility and navigation checks |
| Dependency or security update | Focused branch and PR | Dependency audit, build, automated tests, regression review |
| Infrastructure or deployment change | Focused branch and PR | Configuration review, CI/build, preview deployment, rollback plan |
| Production incident or urgent fix | Smallest safe branch/PR path | Targeted regression test, production verification, incident/rollback note |

Not every typo requires a full accessibility audit, but every production-bound change must pass an appropriate minimum validation and the normal review/approval gates.
