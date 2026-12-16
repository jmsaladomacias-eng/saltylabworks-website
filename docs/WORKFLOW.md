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
