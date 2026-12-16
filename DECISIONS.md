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
- **Hosting & Deployment Direction:** GitHub → Cloudflare → `saltylabworks.com`.
- **Development Governance:** Interchangeable multi-agent development (Google Anti-gravity, OpenAI Codex, Anthropic Claude Code) sharing one repository and one source of truth (`AGENTS.md` + project docs).
- **Approved Public Employers (Career Timeline):** INSERM, Orange, Schneider Electric, Nokia, and Oracle (consistent with public LinkedIn profile).
- **Commercial Metrics (`NOT FOR PUBLICATION`):** CV pipeline (`€5M+` annual complex opportunity pipeline) and lead-generation (`~30%` qualified leads increase) figures must not be published on the website or replaced with equivalent revenue/pipeline/conversion claims; retained in internal inventory only as `NOT FOR PUBLICATION — Owner decision`.
- **Positioning Emphasis:** Highlight enterprise technology architecture, cloud/infrastructure/multicloud, systems integration and modernization, AI and data platforms, technical leadership and solution engineering, strategic technical customer engagement, business-to-technology translation, and adaptability across enterprise environments and domains.
- **Dual Long-Term Positioning (Implicit Future Advisory):** Strengthen employability for senior/principal enterprise roles while establishing an independent identity (`SaltyLabWorks`) capable of supporting future advisory or freelance work—without announcing an active consulting business, inventing clients/services/testimonials/teams, or running active commercial marketing.

## 2. Proposals (Pending Explicit User Approval)

- **Static Site Generator:** Astro is the preferred candidate, subject to brief technical validation and explicit user approval before installation or coding.
- **Initial Site Sections:** Home, Expertise / Capabilities, Projects, About / Career, and Contact (to be finalized during Phase 1/2 discovery and information architecture).
- **Commercial Services Section:** Omitted or deferred from the initial release so the site accurately reflects a portfolio rather than an active consulting firm.

## 3. Unresolved Questions

- Final static site technology selection (validation and approval of Astro vs. alternatives).
- Node.js / npm installation approach and target LTS version when entering Phase 3.
- Contact mechanism for the static Contact page (e.g., direct email/social links vs. lightweight static-compatible form).
- Content inventory, career narrative wording, and verified selection of production vs. personal/homelab projects (Phase 1).
- Availability of the four existing `zeuscastillo.com` audit reports to import into `references/zeus-castillo/`.
- Remote GitHub repository creation and Cloudflare deployment configuration details (Cloudflare Pages / Workers Static Assets, DNS cutover timing).
