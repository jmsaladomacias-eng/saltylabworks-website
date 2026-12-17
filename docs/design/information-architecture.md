# SaltyLabWorks — Information Architecture

**Status:** Proposed (Phase 2B — pending owner review and approval)

---

## 1. Recommended Site Structure: Hybrid (Single-Page Core + Optional Deep-Dives)

**Recommendation:** Use a **single-page core flow per language** (`/`, `/es/`, `/fr/`) for the five primary sections, with **optional dedicated detail pages** (`/projects/<slug>`, `/es/projects/<slug>`, `/fr/projects/<slug>`) reserved only for future rich project write-ups when content warrants them.

### Why Hybrid Over Pure Multi-Page or Pure Single-Page
- **Against Pure Multi-Page (15+ pages across 3 languages):** Initial content for Contact, Expertise, and Projects is concise; splitting into 5 separate pages per language creates thin pages, forces recruiters to click repeatedly to piece together the profile, and triples navigation/maintenance overhead.
- **Against Strict Single-Page Only:** If personal/homelab write-ups (e.g., `Immich on Kubernetes`) or generalized architecture notes grow in depth, a dedicated detail route prevents bloating the main scroll while keeping the primary journey fast.
- **Result:** Recruiters and hiring managers get the complete narrative in one scannable scroll, while SEO and future project depth remain cleanly extensible.

---

## 2. Multilingual Route Strategy (Approved)

- **English (Primary):** `/` (anchors: `#top`, `#expertise`, `#projects`, `#career`, `#contact`)
- **Spanish (Secondary):** `/es/` (mirrors anchors in localized URL or consistent `#expertise`, `#projects`, `#career`, `#contact`)
- **French (Secondary):** `/fr/` (mirrors anchors)
- **Implementation Principle:** Each route renders **complete static HTML** in its target language (`<html lang="en|es|fr">`) with reciprocal `<link rel="alternate" hreflang="...">` tags and `x-default` pointing to `/`. No client-side JS text injection.

---

## 3. Navigation Hierarchy

- **Top-Level Header Navigation (5 items + Language Switcher):**
  1. `Home` (`#top`)
  2. `Expertise` (`#expertise`)
  3. `Projects` (`#projects`)
  4. `Career` (`#career`)
  5. `Contact` (`#contact`)
  - Plus persistent **Language Switcher** (`EN | ES | FR`) linking directly to `/`, `/es/`, `/fr/`.
- **Mobile Navigation (`< 768px`):** Accessible menu toggle (`aria-expanded`) revealing the 5 section links; `EN | ES | FR` remains directly accessible in the header bar.

---

## 4. Section Responsibilities

1. **Home / Hero (`#top`):**
   - Communicates positioning immediately: **Principal Enterprise Technology Solutions Architect** — *Sales Engineering | Cloud | Infrastructure | Multicloud | AI*.
   - Pairs positioning summary and primary/secondary CTAs with an "At a Glance" credibility panel (`15+` years, current role at Oracle, 4 languages, OCI/Multicloud certifications).
2. **Expertise / Capabilities (`#expertise`):**
   - Groups verified strengths into scannable capability cards (Enterprise & Solution Architecture, Cloud & Multicloud Infrastructure, Networking & Systems, Security & Compliance, Data/AI & Observability, Sales Engineering & Technical Leadership).
   - Emphasizes architecture, integration, business-to-tech translation, and adaptability without commercial service-package claims.
3. **Projects (`#projects`):**
   - Presents curated highlights with **strict visual badge separation**:
     - `Enterprise Experience` — generalized, anonymized architectural patterns (no customer names or unpublished metrics).
     - `Personal / Homelab` — hands-on personal engineering (e.g., candidate `Immich on Kubernetes`).
4. **About / Career (`#career`):**
   - Reverse-chronological career timeline (`2008–Present`) across approved employers (`Oracle`, `Orange`, `Nokia`, `Schneider Electric`, `INSERM`) paired with a structured **Education, Certifications, Training & Languages** sidebar.
   - Strictly distinguishes **Awarded Certifications** from **Training** (`CompTIA Security+ Training (2024)`).
5. **Contact (`#contact`):**
   - Concise, low-friction invitation for senior/principal roles, technical leadership conversations, or future advisory inquiries—without active consulting marketing.
   - Exposes LinkedIn and approved contact mechanism (`NEEDS CONFIRMATION`).

---

## 5. User Journeys & Calls to Action

- **Primary Journey 1 — Recruiter / Hiring Manager:**
  - Lands on `/` (or `/es/`, `/fr/`) → Reads Hero positioning & At-a-Glance facts (5 sec) → Scans `#expertise` & `#career` timeline/certifications (30–60 sec) → Clicks **Contact** or **LinkedIn** CTA.
- **Primary Journey 2 — Technology Vendor / Partner / Future Advisory:**
  - Scans Hero & `#expertise` (multicloud, AI, presales/TAM, compliance) → Reviews `#projects` (`Enterprise Experience` + `Personal / Homelab`) → Uses `#contact` to initiate conversation.
- **Calls to Action:**
  - **Primary CTA (Hero & Contact):** `Get in touch` / `Contact` (`→ #contact`, LinkedIn, or approved email).
  - **Secondary CTA (Hero):** `Explore Experience & Projects` (`→ #projects` or `#expertise`).

---

## 6. SEO Implications

- **Localized Static HTML:** Full text rendered at build time on `/`, `/es/`, and `/fr/` ensures complete crawlability and zero empty-DOM issues.
- **Hreflang & Canonical:** Each language page declares self-referencing `canonical` and bidirectional `hreflang="en"`, `hreflang="es"`, `hreflang="fr"`, `hreflang="x-default"`.
- **Structured Data:** `Person` + `WebSite` JSON-LD (using only verified public facts: name, positioning, approved employers, education, languages, LinkedIn).
- **Heading Discipline:** Single `H1` in Hero, sequential `H2` per section, `H3` per card/role.
