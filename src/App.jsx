import "./styles/base.css";
import "./styles/shared.css";
import "./styles/cards.css";
import "./styles/header.css";
import "./styles/footer.css";
import "./styles/ask-vpilot.css";
import "./styles/platform.css";
import "./styles/portfolio.css";
import { useEffect, useMemo, useRef } from "react";
import { AskVPilot } from "./components/AskVPilot";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { NarrativeStage, SceneRail } from "./components/NarrativeStage";
import { LEGAL_DOCS } from "./data/legal";
import { ALIASES, bySlug } from "./data/services";
import { SOLUTIONS } from "./data/solutions";
import { SOLUTIONS_HUB, SOLUTION_STORIES } from "./data/solutionStories";
import { SolutionStoryPage, SolutionsHubPage } from "./pages/SolutionStoryPage";
import { setMotionPaused, useMotionPaused, useOsReducedMotion, useReducedMotion, useReveal, useTilt } from "./hooks/index";
import { useNarrative } from "./hooks/useNarrative";
import { DEFAULT_DESC, SITE, SITE_URL } from "./lib/config";
import { Router, useRouter } from "./lib/router";
import { CareersPage } from "./pages/CareersPage";
import { CompanyPage } from "./pages/CompanyPage";
import { ComparePage } from "./pages/ComparePage";
import { ContactPage } from "./pages/ContactPage";
import { FrameworksPage } from "./pages/FrameworksPage";
import { Home } from "./pages/HomePage";
import { LegalIndex, LegalPage } from "./pages/LegalPages";
import { MsoPage } from "./pages/MsoPage";
import { NotFound } from "./pages/NotFound";
import { FivePilotPage, NativePilotPage, ProdSecAppsPage } from "./pages/ProductPages";
import { ProductsPage } from "./pages/ProductsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { PudicaPage } from "./pages/PudicaPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { ArchitecturePage } from "./pages/ArchitecturePage";
import { ResearchArticlePage } from "./pages/ResearchArticlePage";
import { resourceBySlug } from "./data/researchLibrary";
import { SampleDecisionPage } from "./pages/SampleDecisionPage";
import { ScopeChooser } from "./pages/ScopeChooser";
import { ServiceDetail } from "./pages/ServiceDetail";
import { ServicesPage } from "./pages/ServicesPage";
import { SolutionDetail } from "./pages/SolutionDetail";
import { SummaryPage } from "./pages/SummaryPage";
import { SupportPage } from "./pages/SupportPage";

/* Scene tone per product family (drives the narrative stage colour). */
const GROUP_TONE = { govern: "gold", pudica: "green", native: "blue", apps: "violet", specialist: "teal" };

/* ==========================================================================
   ROUTES + APP
   ========================================================================== */
