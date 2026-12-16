# Page structure

## Route inventory

Only the root route `/` was identified in the inspected document. Navigation is anchor-based within the same page. No separate public project, services, or career routes were found in the homepage navigation.

## Hierarchy

```text
body
├── header.bar (sticky)
│   └── .wrap
│       ├── brand link → #top
│       ├── nav[aria-label]
│       │   ├── #servicios
│       │   ├── #proyectos
│       │   ├── #stack
│       │   ├── #trayectoria
│       │   └── #contacto
│       └── language buttons: ES / EN / FR
├── main#top
│   ├── .hero
│   │   ├── positioning heading, supporting paragraph, contact CTA, facts list
│   │   └── aside: profile portrait/role/location + activity list
│   ├── section#servicios: section intro + service-card grid
│   ├── section#proyectos: section intro + project-card grid
│   ├── section#stack: section heading + grouped technology lists
│   ├── section#trayectoria
│   │   └── career timeline + education and language sidebar
│   └── section#contacto: closing CTA text + email/LinkedIn channels
└── footer: copyright and short closing line
```

## Content roles

- **Hero:** states the consultant’s automation/control focus, provides a primary contact path, and gives quick facts. A profile identity block and recent work/activity items establish credibility.
- **Services:** a three-up card collection on wide screens; each card has a short category/code, title, and explanatory paragraph.
- **Projects:** project cards combine sector/metadata, a title, short case summary, optional outbound detail link, and technology tags. External references in the data point to four public destinations.
- **Stack:** grouped lists of tools and platforms; compact heading and ruled divider per group.
- **Career:** reverse/chronological timeline entries with date, role, organization/location, and description; education and language proficiency are in a right sidebar.
- **Contact:** short invitation plus direct email and LinkedIn links.

The page source provides Spanish, English, and French content variants. The raw HTML leaves multiple text slots empty until JavaScript populates them. Verify all three rendered variants and the dynamic section content with a browser before treating this as a complete content inventory.

## Calls to action and navigation

- Primary hero action points to `#contacto`.
- Header anchors target the five principal content sections.
- Contact uses `mailto:hello@zeuscastillo.com` and a public LinkedIn profile link.
- Project cards contain outbound links in their data; no sign-in-gated destinations were observed in the inspected source.

Content has been summarized by role rather than copied verbatim.
