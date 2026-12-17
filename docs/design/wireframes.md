# SaltyLabWorks — UX Wireframes (Desktop & Mobile)

**Status:** Proposed (Phase 2C — pending owner review and approval)
**Target Viewports:** Desktop `1440px` (`1080px` max content width) · Mobile `390px` (`16px` side padding)

---

## 1. Header & Navigation

### Desktop (`≥ 768px`)
```text
+----------------------------------------------------------------------------------+
| [SaltyLabWorks]          Home   Expertise   Projects   Career   Contact  [EN|ES|FR] |
+----------------------------------------------------------------------------------+
```
- Sticky `56px` bar (`#FFFFFF` 92% opacity + `1px` bottom border).
- `Home` (`#top`), `Expertise` (`#expertise`), `Projects` (`#projects`), `Career` (`#career`), `Contact` (`#contact`).
- Language switcher links directly to static routes (`/`, `/es/`, `/fr/`).

### Mobile (`390px`)
```text
+------------------------------------------+
| [SaltyLabWorks]        [EN|ES|FR] [Menu] |
+------------------------------------------+
| (Expanded disclosure when Menu tapped)   |
|  Home                                    |
|  Expertise                               |
|  Projects                                |
|  Career                                  |
|  Contact                                 |
+------------------------------------------+
```
- `EN | ES | FR` remains directly accessible without opening the menu.
- `[Menu]` button (`aria-expanded`, `aria-controls`) toggles a vertical nav list; closes on link click or `Escape`.

---

## 2. Hero / Home (`#top`) — 10-Second Positioning

### Desktop (`1.15fr : 0.85fr`, `48px` gap)
```text
+--------------------------------------+  +----------------------------------+
| PRINCIPAL ENTERPRISE TECHNOLOGY      |  | AT A GLANCE                      |
| SOLUTIONS ARCHITECT                  |  |                                  |
|                                      |  | José Manuel Salado Macías        |
| Enterprise Cloud, Multicloud & AI    |  | Principal Solution Engineer      |
| Architecture — From Strategy to      |  | Oracle · 15+ Years Experience    |
| Production Execution.                |  |                                  |
|                                      |  | [•] Active: Cloud, Multicloud, AI|
| 15+ years bridging mission-critical  |  | [•] 4 Languages: ES / EN / FR /PT|
| infrastructure, presales & modern    |  | [•] OCI & Multicloud Certified   |
| cloud platforms.                     |  |                                  |
|                                      |  | (Optional portrait if approved)  |
| [ Get in touch ] [ View Experience ] |  +----------------------------------+
+--------------------------------------+
```

### Mobile (`390px` — stacked)
- Eyebrow → `H1` → 2-line summary → Primary CTA (`Get in touch` full-width/flex) + Secondary CTA (`View Experience`) → Compact `At a Glance` card below.

---

## 3. Expertise / Capabilities (`#expertise`)

### Desktop (`3 × 2` Grid) · Tablet (`2 × 3`) · Mobile (`1 × 6`)
```text
01 // CAPABILITIES
Expertise & Technical Capabilities
Core architecture, infrastructure, AI, and leadership domains.

+------------------------+ +------------------------+ +------------------------+
| 01 // ARCHITECTURE     | | 02 // CLOUD & INFRA    | | 03 // SECURITY         |
| Enterprise & Solution  | | Cloud, Multicloud &    | | Security, Privacy &    |
| Architecture           | | Infrastructure         | | Compliance             |
| End-to-end design,     | | OCI, AWS, Azure, GCP,  | | IAM, encryption, GDPR, |
| roadmaps, HLD/LLD.     | | K8s, Docker, Terraform.| | NIS2, ISO 27001.       |
+------------------------+ +------------------------+ +------------------------+
+------------------------+ +------------------------+ +------------------------+
| 04 // DATA & AI        | | 05 // NETWORKING       | | 06 // LEADERSHIP       |
| Data, AI &             | | Networking &           | | Technical Leadership   |
| Observability          | | Mission-Critical Sys.  | | & Presales             |
| GenAI, LLMs, ETL, SQL, | | IMS/VoLTE, Cisco IP,   | | C-level workshops, TAM,|
| Grafana, Prometheus.   | | Backhaul, IP Core.     | | RFI/RFP, Bash/Python*. |
+------------------------+ +------------------------+ +------------------------+
```
- *Note:* `Python` flagged as `Basic` and `CompTIA Security+` as `Training (2024)` where referenced, avoiding flat/equal-weight skill dumps.

