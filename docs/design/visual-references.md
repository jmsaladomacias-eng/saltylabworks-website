# SaltyLabWorks — Visual References & Benchmarking

**Status:** Proposed (Phase 2A — pending owner review and approval)

---

## 1. Intended Visual Direction

SaltyLabWorks adopts **Executive Minimal + subtle Modern Tech**:
- **Executive Minimal:** Light neutral surfaces, generous vertical breathing room, disciplined `1080px` layout measure, sharp typographic hierarchy, and zero visual clutter.
- **Subtle Modern Tech:** Cool slate neutrals (`#F7F8FA`, `#0F172A`), restrained cobalt blue accents (`#1D4ED8` / `#1E40AF`), `1px` hairline borders, and monospace technical eyebrows/metadata.
- **What this avoids:** Generic corporate stock templates, dark-mode-first neon "AI startup" landing pages, heavy gradients, parallax/scroll-jacking animations, or decorative bloat.

---

## 2. Patterns Adapted from Zeus Castillo Reference (`references/zeus-castillo/`)

From the source-based audit of `zeuscastillo.com`:
- **Adapted (Layout & Structure):**
  - `1080px` max-width container with generous section padding and alternating neutral/white bands.
  - Sticky translucent top bar with section anchors and persistent `EN / ES / FR` language controls.
  - Two-column Hero pairing a clear positioning statement and primary CTA with a structured credibility `aside`.
  - Career timeline paired with a dedicated Education & Languages sidebar.
  - Restrained card geometry (`1px` borders, subtle shadows, clean tech tags).

---

## 3. Intentional Divergences (What Not to Copy)

- **Colour & Brand Identity:** Replace `zeuscastillo.com`'s warm `#F5F5F7` + brass/gold (`#D4AF37`) palette with SaltyLabWorks' cool slate (`#F7F8FA`) + cobalt blue (`#1D4ED8` / `#1E40AF`) system. Never copy copywriting, images, or personal branding.
- **Static Multilingual Routes vs. Client-Side JS:** Unlike the reference's inline JS dictionary injection (which leaves raw HTML slots empty), SaltyLabWorks will render **static localized HTML per language** (`/`, `/es/`, `/fr/`) for SEO, accessibility, and zero-JS baseline rendering.
- **Portfolio Framing vs. Consulting Services:** Replace commercial "Services" framing with **Expertise / Capabilities** so SaltyLabWorks accurately reflects a senior portfolio with implicit future advisory positioning, without implying an active consulting firm.
- **Project Categorization:** Explicitly separate **Enterprise Experience** from **Personal / Homelab** projects via clear visual badges.
- **Mobile Navigation:** Provide an accessible mobile menu toggle rather than hiding section navigation below `820px`.

---

## 4. Conceptual Inspiration Archetypes

- **Technical Executive Profiles & Architecture Portfolios:** Clean editorial typography, clear problem-to-architecture summaries, and structured credential blocks (similar in restraint to modern developer-tool documentation and principal-engineer portfolios).
- **Modern Cloud / Infrastructure Documentation Aesthetic:** High-contrast slate typography, crisp `1px` structural borders, and monospace labels that feel natural to enterprise cloud, multicloud, and AI architecture audiences.
