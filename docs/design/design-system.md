# SaltyLabWorks — Design System

**Status:** Proposed (Phase 2A — pending owner review and approval)
**Visual Direction:** **Executive Minimal** foundation with subtle **Modern Tech** details.

---

## 1. Design Principles

1. **Executive Clarity First:** Generous whitespace, clear typographic hierarchy, and restrained visual noise communicate seniority and architectural rigor.
2. **Subtle Modern Tech Precision:** Crisp `1px` hairline borders, monospace technical eyebrows/tags, and cool slate-and-cobalt tones signal modern cloud/AI engineering without dark-mode-first hype or heavy gradients.
3. **Content & Credibility Over Decoration:** Every visual element serves scannability—positioning, capabilities, career progression, and strictly separated enterprise vs. personal/homelab work.
4. **Responsive-First & Lightweight:** Mobile-first CSS Grid/Flexbox layouts, zero mandatory client-side JS for core reading, and fast static rendering.
5. **Accessible by Default:** WCAG 2.1 AA contrast, visible keyboard focus states, semantic landmarks, and `prefers-reduced-motion` support.

---

## 2. Colour Palette

Light-mode-first neutral canvas with alternating white surfaces and restrained cobalt blue accents.

| Token | HEX | Role & Usage | Contrast / Notes |
|---|---|---|---|
| `--bg-canvas` | `#F7F8FA` | Page background and alternating section bands | Cool-neutral light slate |
| `--bg-surface` | `#FFFFFF` | Primary cards, header bar, alternating section bands | High-contrast reading surface |
| `--bg-subtle` | `#F0F2F5` | Tech tags, secondary badges, subtle panel headers | Pairs with `--text-secondary` |
| `--text-primary` | `#0F172A` | Headings (`H1`–`H3`), key labels, primary emphasis | >15:1 on `#FFFFFF` / `#F7F8FA` |
| `--text-secondary` | `#334155` | Body paragraphs, descriptions, timeline bullets | >9:1 on `#FFFFFF` / `#F7F8FA` |
| `--text-muted` | `#475569` | Metadata, dates, eyebrows, captions | >6:1 on `#FFFFFF` / `#F7F8FA` |
| `--border-subtle` | `#E2E8F0` | Card borders, section hairlines, timeline rails | Subtle structural framing |
| `--border-strong` | `#CBD5E1` | Secondary button borders, input/control borders | Clear interactive boundaries |
| `--accent-primary` | `#1D4ED8` | Primary CTA fill, active indicator, focus ring | ~6.7:1 with `#FFFFFF` text |
| `--accent-hover` | `#1E40AF` | Primary CTA hover/active fill | ~8.5:1 with `#FFFFFF` text |
| `--accent-text` | `#1E40AF` | Inline links, active nav state, eyebrow accents | >7.5:1 on `#FFFFFF` / `#F7F8FA` |
| `--accent-tint` | `#EFF6FF` | Subtle badge background (e.g., `Enterprise Experience`) | Pairs with `--accent-text` |
| `--status-active` | `#15803D` | Current role / positive status dot | >5:1 on `#FFFFFF` |
| `--badge-personal-bg` | `#F0F9FF` | Background for `Personal / Homelab` project badge | Pairs with `#0369A1` text (>5.5:1) |

---

## 3. Typography & Hierarchy

### Font Stacks (Proposed)
- **Sans-serif (Display & Body):** System-first stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`) with optional self-hosted or subsetted **`Inter`** as a progressive enhancement (`NEEDS CONFIRMATION` in Phase 3).
- **Monospace (Technical Eyebrows, Dates, Tags):** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` (optional **`IBM Plex Mono`** or **`JetBrains Mono`**).