---

## 4. Selected Projects (`#projects`)

### Desktop (`2`-column Grid) · Mobile (`1`-column)
```text
02 // SELECTED WORK
Experience & Technical Projects
Enterprise architecture patterns and hands-on personal engineering.

+-----------------------------------+ +-----------------------------------+
| [Enterprise Experience]           | | [Enterprise Experience]           |
| Multicloud & Hybrid Modernization | | Generative AI & AI Services       |
| Generalized OCI + hyperscaler     | | Integration patterns, feasibility |
| interoperability, IAM & GDPR/NIS2.| | & business-value alignment.       |
| [OCI] [Multicloud] [IAM] [GDPR]   | | [GenAI] [LLMs] [AI Services]      |
+-----------------------------------+ +-----------------------------------+
+-----------------------------------+ +-----------------------------------+
| [Enterprise Experience]           | | [Personal / Homelab]              |
| Telecom Observability & ETL       | | Immich on Kubernetes (Pending)    |
| IMS/VoLTE monitoring & multi-OSS  | | Self-hosted photo platform on K8s |
| SQL/MySQL reporting automation.   | | [NEEDS CONFIRMATION: scope/link]  |
| [Grafana] [Prometheus] [MySQL]    | | [Kubernetes] [Self-Hosted]        |
+-----------------------------------+ +-----------------------------------+
```
- Strict badge separation: `Enterprise Experience` (`#EFF6FF` / `#1E40AF`) vs. `Personal / Homelab` (`#F0F9FF` / `#0369A1`).
- Zero customer names or unpublished CV metrics.

---

## 5. About / Career (`#career`)

### Desktop (`65%` Timeline : `35%` Credentials Sidebar) · Mobile (Stacked: Timeline → Sidebar)
```text
03 // CAREER & CREDENTIALS
Experience & Background

+------------------------------------------+ +-----------------------------+
| ● Jun 2025 – Present · Oracle            | | EDUCATION                   |
|   Principal Solution Engineer            | | • MSc Telecom Eng. (2008)   |
|   • Multicloud, hybrid, AI, compliance   | | • Exec. IT & Bus. (2019)    |
|                                          | |                             |
| ○ Dec 2019 – Jun 2025 · Oracle           | | AWARDED CERTIFICATIONS      |
|   Senior Solution Engineer               | | • OCI Architect Pro (2026)  |
|   • Presales, TAM, security/IAM demos    | | • OCI Migration Pro (2026)  |
|                                          | | • Oracle Multicloud (2024)  |
| ○ Apr 2017 – Dec 2019 · Orange Spain     | | • Telco Vendor Certs        |
|   Technical Project Manager              | |                             |
|                                          | | TRAINING (Not Certification)|
| ... (6 earlier roles: Orange Spain,      | | • CompTIA Security+ (2024)  |
|      Nokia Portugal, Schneider Electric, | |                             |
|      Orange France, INSERM Lab France)   | | LANGUAGES                   |
|                                          | | ES Native · EN/FR Fluent ·  |
|   [Show earlier roles / compact toggle]  | | PT Working                  |
+------------------------------------------+ +-----------------------------+
```
- Earlier roles (`2008–2017`) remain accessible in the DOM (not hidden from crawlers), with clean visual density so the page stays scannable.

---

## 6. Contact (`#contact`)

### Desktop (`1.2fr : 0.8fr`) · Mobile (Stacked)
```text
04 // CONTACT
+--------------------------------------------------+
| Let's Connect                                    |
| Open to senior/principal architecture roles,     |  [ LinkedIn Profile → ]
| technical leadership & advisory conversations.   |  [ Email / Form (TBD) → ]
+--------------------------------------------------+
```
- No active consulting sales pitch, no phone number.

---

## 7. Footer

### Desktop (2-column row) · Mobile (Centered/stacked)
```text
+--------------------------------------------------------------------------+
| SaltyLabWorks · José Manuel Salado Macías         Home · Career · LinkedIn |
| © 2026 SaltyLabWorks                              [ EN ] [ ES ] [ FR ]   |
+--------------------------------------------------------------------------+
```

---

## 8. Responsive & Accessibility Verification Rules
- Zero horizontal overflow at `390px` (all grids collapse to `1fr`, long tags wrap cleanly with `flex-wrap: wrap`).
- Skip-to-content link, sequential `H1` → `H2` → `H3` hierarchy, `:focus-visible` `2px` cobalt outline, and `prefers-reduced-motion` support.
