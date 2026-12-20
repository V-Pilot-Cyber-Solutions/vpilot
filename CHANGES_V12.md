# V12 change list

Compared with the vpilot-main.zip supplied on 18 December 2026.

## Added (13)

- `public/assets/5pilot-logo.png`
- `public/assets/5pilot-mark.png`
- `public/assets/nativepilot-logo.png`
- `public/assets/nativepilot-mark.png`
- `public/assets/pudica-pentagon.png`
- `src/components/NarrativeStage.jsx`
- `src/components/Portfolio.jsx`
- `src/data/portfolio.js`
- `src/data/productPages.js`
- `src/hooks/useNarrative.js`
- `src/pages/ProductPages.jsx`
- `src/styles/narrative.css`
- `src/styles/portfolio.css`

## Replaced (41)

- `README.md`
- `index.html`
- `package.json`
- `public/.htaccess`
- `public/_redirects`
- `public/sitemap.xml`
- `public/web.config`
- `src/App.jsx`
- `src/components/Engagement.jsx`
- `src/components/Header.jsx`
- `src/components/PageHero.jsx`
- `src/components/ServiceCards.jsx`
- `src/components/brand.jsx`
- `src/components/platform.jsx`
- `src/data/company.js`
- `src/data/compare.js`
- `src/data/contact.js`
- `src/data/home.js`
- `src/data/legal.jsx`
- `src/data/navigation.js`
- `src/data/platform.js`
- `src/data/profile.js`
- `src/data/services.js`
- `src/data/solutions.js`
- `src/lib/config.js`
- `src/pages/CompanyPage.jsx`
- `src/pages/ComparePage.jsx`
- `src/pages/ContactPage.jsx`
- `src/pages/FrameworksPage.jsx`
- `src/pages/HomePage.jsx`
- `src/pages/LegalPages.jsx`
- `src/pages/MsoPage.jsx`
- `src/pages/ProductsPage.jsx`
- `src/pages/ProfilePage.jsx`
- `src/pages/PudicaPage.jsx`
- `src/pages/ResourcesPage.jsx`
- `src/pages/ScopeChooser.jsx`
- `src/pages/ServiceDetail.jsx`
- `src/pages/ServicesPage.jsx`
- `src/pages/SummaryPage.jsx`
- `src/styles/header.css`

## Removed (0)

- None. Every original file is kept; unused legacy assets (for example `pudica-emblem.png`) remain in place.

## Replace in your local repository (PowerShell)

```powershell
# 1. Back up the current working copy (safe, non-destructive)
Copy-Item -Recurse -Force .\vpilot .\vpilot-backup-v11
# 2. Extract the v12 package over the repository root (overwrites changed files, keeps .git)
Expand-Archive -Force .\vpilot-v12-fullsite.zip .\vpilot-v12
Copy-Item -Recurse -Force .\vpilot-v12\vpilot-main\* .\vpilot\
# 3. Build and preview
cd .\vpilot
npm ci
npm run build
npm run preview   # http://localhost:4173
# 4. Publish (GitHub Actions deploys main to vpilot.org)
git add -A
git commit -m "v12: four-product portfolio and narrative motion system"
git push origin main
```
