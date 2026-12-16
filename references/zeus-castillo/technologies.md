# Publicly observable technologies

| Area | Observation | Confidence / caveat |
|---|---|---|
| Hosting | Response headers identify `GitHub.com`; response was HTTP 200 | Strong platform signal, but CDN/proxy layers may be present |
| Markup | Static HTML document with semantic landmarks and viewport metadata | Directly observed in the public response |
| Styling | Inline stylesheet; custom properties; CSS Grid and Flexbox; media queries | Directly observed in source; no CSS framework signature seen |
| JavaScript | One inline classic script with translation dictionaries and DOM population logic | Directly observed; no framework signature identified |
| Fonts | Google Fonts stylesheet requests Geist and Geist Mono; stacks prioritize system faces | Directly observed; actual selected font was not browser-verified |
| Images | Profile portrait embedded as a JPEG data URL; Open Graph image URL in metadata | Directly observed in source |
| Metadata | Canonical URL, description, theme color, Open Graph and Twitter card fields | Directly observed in `<head>` |
| External profile/work links | Email, LinkedIn, ILL instrument page, maxon product page, and sample-environment URLs | Link targets observed in markup/data; destinations were not opened |

No React, Vue, Angular, Svelte, Bootstrap, Tailwind, or other client/CSS framework could be identified in the inspected public document. This is an observation about the delivered homepage, not proof that no build tooling is used upstream.

## Audit tooling limitation

The requested Playwright + Chromium run could not start: the managed browser host reported unavailable; the workspace had no local Node/Playwright or Chromium executable; and the managed Node runtime did not expose a usable Playwright package entry point. The website itself was accessible over public HTTP. No browser screenshots or rendered-DOM measurements are included.