export function resolve(path, reduced) {
  const parts = path.split("/").filter(Boolean);
  const a = parts[0];
  const b = parts[1];
  const T = (title, el, desc, full, extra = {}) => ({ title, el, desc, full, ...extra });
  if (!a) return T("We Pilot Your Security Operations", <Home reduced={reduced} />, DEFAULT_DESC, "V Pilot | We Pilot Your Security Operations · 5Pilot, PUDICA, NPDI, ProdSecApps");
  if (LEGAL_DOCS[a] && !b) return T(LEGAL_DOCS[a].title, <LegalPage key={a} doc={LEGAL_DOCS[a]} />);
  switch (a) {
    case "products":
      if (!b) return T("Products", <ProductsPage />, "Four independently purchasable products: 5Pilot Governance, PUDICA Autonomy, NPDI and ProdSecApps. Accountable work, customer-controlled decisions.", "Products: 5Pilot, PUDICA Autonomy, NPDI, ProdSecApps | V Pilot");
      if (b === "compare") return T("Compare Operating Models", <ComparePage />, "Compare SaaS self-service, co-managed, fully managed and specialist engagements by who runs the work, who decides and what evidence you receive.", "Compare Operating Models | V Pilot");
      break;
    case "5pilot-governance":
      if (!b) return T("5Pilot Governance", <FivePilotPage />, "Five governance disciplines, one accountable risk vision: enterprise risk, ISMS readiness, supplier assurance, privacy and AI, and application-security governance. CISO as a Service available separately.", "5Pilot Governance | Enterprise Risk & Governance | V Pilot", { tone: "gold" });
      break;
    case "nativepilot":
      if (!b) return T("NPDI", <NativePilotPage />, "NativePilot Desktop Infrastructure (NPDI): Microsoft-focused endpoint, identity and ITSM operations for cloud-first and hybrid organisations. A risk-based alternative to some VDI use cases.", "NativePilot Desktop Infrastructure (NPDI) | Secure Workspaces, Natively Managed | V Pilot", { tone: "blue" });
      break;
    case "prodsecapps":
      if (!b) return T("ProdSecApps", <ProdSecAppsPage />, "ProdSecApps: application security operations from architecture and threat modelling to DevSecOps findings, remediation coordination, release evidence and runtime assurance.", "ProdSecApps | Application Security Operations | V Pilot", { tone: "violet" });
      break;
    case "managed-security-operations": return T("Managed services", <MsoPage />, "Delegate defined work across 5Pilot, PUDICA, NPDI and ProdSecApps through co-managed or fully managed engagements with a named SPOC.");
    case "solutions": {
      if (!b) return T("Solutions", <SolutionsHubPage />, SOLUTIONS_HUB.seoDesc, SOLUTIONS_HUB.seoTitle);
      const st = SOLUTION_STORIES[b];
      if (st) return T(st.name, <SolutionStoryPage key={st.slug} story={st} />, st.seoDesc, st.seoTitle, { tone: st.tone });
      const s = SOLUTIONS.find((x) => x.slug === b);
      if (s) return T(s.name, <SolutionDetail key={s.slug} item={s} />, s.lead);
      break;
    }
    case "services": {
      if (!b) return T("Services", <ServicesPage />, "The V Pilot service catalogue by product: 5Pilot Governance, PUDICA Autonomy, NPDI and ProdSecApps, plus specialist and implementation engagements.", "Cybersecurity Services | V Pilot");
      const slug = ALIASES[b] || b;
      if (slug === "__chooser") return T("Choose a scope", <ScopeChooser />, undefined, undefined, { noindex: true });
      const s = bySlug(slug);
      if (s) return T(s.name, <ServiceDetail key={s.slug} item={s} />, `${s.headline} ${s.scope}`, s.seoTitle, { tone: GROUP_TONE[s.group] });
      break;
    }
    case "pudica-autonomy":
      if (!b) return T("PUDICA Autonomy", <PudicaPage />, "PUDICA Autonomy: threat-informed infrastructure CyberOps. Integrated Vulnerability Remediation at the core, extended by Compliance Management, Integrated SIEM Monitoring, Autonomous Incident Response and NextGen Resilience Management with isolated validation, customer-approved authority and verified outcomes.", "PUDICA Autonomy | Threat-Informed CyberOps by V Pilot", { tone: "green" });
      break;
    case "architecture":
      if (!b) return T("Enterprise Architecture Center", <ArchitecturePage slug="portfolio" />, "Four independent cybersecurity products, optional evidence exchange and customer decision rights.", "Enterprise Cybersecurity Product Architecture | V Pilot");
      if (["5pilot","pudica","nativepilot","prodsecapps"].includes(b)) return T("Architecture", <ArchitecturePage slug={b} />, `Interactive ${b} cybersecurity architecture with stage ownership, evidence and approval boundaries.`, `${b} Architecture Explained | V Pilot`);
      break;
    case "resources":
      if (!b) return T("Cybersecurity Research & Resources", <ResourcesPage />, "Original technical architecture papers, cybersecurity governance guides, automation research, NPDI vs VDI and application security resources.", "Cybersecurity Research & Architecture Guides | V Pilot");
      if (b === "articles" && parts[2] && resourceBySlug(parts[2])) {const item=resourceBySlug(parts[2]);return T(item.title, <ResearchArticlePage slug={parts[2]} />, item.summary, `${item.title} | V Pilot Research`, { article:item });}
      if (b === "frameworks") return T("5-Dimensional Security Operations", <FrameworksPage />, "5-Dimensional Security Operations (5D) is V Pilot's integrated operations approach: govern, observe, respond and recover, workspace and build, operated together across 5Pilot, PUDICA, NPDI and ProdSecApps.", "5-Dimensional Security Operations (5D) | V Pilot");
      if (b === "sample-change-decision") return T("Sample change decision", <SampleDecisionPage />);
      if (b === "executive-assurance-summary") return T("Executive assurance summary", <SummaryPage />);
      break;
    case "company":
      if (!b) return T("Company", <CompanyPage />);
      if (b === "profile") return T("Company profile 2026", <ProfilePage />, "V Pilot company profile 2026: four independently purchasable products, accountable delivery models, operating principles, partner ecosystem, measures and standards alignment.", "Company Profile 2026 | V Pilot Cyber Solutions LLP");
      if (b === "careers") return T("Careers", <CareersPage />, "Open roles for Cloud Forensics Analyst, DevSecOps Engineer and Pentest Engineer, plus an internship with a hands-on challenge.", "Careers | V Pilot");
      break;
    case "contact": return T("Contact", <ContactPage />);
    case "support": return T("Customer support", <SupportPage />);
    case "legal": return T("Legal & Trust", <LegalIndex />);
    default:
  }
  return T("Page not found", <NotFound />, undefined, undefined, { noindex: true });
}
function upsertHead(tag, key, attrs) {
  let el = document.head.querySelector(`${tag}[${key[0]}="${key[1]}"]`);
  if (!el) { el = document.createElement(tag); el.setAttribute(key[0], key[1]); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}
function Shell() {
  const { path, hash, nonce } = useRouter();
  const reduced = useReducedMotion();
  const osReduced = useOsReducedMotion();
  const paused = useMotionPaused();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const lastPath = useRef(null);
  const route = useMemo(() => resolve(path, reduced), [path, reduced]);
  useReveal(rootRef, !reduced, path);
  useTilt(rootRef, !reduced);
  const { scenes, active } = useNarrative(rootRef, stageRef, !reduced, path);
  useEffect(() => {
    const title = route.full || (path === "/" ? `${SITE} | ${route.title}` : `${route.title} | ${SITE}`);
    const desc = route.desc || DEFAULT_DESC;
    const url = SITE_URL + (path === "/" ? "/" : path);
    document.title = title;
    upsertHead("meta", ["name", "description"], { content: desc });
    upsertHead("meta", ["name", "robots"], { content: route.noindex ? "noindex,follow" : "index,follow,max-image-preview:large" });
    upsertHead("link", ["rel", "canonical"], { href: url });
    upsertHead("meta", ["property", "og:title"], { content: title });
    upsertHead("meta", ["property", "og:description"], { content: desc });
    upsertHead("meta", ["property", "og:url"], { content: url });
    upsertHead("meta", ["name", "twitter:title"], { content: title });
    upsertHead("meta", ["name", "twitter:description"], { content: desc });
  }, [path, route]);
  useEffect(() => {
    const changed = lastPath.current !== path;
    lastPath.current = path;
    if (changed) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (!hash) return undefined;
    let tries = 0;
    let t;
    const go = () => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: reduced || changed ? "auto" : "smooth", block: "start" });
      else if (tries++ < 12) t = setTimeout(go, 60);
    };
    t = setTimeout(go, changed ? 80 : 0);
    return () => clearTimeout(t);
  }, [path, hash, nonce, reduced]);
  return (
    <div ref={rootRef} className={`site narrative ${reduced ? "motion-off" : "motion-ok"}`}>
      <NarrativeStage ref={stageRef} />
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById("main"); if (m) m.focus(); }}>Skip to content</a>
      {!osReduced && <button type="button" className="skip skip--motion" aria-pressed={paused} onClick={() => setMotionPaused(!paused)}>{paused ? "Resume animations" : "Pause animations"}</button>}
      <Header reduced={reduced} />
      <main id="main" tabIndex={-1} key={path} className="page" data-page-tone={route.tone || undefined}>{route.el}</main>
      <SceneRail scenes={scenes} active={active} reduced={reduced} />
      <Footer reduced={reduced} />
      <AskVPilot />
    </div>
  );
}
export default function App() { return (<Router><Shell /></Router>); }
