# vpilot-site v13 · premium surfaces, 5D Security Operations, four-product SaaS sign-in

V13 is built on V12. See CHANGES_V13.md for what changed; everything below from V12 still applies.

## V12 base · four-product portfolio + narrative motion system

**We Pilot Your Security Operations.** Delegate the work. Keep control of the decisions.

v12 rebuilds vpilot.org around the four independently purchasable products, keeping the
existing modular layout, components and long-form narratives:

| Product | Route | Role |
|---|---|---|
| 5Pilot Governance | `/5pilot-governance` | Five pillars (GOV-01…GOV-08) + CISO as a Service (GOV-06, cross-pillar) |
| PUDICA Autonomy | `/pudica-autonomy` | Compliance · SIEM · Respond · Remediate · Recover |
| NativePilot | `/nativepilot` | Endpoint & Intune · Identity & Zero-Trust Workspace · IT Support & ITSM |
| ProdSecApps | `/prodsecapps` | Architecture · DevSecOps & CI/CD · Remediation & release · Runtime & testing |

Single sources of truth: `src/data/portfolio.js` (products), `src/data/services.js` (20 services),
`src/data/productPages.js` (product page content), `src/lib/config.js` (redirects).

## Narrative motion system (new)

- `src/components/NarrativeStage.jsx`: one fixed, continuous background on every page (photo,
  tone-shifting aurora, scroll-travelling perspective grid, orbit rings, star field, beam, vignette).
- `src/hooks/useNarrative.js`: every top-level `<section>` in `<main>` becomes a scene with `--in`/`--out`
  scroll variables. Content rises from depth and recedes in 3D while the background stays in place.
  The active scene's tone (gold, green, blue, violet, cyan, teal) recolours the stage.
- `SceneRail`: a keyboard-accessible scene index with counter and progress bar (desktop).
- `src/styles/narrative.css`: light sections become floating sheets; dark sections sit on the stage.
  Natural section heights are never clamped. Reduced motion: static stage, no transforms. Print: plain.
- To force a tone on a section, add `data-tone="gold|green|blue|violet|cyan|teal"`.

## Redirects

Retired URLs (NativeTrust, GRC as a Service, the old MSO service slugs) move to their new pages in-app
(`REDIRECTS` in `src/lib/config.js`) and as real 301s in `public/_redirects` and `public/.htaccess`.
`public/sitemap.xml` lists the 47 canonical URLs.

## Before publishing

- Confirm each capability's status (Available / Pilot / In development / Planned) in `src/data/compare.js`.
- Legal review: trademark list in `src/data/legal.jsx` (5Pilot, NativePilot now included).
- Logos: `public/assets/5pilot-*.png`, `nativepilot-*.png`, `pudica-pentagon.png` were cut from the supplied
  artwork; replace with vector masters when approved.

---

## v11 notes (still applicable)

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # dist/ (also writes dist/404.html so deep links load on GitHub Pages)

## Where to edit

| To change | Edit |
|---|---|
| Product names, roles, boundaries, logos, entry offers | `src/data/portfolio.js` |
| Any service page (20 services) | `src/data/services.js` (content), `src/pages/ServiceDetail.jsx` (layout) |
| 5Pilot, NativePilot, ProdSecApps pages | `src/pages/ProductPages.jsx`, `src/data/productPages.js` |
| PUDICA Autonomy page | `src/pages/PudicaPage.jsx`, `src/data/platform.js` |
| Home | `src/pages/HomePage.jsx`, `src/data/home.js`, `src/styles/home.css` |
| Products overview, Services, Managed services | `ProductsPage.jsx`, `ServicesPage.jsx`, `MsoPage.jsx` |
| Compare operating models, capability status, quote lines | `src/pages/ComparePage.jsx`, `src/data/compare.js` |
| Header menus, footer, Ask V Pilot answers | `src/data/navigation.js` |
| Redirects, contact details, header button | `src/lib/config.js` |
| Narrative stage and 3D scenes | `NarrativeStage.jsx`, `hooks/useNarrative.js`, `styles/narrative.css` |
| Portfolio cards, pillars, logo plates | `src/components/Portfolio.jsx`, `src/styles/portfolio.css` |
| Colours, fonts, buttons | `src/styles/base.css` (`:root` tokens) |

## Routing
`src/App.jsx` holds the route table (`resolve`), page titles, meta descriptions and canonical tags. Moved URLs are in `REDIRECTS` (`src/lib/config.js`):
Moved URLs are in `REDIRECTS` (`src/lib/config.js`), including every retired NativeTrust, GRC as a Service and Managed Security Operations service path.
`public/_redirects` carries the same moves as real 301s for Netlify or Cloudflare Pages. GitHub Pages cannot do server redirects.

## Motion inventory
Hooks (`src/hooks/index.js`): scroll reveal, 3D pointer tilt, parallax, in-view and tab-visibility gating, auto-cycling step sequences. Every animation pauses off-screen, in a hidden tab, on hover/focus and under `prefers-reduced-motion`.
Components: 3D V Pilot and PUDICA emblems, ProdSecOps/ProdSecApps infinity-loop marks, animated step rails (finding flow, operating cycle, adoption, validation architecture), responsibility lanes with handoff arrows, evidence-record row reveals, comparison table row reveals, header ticker, Ask V Pilot shield (float, glow, flip on first hover).

## Before launch
Set `FORM_ENDPOINT` in `src/lib/config.js` so enquiries are submitted rather than drafted as email. Switch `HEADER_CTA` to the Free Trial values only when the trial is approved.
Confirm: what activates immediately in each SaaS subscription, which NativePilot workspace controls are generally available, and capability status for every product line.
