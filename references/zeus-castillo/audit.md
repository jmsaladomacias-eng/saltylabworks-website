# Public website reconnaissance: zeuscastillo.com

Audit date: 2026-12-16  
Target: <https://zeuscastillo.com/>  
Scope: public-facing site only; no authentication or access-control bypass was attempted.

## Status and evidence

The public homepage returned HTTP 200 and a static HTML document served by GitHub.com. The page source, embedded stylesheet, public navigation anchors, language dictionary, and external project references were inspected. The browser automation host was unavailable, local Node/Playwright and Chromium executables were not present, and the web reader could not open this URL. As a result, this is a source-based reconnaissance pass rather than a rendered Playwright audit.

**Not completed:** Chromium navigation through rendered states; desktop 1440 px and mobile 390 px screenshots; visual confirmation of layout, interactions, and image/font loading. The `screenshots/` directory contains a status note, not image captures.

## Information architecture

- One public route was found: `/`. The page is organized as a single scrolling document with `#top`, `#servicios`, `#proyectos`, `#stack`, `#trayectoria`, and `#contacto` anchors.
- The sticky top bar links to five content sections and exposes Spanish, English, and French language controls.
- The hero pairs a professional positioning statement and primary contact CTA with a profile image and activity panel.
- The remaining flow is services → selected projects → technical stack → career and education/languages → contact channels → copyright footer.
- Contact links include an email `mailto:` and a LinkedIn profile. The project data references four outbound public destinations (ILL, maxon, and two sample-environment sites); these were identified in source, not visually followed.

## Visual system observed in CSS

- Light neutral canvas with alternating white section bands; muted dark text and a restrained brass/gold accent.
- System-first sans-serif stacks with Geist as a web-font fallback/source; monospace is reserved for technical labels.
- Main content max-width is 1080 px with 24 px side padding, reduced to 16 px at widths up to 520 px.
- Section vertical padding is 88 px, reduced to 56 px at widths up to 520 px. The hero uses generous top/bottom spacing and a two-column grid at wide widths.
- Services use a three-column grid, projects a two-column grid, stack groups auto-fit into columns, and career/contact pair main content with a side column. These collapse at the media queries listed in [design-tokens.md](design-tokens.md).
- Cards have 18 px corners and 28 px padding. The activity and contact panels use subtle shadows; project/service cards use alternating surface fills. Primary and secondary CTAs are pill-shaped.
- The sticky header uses a translucent background, blur, and a thin lower border. On narrower screens, the desktop section links are hidden while language controls remain visible.

## Technical observations

- Source uses semantic header/nav/main/section/aside/footer elements, inline CSS, and a classic inline JavaScript block. No client framework or CSS framework was identifiable in the public document.
- Language selection and repeated section content are driven by in-document JavaScript data/rendering. The content is not all present as initial text nodes in the raw HTML, so rendered DOM inspection is needed to validate populated sections and interaction behavior.
- Google Fonts is linked for Geist and Geist Mono. Platform system fonts appear first in the CSS stacks.
- A profile image is embedded as a data URL. Open Graph metadata references a separate social preview image.
- Site response headers identify GitHub.com as the serving platform. No source map, bundler signature, analytics tag, or third-party UI framework was observed in the inspected homepage source.

## Responsive behavior inferred from CSS

Media query thresholds present: 900, 820, 760, 560, and 520 px, plus reduced-motion preference handling. The code hides the primary nav at 820 px; turns the hero into one column at 900 px; changes services from three to two columns at 900 px and one at 560 px; changes projects to one column at 760 px; stacks the career layout at 900 px and each timeline item at 560 px; and stacks contact at 820 px. These are source-observed rules, not browser-verified breakpoints.

## Limitations and next pass

The implementation and visual findings should be confirmed in Chromium at the requested viewports. In particular, verify language switching, content rendering, focus states, sticky-header anchor offsets, overflow at 390 px, loaded font appearance, and full-page section heights. Do not treat this report as confirmation that every linked external destination or browser state was visited.

Supporting notes: [page-structure.md](page-structure.md), [design-tokens.md](design-tokens.md), and [technologies.md](technologies.md).
