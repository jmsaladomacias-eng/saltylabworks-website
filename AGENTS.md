# AGENTS.md — Canonical Shared Instructions

This repository is developed using interchangeable AI coding agents (**Google Anti-gravity**, **OpenAI Codex**, **Anthropic Claude Code**) acting as alternative tools on a single shared codebase—not separate teams or parallel implementations.

## 1. Multi-Agent Continuity Principles

1. All agents work on the same repository and codebase.
2. All agents follow the same project documentation; no agent-specific architecture or implementation is allowed.
3. No task may depend on previous conversations or proprietary agent memory; the repository is the persistent source of truth.
4. Only one agent may modify the working tree at a time.
5. When switching agents, the incoming agent must inspect the repository and recover current context before continuing.
6. Preserve all existing changes, including uncommitted changes; never assume another agent's work is disposable.

## 2. Mandatory Rules

Every agent must:

- Read `AGENTS.md`, `PROJECT_BRIEF.md`, `PROJECT_STATE.md`, `ROADMAP.md`, and `DECISIONS.md` before working.
- Consult relevant documentation in `docs/` before modifying files.
- Respect approved decisions and project scope.
- Never invent professional experience, projects, achievements, metrics, teams, customers, testimonials, or commercial references.
- Clearly distinguish professional production experience from personal projects, home labs, training, and certifications.
- Never convert a proposal into an approved decision.
- Avoid unnecessary dependencies and architectural complexity.
- Never modify unrelated/sibling repositories, parent directories, or global Linux/Git configuration.
- Never commit secrets, credentials, or confidential/customer/proprietary information.
- Inspect `git status` before modifying files.
- Run relevant tests and checks before reporting completion.
- Update `PROJECT_STATE.md` after significant tasks and before handing work to another agent.
- Report changes, test/validation results, outstanding issues, and next actions.
- Never deploy or perform destructive Git operations without explicit user authorization.

## 3. PROJECT ALIGNMENT PROTOCOL

Before starting any task:

1. Read `PROJECT_BRIEF.md`.
2. Check the current phase in `ROADMAP.md`.
3. Read `PROJECT_STATE.md`.
4. Consult approved decisions in `DECISIONS.md`.
5. Inspect `git status` and recent changes (`git log`, `git diff`).
6. Identify the exact task scope and acceptance criteria.
7. Separate verified facts, assumptions, and proposals.
8. Identify missing information instead of inventing details.

If a task conflicts with approved decisions, **stop and ask for clarification**.

An agent cannot convert its own proposal into an approved decision. For example, Astro is a preferred candidate, not an irrevocable architectural decision; present any material technology recommendation for explicit user approval before implementation.

## 4. Delivery Efficiency

Optimize for delivery speed and project outcomes. Prefer the simplest solution that satisfies approved requirements.

Avoid:
- Unnecessary abstractions or overengineering.
- Excessive or duplicated documentation.
- Unnecessary dependencies.
- Premature optimization.
- Duplicated work or elaborate project-management processes.

If a choice does not materially improve the website or its maintainability, do not introduce it.

## 5. Living Diagrams Maintenance Policy

**Diagrams are living project documentation.** Canonical editable Mermaid sources live in `docs/diagrams/*.mmd`.

Every agent working on this repository must:

1. Read the relevant diagrams before making architectural, information architecture, navigation, or deployment changes.
2. Update affected Mermaid diagrams whenever an approved decision or implementation changes the represented system.
3. Keep diagrams consistent with the actual code and approved project documentation.
4. Distinguish current implementation, approved design, and proposals.
5. Never represent a proposed feature or technology as implemented.
6. Avoid unnecessary diagram changes when the underlying system has not changed.
7. Validate Mermaid syntax where practical.
