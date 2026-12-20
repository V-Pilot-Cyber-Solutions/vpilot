# V13 change list (built on V12, `vpilot-v12-fullsite.zip`)

V12's layout, page content, four-product architecture and continuous-background motion system are kept.
V13 adds a premium surface layer, the 5D operating approach, product emblems, marketplace sign-in and the Security Policy.

## Added (3)
- `src/styles/premium.css`: V13 premium surface system, imported last from `src/main.jsx`.
  It replaces every single-edge colour bar with a full-perimeter light ring that rotates on hover. Callouts become full-border wells, and section panels get a fixed inner gutter. It also styles the emblem chips, the 5D mark and wheel, the architecture diagram, the Operating Gap ledger and marketplace sign-in.
- `src/components/FiveD.jsx`: `FiveDWheel`, `PortfolioArchitecture` and `SaasAccess`.
- `CHANGES_V13.md`

## Changed (31)
| Area | Files |
|---|---|
| Product emblem system, 5D mark, element glyphs | `components/brand.jsx` (`ProductEmblem`, `EmblemStack`, `ProductChip`, `FiveDMark`, `ElementGlyph`; `Tile mark="5d"`) |
| Emblems where products are named | `components/StepRail.jsx`, `components/Portfolio.jsx`, `pages/ProductsPage.jsx`, `pages/HomePage.jsx`, `components/Header.jsx`, `components/Footer.jsx`, `data/home.js`, `data/portfolio.js`, `data/solutions.js` |
| Home: architecture section, new Operating Gap, emblems on lanes and cycle | `pages/HomePage.jsx`, `data/home.js` |
| ProdSecOps retired; 5-Dimensional Security Operations | `data/frameworks.js`, `pages/FrameworksPage.jsx`, `data/company.js`, `pages/ProductPages.jsx`, `pages/ResourcesPage.jsx`, `data/navigation.js`, `App.jsx` |
| Four-product SaaS sign-in through the marketplace | `lib/config.js` (`SAAS_SIGNIN`), `components/Header.jsx`, `components/Footer.jsx` |
| Security Policy (replaces Security Disclosure) | `data/legal.jsx`, `pages/LegalPages.jsx`, `data/navigation.js`, `pages/CareersPage.jsx`, `pages/ContactPage.jsx`, `lib/config.js` (redirect) |
| Hosting files | `public/sitemap.xml`, `public/_redirects`, `public/.htaccess`, `public/web.config`, `public/.well-known/security.txt` |
| Version | `package.json`, `package-lock.json` (13.0.0) |

## Redirects added
- `/security-disclosure` → `/security-policy#vulnerability-reporting`
- `/resources/5d-security-operations` → `/resources/frameworks`
- `/resources/frameworks#prodsecops` → `/resources/frameworks#five-essentials`

## Configurable decisions
- **5D mapping** (`src/data/frameworks.js`, `FIVE_D`):
  - Earth → Govern → 5Pilot
  - Air → Observe → PUDICA
  - Water → Respond & Recover → PUDICA with 5Pilot
  - Space → Workspace → NativePilot
  - Fire → Build → ProdSecApps
- **Sign-in URL** (`src/lib/config.js`, `SAAS_SIGNIN`): `https://marketplace.pudica.io/landing` is used for all four products. Replace it only when product-specific sign-in URLs are confirmed.

## Hold before publication
- **Security Policy** (`src/data/legal.jsx`): the Designated Partners and legal counsel must approve the text and the effective date (currently 18 December 2026). The policy states that V Pilot is informed by ISO/IEC 27001 but does not currently hold ISO/IEC 27001 certification or CERT-In empanelment.
- **Build:** run `npm install` and `npm run build` locally. The V13 checks used a local transpile-and-bundle harness with Chromium rather than Vite.

## Build configuration
- `vite.config.js`: `manualChunks` splits React (`vendor-react`) and page copy in `src/data` (`site-content`) from the app code, addressing the "chunks larger than 500 kB" warning seen with V12.
