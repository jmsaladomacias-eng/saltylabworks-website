# SaltyLabWorks — Component Specifications

**Status:** Proposed (Phase 2A — pending owner review and approval)

---

## 1. Header & Navigation

- **Structure:** Sticky top bar (`56px` height) with `1px solid --border-subtle` bottom border and translucent `--bg-surface` (`rgba(255, 255, 255, 0.92)` with subtle backdrop blur).
- **Left:** Brand wordmark **`SaltyLabWorks`** (links to localized home) with optional subtle geometric/monogram mark.
- **Center/Right (Desktop `≥ 768px`):** Primary section/page links (`Home`, `Expertise`, `Projects`, `Career`, `Contact`). Active link uses `--accent-text` and subtle bottom/underline indicator.
- **Right:** Persistent **Language Selector** (`EN | ES | FR`) always visible on both mobile and desktop.
- **Mobile (`< 768px`):** Accessible menu toggle button (`aria-expanded`) opening a clean vertical navigation panel—never hiding navigation completely on mobile.

---

## 2. Hero Section

- **Layout:** Asymmetric 2-column grid on desktop (`1.15fr : 0.85fr`, `48px` gap); single column on mobile/tablet (`< 960px`).
- **Left Column (Positioning):**
  - Monospace eyebrow: `PRINCIPAL ENTERPRISE TECHNOLOGY SOLUTIONS ARCHITECT`
  - `H1`: Clear, concise positioning statement emphasizing enterprise architecture, cloud/multicloud, systems integration, AI, and technical leadership.
  - Supporting paragraph (`1–2` sentences, max `60ch`): Summarizes `15+` years bridging complex enterprise systems, presales, and modern cloud/AI platforms.
  - CTA group: Primary CTA (`Contact` / `Get in touch`) + Secondary CTA (`View Experience & Projects`).
- **Right Column (At-a-Glance Credibility Panel):**
  - Clean `--bg-surface` card (`1px solid --border-subtle`, `14px` radius, `24px` padding).
  - Owner identity: **José Manuel Salado Macías** (optional portrait if approved), current role (`Principal Solution Engineer` at Oracle), and core domains (`Cloud | Multicloud | Infrastructure | AI | Sales Engineering`).
  - Quick verified facts: `15+ Years Enterprise & Telecom`, `4 Languages (ES / EN / FR / PT)`, `OCI & Multicloud Certified`.
  - No fabricated metrics, client logos, or commercial claims.

---

## 3. Buttons & Links

- **Primary Button:** `--accent-primary` (`#1D4ED8`) fill, `#FFFFFF` text, `8px` radius, `12px 20px` padding, `600` weight; hover shifts to `--accent-hover` (`#1E40AF`).
- **Secondary Button:** Transparent or `--bg-surface` fill, `1px solid --border-strong`, `--text-primary` text, `8px` radius, `12px 20px` padding; hover shifts background to `--bg-subtle`.
- **Inline / Card Links:** `--accent-text` (`#1E40AF`) with clear underline or subtle trailing arrow (`→`) on hover.

---

## 4. Section Headings

- Consistent 3-part header block per section:
  1. **Monospace Eyebrow:** Short index/category label (e.g., `01 // CAPABILITIES`).
  2. **Section `H2`:** Crisp, scannable title (`--text-primary`).
  3. **Optional Lead Copy:** `1` concise sentence (`--text-secondary`, max `65ch`).

---

## 5. Cards (Capabilities & Experience)

- **Base Anatomy:** `--bg-surface` (`#FFFFFF`) or `--bg-canvas` (contrasting with parent section band), `1px solid --border-subtle`, `12px`–`14px` radius, `24px` padding.
- **Capability Cards:**
  - `3`-column grid on desktop (`≥ 960px`), `2`-column on tablet (`≥ 640px`), `1`-column on mobile.
  - Contains: Monospace category code/tag, `H3` domain title, concise `2–3` line description, and compact list of core technologies (explicitly distinguishing primary strengths from basic/training items where relevant).

---

## 6. Project Presentation

- **Layout:** `2`-column grid on desktop (`≥ 768px`), `1`-column on mobile.
- **Mandatory Type Badge (Strict Separation):**
  - **`Enterprise Experience`** (`--accent-tint` background, `--accent-text` text) — generalized architectural patterns only; no customer names or proprietary data.
  - **`Personal / Homelab`** (`--badge-personal-bg` background, `#0369A1` text) — e.g., candidate `Immich on Kubernetes` project once confirmed.
- **Card Content:**
  - Type badge + domain/year metadata.
  - `H3` title.
  - Concise problem → architecture/execution summary (`2–3` sentences).
  - Compact technology tags (`--bg-subtle` chips).
  - Optional outbound link (e.g., GitHub repo or architecture note for personal projects, if applicable).

---

## 7. Career Timeline

- **Layout:** `2`-column desktop layout (`≥ 960px`): chronological/reverse-chronological timeline (`~65%` width) paired with a sticky/structured **Credentials & Languages Sidebar** (`~35%` width).
- **Timeline Entries:**
  - Vertical `1px` `--border-subtle` rail with subtle node markers (`--accent-primary` for current role, `--border-strong` for past roles).
  - Each entry displays: **Role Title**, **Approved Employer** (`Oracle`, `Orange`, `Nokia`, `Schneider Electric`, `INSERM`), **Location/Scope**, **Dates** (monospace `--text-muted`), and `2–3` concise outcome/responsibility bullets (no unpublished commercial metrics).
- **Credentials Sidebar:**
  - Grouped into **Education**, **Awarded Certifications**, **Training** (explicitly separated from certifications, e.g., `CompTIA Security+ Training (2024)`), and **Languages** (`ES` Native, `EN` Fluent, `FR` Fluent, `PT` Working).

---

## 8. Footer

- **Layout:** Clean `--bg-surface` footer with `1px solid --border-subtle` top border, `40px` vertical padding.
- **Content:**
  - Left: **SaltyLabWorks** · José Manuel Salado Macías (`Principal Enterprise Technology Solutions Architect`).
  - Right: Quick navigation links, public links (LinkedIn, approved contact), and language links (`EN` / `ES` / `FR`).
  - Bottom line: Copyright and understated portfolio attribution.

---

## 9. Language Selector

- **Placement:** Top-right of header (and mirrored in footer).
- **Behavior:** Static route-based links (`EN` → `/`, `ES` → `/es/`, `FR` → `/fr/`) with `aria-current="page"` on the active language and `hreflang` metadata in `<head>`.
- **Visual Style:** Compact segmented control (`8px` radius, `1px solid --border-subtle`, `--bg-subtle` track) with active pill in `--bg-surface` and `--accent-text` (`600` weight).