### Type Scale
- **H1 (Hero Positioning):** `clamp(2.125rem, 4.5vw, 3.375rem)` (`34px–54px`), line-height `1.08`, weight `700`, tracking `-0.025em`.
- **H2 (Section Heading):** `clamp(1.625rem, 3.2vw, 2.25rem)` (`26px–36px`), line-height `1.15`, weight `600`, tracking `-0.02em`.
- **H3 (Card / Role Title):** `1.125rem–1.25rem` (`18px–20px`), line-height `1.3`, weight `600`.
- **Body Base:** `1.0625rem` (`17px`), line-height `1.6`, weight `400`, max prose measure `68ch`.
- **Small / Metadata / Tags:** `0.8125rem–0.875rem` (`13px–14px`), line-height `1.45`.
- **Eyebrow Label (Monospace):** `0.75rem` (`12px`), uppercase, letter-spacing `0.08em`, weight `600`, colour `--accent-text` or `--text-muted`.

---

## 4. Spacing Scale & Layout Principles

Base unit: `4px` (`0.25rem`).

| Step | Value | Common Use |
|---|---|---|
| `--space-1` | `4px` | Tight icon/text gaps |
| `--space-2` | `8px` | Chip padding, inline element gaps |
| `--space-3` | `12px` | Compact list item spacing |
| `--space-4` | `16px` | Mobile container padding, small card gaps |
| `--space-6` | `24px` | Desktop container padding, card internal padding, grid gaps |
| `--space-8` | `32px` | Section header bottom margin, large card padding |
| `--space-12` | `48px` | Subsection separation |
| `--space-14` | `56px` | Mobile section vertical padding |
| `--space-20` | `80px` | Desktop section vertical padding |

- **Alternating Section Rhythm:** Sections alternate between `--bg-canvas` (`#F7F8FA`) and `--bg-surface` (`#FFFFFF`) separated by `1px solid --border-subtle`, creating clear visual breaks without heavy shadows.

---

## 5. Container Widths & Responsive Breakpoints

- **Max Content Width:** `1080px` centered (`margin-inline: auto`).
- **Side Padding:** `16px` (`--space-4`) on mobile; `24px` (`--space-6`) at `≥ 640px`.
- **Mobile-First Breakpoints:**
  - **Base (`< 640px`):** Single-column stacked layout; compact header with accessible menu toggle and visible language switcher.
  - **`sm` (`≥ 640px`):** 2-column capability/project grids where appropriate; increased side padding (`24px`).
  - **`md` (`≥ 768px`):** Full desktop navigation bar visible; 2-column career/sidebar split begins.
  - **`lg` (`≥ 960px`):** Full 2-column asymmetric Hero (`1.15fr : 0.85fr`), 3-column capability grids, and `80px` section vertical padding.

---

## 6. Borders, Radii, Shadows & Visual Treatments

- **Border Radius:**
  - Cards & structural panels: `12px`–`14px`
  - Buttons & language switcher: `8px` (or `9999px` pill for primary/secondary CTAs; `8px` preferred for restrained executive tech tone)
  - Tech chips & category badges: `6px`
- **Borders:** `1px solid --border-subtle` (`#E2E8F0`) as the primary card/panel edge.
- **Shadows (Restrained):**
  - Default cards: none or `0 1px 2px rgba(15, 23, 42, 0.04)`.
  - Elevated panels (Hero aside, sticky header): `0 4px 16px rgba(15, 23, 42, 0.06)`.
- **Subtle Modern Tech Accents:**
  - Monospace eyebrow prefixes (e.g., `01 // EXPERTISE`, `ENTERPRISE ARCHITECTURE`).
  - Clean `1px` vertical timeline rail with subtle circular node markers.
  - No neon glows, glassmorphic heavy blurs, or decorative particle/gradient backgrounds.

---

## 7. Accessibility & Contrast Requirements

- **WCAG 2.1 Level AA:** Minimum `4.5:1` contrast for all body/metadata text and `3:1` for large headings and UI borders.
- **Keyboard Navigation:**
  - Skip-to-content link (`#main-content`) visible on focus.
  - Clear `:focus-visible` outline: `2px solid #1D4ED8` with `2px` offset.
  - Accessible mobile navigation drawer/disclosure with `aria-expanded`, `aria-controls`, and `Escape` key support.
- **Motion:** Respect `@media (prefers-reduced-motion: reduce)` by disabling smooth scrolling and hover transitions.
- **Semantics & i18n:** Proper `<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>` landmarks; accurate `<html lang="en|es|fr">` and `hreflang` links per language edition.
