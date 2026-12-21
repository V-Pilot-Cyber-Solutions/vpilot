# V15.3.0 (built on V14.2)
## Narrative and boundaries
- Security Policy: removed the statement about not holding certification or empanelment.
- Endpoint boundary (NPDI · PUDICA · zPilot Cloud): `src/data/boundaries.js`, NPDI `#endpoint-boundary`, PUDICA note, Ask V Pilot FAQ.
- Solutions: hub `/solutions` plus `/solutions/secure-native-workspace`, `/solutions/simulated-cyberops` and `/solutions/governance-appsec` (`src/data/solutionStories.js`, `pages/SolutionStoryPage.jsx`, `components/SolutionParts.jsx`). The Solutions menu, footer, Products grid and redirects are updated.
- Mobile briefs (under 720 px) on Home and all four product pages (`data/mobileBriefs.js`, `components/MobileBrief.jsx`).
## Native architecture visuals (`components/visuals`, `data/visuals.js`, `styles/visuals.css`)
- Home `#responsibilities`: four independent operating responsibilities. Clicking a column scrolls to and spotlights the product card in `#portfolio`.
- PUDICA `#ivr-map` and `#target-workflow`. NPDI: VDI comparison in `#vdi` and `#npdi-workflow`. 5Pilot `#five-pillars`. ProdSecApps `#assurance-loop`. Solution pages use the same visuals as figures.
## Motion system (`styles/motion-system.css`, `styles/narrative.css`, `hooks/index.js`)
- Tokens and patterns: depth entrance, flowing connectors and a gold approval ring. Every cue has a static twin.
- Pause animations: an early keyboard button and a footer switch. The setting persists, and all hooks honour it.
- `will-change` applies only near the viewport. Exit fade is reduced, focused scenes stay at full opacity, aurora is still on touch screens and scene-rail targets are 24 px.
## SEO (`scripts/postbuild-seo.mjs`, `public/*`)
- 24 prerendered routes, including Home and the four product pages. Each has a unique title and description, canonical, Open Graph, JSON-LD (WebPage/TechArticle, Breadcrumb, Service, Organization) and a static body. The sitemap and server rewrites are updated.
## Accessibility fixes (axe WCAG 2.2 AA: 0 violations on 17 pages at 1400 and 390 px)
- Menu carets and home step dots now have 24 px targets. Contrast fixed on status chips, research CTAs and the Architecture Center blueprint headings (dark text on dark in V14.2).
