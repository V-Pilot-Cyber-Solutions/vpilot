# V14.1 changes (from V14)
Verified: npm ci + npm run build (Vite 6) succeed; 15 route-specific SEO head documents generated; Chromium check of Home and PUDICA at 1440px and 390px: no horizontal overflow, no runtime errors.

## New
- src/components/Blueprints.jsx: PortfolioBlueprint (customer authority > 5Pilot > PUDICA / NPDI / ProdSecApps, optional evidence references) and PudicaBlueprint (7-stage evidence-to-verified-outcome flow, isolated SecLab, gold authorisation gate, non-AI executor, SIEM/Respond/Recover loop). Keyboard operable (arrow keys), aria-live detail.
- src/styles/blueprints.css: blueprint motion extension (depth-rise reveal, flowing evidence dashes, gate pulse); reduced-motion, responsive and print rules; no single-side colour stripes.

## Placement
- Home: PortfolioBlueprint before the architecture explorer.
- /pudica-autonomy: PudicaBlueprint before the PUDICA explorer.
- /architecture and /architecture/pudica: matching blueprint above the explorer.

## Content
- NativePilot is now "NativePilot Desktop Infrastructure (NPDI)" in product name, menus and headings; "NPDI" in running text; role "Endpoint management & ITSM".
- Legacy PUDICA short service list replaced everywhere with: Compliance Management, Automated Remediations, Integrated SIEM Monitoring, Autonomous Incident Response, NextGen Resilience Management.
- Default meta description updated with the NPDI name. package.json version 14.1.0.
