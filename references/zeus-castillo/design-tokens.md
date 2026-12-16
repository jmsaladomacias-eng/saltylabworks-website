# Design tokens and layout notes

Values below are transcribed from the public CSS for analysis. They describe the existing presentation and are not intended as a copied implementation.

## Color palette

| Role | Value | Use |
|---|---|---|
| Page canvas | `#F5F5F7` | Body and alternating card surfaces |
| Surface | `#FFFFFF` | Alternating sections, cards, controls |
| Soft surface | `#FAFAFA` | Additional neutral token |
| Main ink | `#1D1D1F` | Headings and primary text |
| Secondary ink | `#424245` | Supporting copy |
| Muted text | `#6E6E73` | Metadata and labels |
| Border | `#D2D2D7` | Dividers |
| Hairline | `#E8E8ED` | Fine separators and control surfaces |
| Brass accent | `#D4AF37` | Primary button and highlights |
| Brass hover/strong | `#B8962A` | Accent emphasis and hover |
| Brass text | `#8C6F14` | Accent text for readable contrast |
| Positive status | `#248A3D` | Active/available status |

## Typography

- Display: platform system sans (`-apple-system`, BlinkMacSystemFont, SF Pro Display), then Geist, Helvetica Neue, Arial.
- Body: platform system sans (SF Pro Text), then Geist, Helvetica Neue, Arial.
- Monospace: SF Mono, Geist Mono, ui-monospace, Menlo.
- Body baseline: 17 px, 1.5 line-height, slightly tight tracking.
- Hero heading: `clamp(42px, 5.4vw, 64px)`, 1.05 line-height, weight 600.
- Section heading: `clamp(34px, 4.4vw, 48px)`, 1.08 line-height, weight 600.
- Card headings range from 19–26 px; metadata and eyebrow labels are typically 12–14 px.
- Geist and Geist Mono are requested from Google Fonts; system fonts lead the stacks, so the actual rendered face may differ by device.

## Spacing and shape

- Content container: 1080 px max-width, centered; 24 px horizontal padding, 16 px at ≤520 px.
- Header: 52 px tall; item gap 24 px; nav gap 26 px.
- Wide hero: 72 px top / 80 px bottom, two columns sized 1.1:0.9 with 56 px gap.
- Sections: 88 px vertical padding, reduced to 56 px at ≤520 px.
- Card base: 28 px padding, 18 px radius. Profile portrait: 104 px round image with layered accent ring and shadow.
- Buttons/chips: pill radius (`980px`), CTA padding 13×24 px. Language selector uses an 8 px outer radius.
- Main panel shadows are restrained (roughly `0 2px 12px rgba(0,0,0,.06)`).

## Layout primitives and breakpoints

| Threshold | Source-observed behavior |
|---|---|
| ≤900 px | Hero becomes one column; services become two columns; career becomes one column; gaps and hero padding shrink |
| ≤820 px | Desktop nav is hidden; section-heading margin shrinks; contact layout becomes one column |
| ≤760 px | Project grid becomes one column |
| ≤560 px | Services become one column; career entries stack date and details |
| ≤520 px | Container padding becomes 16 px; section padding becomes 56 px |
| Reduced motion | Smooth scrolling is disabled when the OS preference requests it |

CSS Grid is used for hero, service/project collections, stack groups, career timeline/sidebar, and contact. Flexbox is used for navigation, buttons, chips, rows, card internals, and metadata wrapping.

These are CSS findings only; rendered behavior at 1440 px and 390 px remains to be verified in Chromium.
