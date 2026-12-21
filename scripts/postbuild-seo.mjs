/* ==========================================================================
   Post-build SEO pass (runs after `vite build`)
   For each route: dist/<route>/index.html with a unique <title>/description,
   canonical, Open Graph/Twitter, JSON-LD (WebPage or TechArticle, Breadcrumb,
   plus Service/Organization where relevant) and a static copy of the page's
   headings and text inside #root (React replaces it on mount).
   Content comes from the same data files the React pages use.
   ========================================================================== */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { RESEARCH_LIBRARY } from "../src/data/researchLibrary.js";
import { ARCHITECTURES, ARCH_KEYS } from "../src/data/architecture.js";
import { FIGURES, SOLUTION_FAMILIES, SOLUTION_STORIES, SOLUTIONS_HUB } from "../src/data/solutionStories.js";
import { RESPONSIBILITIES, VISUAL_TEXT } from "../src/data/visuals.js";

const out = "dist", site = "https://vpilot.org";
const base = readFileSync(join(out, "index.html"), "utf8");
const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const p = (t) => `<p>${esc(t)}</p>`;
const fig = (k) => `<figure><figcaption>${esc(VISUAL_TEXT[k].title)}. ${esc(VISUAL_TEXT[k].caption)}</figcaption>${p(VISUAL_TEXT[k].long)}</figure>`;

function sectionHtml(s) {
  let h = `<section id="${esc(s.id)}"><h2>${esc(s.title)}</h2>`;
  if (s.lead) h += p(s.lead);
  (s.paras || []).forEach((t) => (h += p(t)));
  if (s.figure) h += fig(FIGURES[s.figure].visual) + `<ol>${FIGURES[s.figure].reading.map((r) => `<li>${esc(r)}</li>`).join("")}</ol>`;
  if (s.visual) h += fig(s.visual);
  (s.points || []).forEach((x) => (h += `<h3>${esc(x.t)}</h3>${p(x.d)}`));
  (s.timeline || []).forEach((x) => (h += `<h3>${esc(x.k)}. ${esc(x.t)}</h3>${p(x.d)}`));
  (s.ladder || []).forEach((x) => (h += `<h3>${esc(x.t)}</h3>${p(x.d + " " + x.no)}`));
  if (s.table) h += `<h3>${esc(s.table.title)}</h3><table><thead><tr>${s.table.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  (s.rules || []).forEach(([t, d]) => (h += `<h3>${esc(t)}</h3>${p(d)}`));
  if (s.callout) h += `<h3>${esc(s.callout[0])}</h3>${p(s.callout[1])}`;
  (s.faq || []).forEach(([q, a]) => (h += `<h3>${esc(q)}</h3>${p(a)}`));
  return h + "</section>";
}
const NAV = `<nav aria-label="Main"><a href="/">Home</a> · <a href="/products">Products</a> · <a href="/solutions">Solutions</a> · <a href="/architecture">Architecture</a> · <a href="/resources">Resources</a> · <a href="/contact">Contact</a></nav>`;
const wrap = (h1, lead, inner) => `<main class="prerender">${NAV}<h1>${esc(h1)}</h1>${lead ? p(lead) : ""}${inner}</main>`;

const CORE = [
  { path: "/", title: "V Pilot Cyber Solutions | Cybersecurity Governance, Vulnerability Remediation, Endpoint & AppSec Operations", description: "Four independently selectable cybersecurity products: 5Pilot Governance, PUDICA Autonomy integrated vulnerability remediation, NativePilot Desktop Infrastructure (NPDI) and ProdSecApps. You delegate the work and keep the decisions.", crumbs: [], org: true,
    h1: "We pilot your security operations.", lead: "Delegate the work. Keep control of the decisions.", figs: ["responsibilities"],
    extra: () => RESPONSIBILITIES.map((r) => `<h3><a href="${r.to}">${esc(r.name)}</a></h3>${p(r.headline)}<ul>${r.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`).join("") + `<h2>Solutions</h2><ul>${SOLUTION_FAMILIES.map((f) => `<li><a href="${f.to}">${esc(f.title)}</a>: ${esc(f.ask)}</li>`).join("")}</ul>` },
  { path: "/5pilot-governance", title: "5Pilot Governance | Enterprise Cyber Risk, ISMS, Privacy & AppSec Governance | V Pilot", description: "5Pilot Governance connects enterprise cyber risk, ISMS and certification readiness, supplier assurance, privacy and AI governance, and application-security governance to owned decisions. CISO as a Service available separately.", crumbs: [["Products", "/products"], ["5Pilot Governance"]], service: "5Pilot Governance", serviceType: "Cybersecurity governance, risk and compliance", h1: "Five governance disciplines. One accountable risk vision.", figs: ["pillars"] },
  { path: "/pudica-autonomy", title: "PUDICA Autonomy | Integrated Vulnerability Remediation & Infrastructure CyberOps | V Pilot", description: "PUDICA Autonomy remediates relevant infrastructure exposure: compliance-state impact, infrastructure and perimeter, and application treatment coordination, validated in isolation, approved by you and independently verified.", crumbs: [["Products", "/products"], ["PUDICA Autonomy"]], service: "PUDICA Autonomy", serviceType: "Vulnerability remediation and security operations", h1: "Integrated vulnerability remediation. From finding to verified closure.", figs: ["remediation", "workflow"] },
  { path: "/nativepilot", title: "NativePilot Desktop Infrastructure (NPDI) | Endpoint Management, ITSM & VDI Alternative | V Pilot", description: "NPDI manages native employee endpoints, identity-dependent access and ITSM with reviewable evidence. A qualified alternative to VDI for suitable workloads, not a universal replacement.", crumbs: [["Products", "/products"], ["NPDI"]], service: "NativePilot Desktop Infrastructure (NPDI)", serviceType: "Managed endpoint, identity and IT service operations", h1: "Manage the endpoint. Govern access. Operate the workspace.", figs: ["npdiVdi", "npdiFlow"] },
  { path: "/prodsecapps", title: "ProdSecApps | Application Security Operations & Release Assurance | V Pilot", description: "ProdSecApps connects threat modelling, security testing, developer remediation coordination, retests, release-security evidence and runtime review. Developers fix code; you authorise releases.", crumbs: [["Products", "/products"], ["ProdSecApps"]], service: "ProdSecApps", serviceType: "Application security testing and assurance", h1: "Application security beyond the scanner report.", figs: ["appsec"] },
];

const pages = [
  ...CORE.map((c) => ({ ...c, body: wrap(c.h1, c.lead, c.figs.map(fig).join("") + (c.extra ? c.extra() : "")) })),
  { path: "/resources", title: "Cybersecurity Research & Architecture Guides | V Pilot", description: "Explore original architecture research, threat-informed CyberOps guides, application security assurance, ISMS governance and NPDI vs VDI.", crumbs: [["Resources"]],
    body: wrap("Understand the architecture. Govern the decisions.", "Original technical explainers, guides and comparisons.", `<ul>${RESEARCH_LIBRARY.map((x) => `<li><a href="/resources/articles/${x.slug}">${esc(x.title)}</a>: ${esc(x.summary)}</li>`).join("")}</ul>`) },
  { path: "/architecture", title: "Enterprise Cybersecurity Product Architecture | V Pilot", description: "Four independent cybersecurity products with optional evidence exchange and customer-governed decisions.", crumbs: [["Architecture"]],
    body: wrap(ARCHITECTURES.portfolio.title, ARCHITECTURES.portfolio.intro, fig("responsibilities") + `<ol>${ARCHITECTURES.portfolio.steps.map((s) => `<li><h3>${esc(s.title)}</h3>${p(s.detail)}${p("Evidence: " + s.evidence)}</li>`).join("")}</ol>${p(ARCHITECTURES.portfolio.boundary)}`) },
  ...ARCH_KEYS.filter((x) => x !== "portfolio").map((x) => ({ path: `/architecture/${x}`, title: `${ARCHITECTURES[x].label} | V Pilot`, description: ARCHITECTURES[x].intro, crumbs: [["Architecture", "/architecture"], [ARCHITECTURES[x].label]],
    body: wrap(ARCHITECTURES[x].label, ARCHITECTURES[x].intro, `<ol>${ARCHITECTURES[x].steps.map((s) => `<li><h3>${esc(s.title)}</h3>${p(s.detail)}${p("Evidence: " + s.evidence)}</li>`).join("")}</ol>${p(ARCHITECTURES[x].boundary)}`) })),
  ...RESEARCH_LIBRARY.map((x) => ({ path: `/resources/articles/${x.slug}`, title: `${x.title} | V Pilot Research`, description: x.summary, article: x, crumbs: [["Resources", "/resources"], [x.title]],
    body: wrap(x.title, x.summary, x.sections.map(([h, t]) => `<section><h2>${esc(h)}</h2>${p(t)}</section>`).join("")) })),
  { path: "/solutions", title: SOLUTIONS_HUB.seoTitle, description: SOLUTIONS_HUB.seoDesc, crumbs: [["Solutions"]],
    body: wrap(SOLUTIONS_HUB.h1, SOLUTIONS_HUB.lead, `<ol>${SOLUTION_FAMILIES.map((f) => `<li><h3><a href="${f.to}">${esc(f.title)}</a></h3>${p(f.ask)}${p("Primary product: " + f.primary + ". Supporting: " + f.supporting + ".")}</li>`).join("")}</ol>` + fig("responsibilities")) },
  ...Object.values(SOLUTION_STORIES).map((s) => ({ path: `/solutions/${s.slug}`, title: s.seoTitle, description: s.seoDesc, crumbs: [["Solutions", "/solutions"], [s.name]],
    body: wrap(s.h1, s.lead, s.sections.map(sectionHtml).join("")) })),
];

const style = `<style>html,body{background:#030f1c}.prerender{max-width:920px;margin:0 auto;padding:40px 24px;color:#e6f2fa;font:16px/1.65 system-ui,sans-serif}.prerender a{color:#74e9ef}.prerender h1{font-size:2rem;line-height:1.2;color:#fff}.prerender h2,.prerender h3{color:#fff}.prerender table{border-collapse:collapse;width:100%}.prerender td,.prerender th{border:1px solid #1b4a6e;padding:8px;text-align:left;vertical-align:top}</style>`;

for (const page of pages) {
  const url = site + (page.path === "/" ? "/" : page.path), title = esc(page.title), desc = esc(page.description);
  let html = base.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/i, `<meta name="description" content="${desc}">`);
  html = html.replace(/<link\s+rel="canonical"[^>]*>/gi, "");
  for (const property of ["og:type", "og:title", "og:description", "og:url"]) html = html.replace(new RegExp(`<meta\\s+property="${property}"[^>]*>`, "gi"), "");
  for (const name of ["twitter:card", "twitter:title", "twitter:description"]) html = html.replace(new RegExp(`<meta\\s+name="${name}"[^>]*>`, "gi"), "");
  const crumbs = [["Home", "/"], ...(page.crumbs || []).map(([n, to], i, a) => [n, to || (i === a.length - 1 ? page.path : "/")])];
  const graph = [
    page.article
      ? { "@type": "TechArticle", headline: page.article.title, description: page.article.summary, mainEntityOfPage: url, author: { "@type": "Organization", name: "V Pilot Cyber Solutions LLP" }, publisher: { "@type": "Organization", name: "V Pilot Cyber Solutions LLP" } }
      : { "@type": "WebPage", name: page.title, description: page.description, url },
    { "@type": "BreadcrumbList", itemListElement: crumbs.map(([n, to], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: site + (to === "/" ? "/" : to) })) },
  ];
  if (page.service) graph.push({ "@type": "Service", name: page.service, serviceType: page.serviceType, url, provider: { "@type": "Organization", name: "V Pilot Cyber Solutions LLP", url: site } });
  if (page.org) graph.push({ "@type": "Organization", name: "V Pilot Cyber Solutions LLP", url: site });
  const ld = { "@context": "https://schema.org", "@graph": graph };
  const head = `${style}<link rel="canonical" href="${url}"><meta property="og:type" content="${page.article ? "article" : "website"}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><script type="application/ld+json">${JSON.stringify(ld).replaceAll("<", "\\u003c")}</script>`;
  html = html.replace("</head>", `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${page.body}</div>`);
  const target = join(out, page.path.slice(1), "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}
writeFileSync(join(out, "404.html"), base); /* from the clean shell, because "/" is prerendered */
console.log(`Generated ${pages.length} route documents (metadata, JSON-LD, static body) plus SPA 404 fallback`);
