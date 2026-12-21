import { CAREER_INTERESTS } from "./careers";
import { PRODUCTS } from "./portfolio";
import { APPS_SERVICES, NATIVE_SERVICES, PILLARS, PUDICA_SERVICES, SERVICES, SPECIALIST } from "./services";
import { PRODUCT_SOLUTIONS } from "./solutions";
import { ADDRESS, COMPARE_TO, CONTACT_EMAIL, OFFER, PHONE } from "../lib/config";
import { contactTo } from "../lib/router";

/* ==========================================================================
   Ask V Pilot (guided FAQ; approved answers only)
   ========================================================================== */
export const ASK_INTRO = "Explore 5Pilot Governance, PUDICA Autonomy, NPDI or ProdSecApps. Each product can be bought on its own. For a scoped recommendation, book an executive briefing. Please don't share credentials, incident evidence or sensitive customer data here.";
export const ASK_FAQ = [
  { q: "What does V Pilot offer?", a: "Four independently purchasable products under one accountable partner: 5Pilot Governance (enterprise risk and governance), PUDICA Autonomy (threat-informed infrastructure CyberOps), NPDI (endpoint, identity and ITSM operations) and ProdSecApps (application security operations). There is no mandatory bundle.", to: "/#portfolio", label: "See the four products" },
  { q: "What are the five 5Pilot pillars?", a: "Enterprise Risk & Threat Intelligence; ISMS, Compliance & Certification Readiness; Third-Party & Supply Chain Assurance; Privacy, Data & AI Governance; and Application Security Governance. CISO as a Service is a separate cross-pillar service.", to: "/5pilot-governance", label: "5Pilot Governance" },
  { q: "What is at the core of PUDICA Autonomy?", a: "Integrated Vulnerability Remediation at the core, extended by Compliance Management, Integrated SIEM Monitoring, Autonomous Incident Response and NextGen Resilience Management. Each is independently selectable; together they can share a tenant-scoped ticket and evidence record.", to: "/pudica-autonomy#capabilities", label: "PUDICA Autonomy" },
  { q: "What does serverless-oriented mean for NPDI?", a: "Fewer customer-managed servers inside the agreed workspace scope. It does not mean there is no cloud infrastructure, processing or retention. Suitable applications run on the managed device, supported Microsoft services evaluate policy and access, and NPDI keeps the service records. NPDI is a qualified alternative to VDI for suitable workloads, not a universal replacement.", to: "/solutions/secure-native-workspace#serverless", label: "Secure Native Workspace" },
  { q: "What are simulated SIEM, response and resilience exercises?", a: "Controlled rehearsals around PUDICA's remediation core. A simulated detection test checks coverage for the tested scenario only. A response rehearsal runs an approved playbook in a defined scope. A resilience rehearsal tests failover and recovery assumptions in isolation. None of them shows production performance, active-active availability or a guaranteed recovery objective.", to: "/solutions/simulated-cyberops", label: "Simulated CyberOps" },
  { q: "How do NPDI, PUDICA and zPilot Cloud divide endpoint work?", a: "NPDI owns every employee device and the IT service around it. PUDICA analyses and validates endpoint exposures as part of Integrated Vulnerability Remediation, and approved device fixes are applied through NPDI. zPilot Cloud is a serverless-oriented delivery model for NPDI, not a separate product. Your leadership approves policy, material change and risk acceptance in every case.", to: "/nativepilot#endpoint-boundary", label: "Endpoint boundary" },
  { q: "What is NPDI?", a: "NativePilot Desktop Infrastructure (NPDI) is a Microsoft-focused endpoint, identity and ITSM operating model. It is a risk-based alternative to some VDI use cases, not to every VDI capability. Coverage depends on licensing, devices and agreed scope.", to: "/nativepilot", label: "NPDI" },
  { q: "How is ProdSecApps different from 5Pilot Application Security Governance?", a: "5Pilot sets organisation-wide AppSec rules: classification, required testing, release criteria and exceptions. ProdSecApps performs technical assurance against those rules. Developers fix code; your release owner decides.", to: "/solutions/application-trust", label: "Application Trust" },
  { q: "Who operates the work?", a: "SaaS self-service: your team, with product support. Co-managed: your team and V Pilot under a signed RACI with a named SPOC. Fully managed: V Pilot operates agreed workflows within contracted hours and authority, with a named SPOC.", to: COMPARE_TO, label: "Compare operating models" },
  { q: "Can PUDICA make production changes on its own?", a: "AI may assist analysis and isolated validation, but it has no production credentials or approval path. Approved, version-bound packages are applied by a separate least-privileged executor or specialist, and independently verified.", to: "/pudica-autonomy#validation-architecture", label: "Validation architecture" },
  { q: "Can we keep our current tools?", a: "Yes, where the tools or their outputs are supported for the agreed workflow. Supported scanner, SIEM, endpoint and application outputs can be integrated, imported or reviewed manually, as agreed.", to: "/#tools", label: "Work with the tools you already have" },
  { q: "Do you certify compliance?", a: "No. V Pilot supports readiness, evidence and corrective actions. Certification, attestation and audit conclusions remain with independent bodies.", to: "/services/isms-compliance-certification-readiness", label: "ISMS & Certification Readiness" },
  { q: "Where should we start?", a: "Each product has an entry assessment: Enterprise Risk & ISMS Baseline (5Pilot), Configuration & Threat Exposure Assessment (PUDICA), Managed Workspace Assessment (NPDI) and Application Assurance Assessment (ProdSecApps).", to: "/products#entry-offers", label: "Entry assessments" },
  { q: "Which services can we commission?", a: "__SERVICES__", to: "/services", label: "Service catalogue" },
  { q: "Where is V Pilot based?", a: `${ADDRESS.join(", ")}. Email ${CONTACT_EMAIL} or call ${PHONE}.`, to: "/contact", label: "Contact" },
  { q: "Are you hiring?", a: "Open roles and an internship, including a hands-on challenge, are listed on the careers page.", to: "/company/careers", label: "Careers" },
];
export const ENGAGEMENT_CHOICES = ["Not sure yet", "SaaS self-service", "Co-managed", "Fully managed", "Executive or specialist engagement"];
export const ENVIRONMENTS = ["Cloud-first (Microsoft 365 and cloud services)", "Hybrid (cloud, on-premises and legacy)", "Software development and applications", "Not sure yet"];
export const INTERESTS = [...new Set([
  "Executive briefing", ...(OFFER.enabled ? [OFFER.interest] : []),
  ...PRODUCTS.map((p) => p.name), ...PRODUCTS.map((p) => `Entry assessment: ${p.entry[0]}`),
  "PUDICA Autonomy demo", "NPDI demo", "Compare operating models", "Autonomy readiness assessment", "Hybrid readiness assessment", "Customer-hosted PUDICA requirements",
  "Proof-of-concept scoping discussion", "Partnership", "Careers enquiry", ...CAREER_INTERESTS,
  ...SERVICES.map((s) => s.name), ...PRODUCT_SOLUTIONS.map((s) => s.t),
])];
const svcLinks = (list) => list.map((s) => [s.name, `/services/${s.slug}`]);
export const MENUS = [
  { key: "products", label: "Products", to: "/products", wide: true, match: ["/products", "/5pilot-governance", "/pudica-autonomy", "/nativepilot", "/prodsecapps"], exclude: ["/products/compare"], lead: "Four products. One accountable partner.",
    groups: [
      { title: "5Pilot Governance", links: [["5Pilot overview", "/5pilot-governance"], ["The five pillars", "/5pilot-governance#pillars"], ["CISO as a Service", "/services/ciso-as-a-service"], ["Integrated risk loop", "/5pilot-governance#risk-loop"]] },
      { title: "PUDICA Autonomy", links: [["PUDICA overview", "/pudica-autonomy"], ["Remediation core", "/pudica-autonomy#remediation-core"], ["Services", "/pudica-autonomy#capabilities"], ["Validation Architecture", "/pudica-autonomy#validation-architecture"], ["Autonomy Readiness", "/pudica-autonomy#autonomy-readiness"]] },
      { title: "NativePilot Desktop Infrastructure (NPDI)", links: [["NPDI overview", "/nativepilot"], ["Managed workspace services", "/nativepilot#services"], ["NPDI vs VDI", "/nativepilot#vdi"]] },
      { title: "ProdSecApps", links: [["ProdSecApps overview", "/prodsecapps"], ["Assurance services", "/prodsecapps#services"], ["Who owns what", "/prodsecapps#ownership"]] },
    ], feature: ["Compare operating models", COMPARE_TO], emblem: "vpilot" },
  { key: "solutions", label: "Solutions", to: "/solutions", match: ["/solutions"], lead: "Start with the problem you need solved",
    groups: [
      { title: "Product-led solutions", links: [0, 1, 2, 5, 6].map((i) => [PRODUCT_SOLUTIONS[i].t, PRODUCT_SOLUTIONS[i].to]) },
      { title: "Cross-product solutions", links: [["All solutions", "/solutions"], ...[3, 4, 8, 7].map((i) => [PRODUCT_SOLUTIONS[i].t, PRODUCT_SOLUTIONS[i].to])] },
    ], feature: ["Start with an entry assessment", "/products#entry-offers"] },
  { key: "services", label: "Services", to: "/services", wide: true, match: ["/services", "/managed-security-operations"], lead: "Choose the work, then who runs it",
    groups: [
      { title: "5Pilot Governance", links: [...svcLinks(PILLARS), ["CISO as a Service", "/services/ciso-as-a-service"]] },
      { title: "PUDICA Autonomy", links: svcLinks(PUDICA_SERVICES) },
      { title: "NPDI", links: svcLinks(NATIVE_SERVICES) },
      { title: "ProdSecApps", links: [...svcLinks(APPS_SERVICES), ...svcLinks(SPECIALIST)] },
    ], feature: ["Compare engagement options", "/services#how-to-engage"] },
  { key: "resources", label: "Resources", to: "/resources", match: ["/resources"], lead: "Resources for security leaders",
    groups: [{ title: "Available now", links: [["Resources overview", "/resources"], ["5D Security Operations", "/resources/frameworks"], ["Architecture Center", "/architecture" ], ["Sample change decision", "/resources/sample-change-decision"], ["Executive assurance summary", "/resources/executive-assurance-summary"]] }],
    note: "Executive briefs, technical guides and product documentation are listed here as they are published and maintained.", feature: ["Review a sample change decision", "/resources/sample-change-decision"] },
  { key: "company", label: "Company", to: "/company", match: ["/company"], lead: "Your cybersecurity operating partner",
    groups: [{ title: "Who we are", links: [["About V Pilot", "/company"], ["Company profile 2026", "/company/profile"], ["Why V Pilot?", "/company#why"], ["Careers", "/company/careers"]] }, { title: "Get in touch", links: [["Contact", "/contact"], ["Customer support", "/support"]] }],
    feature: ["Book an executive briefing", contactTo("Executive briefing")], emblem: "vpilot" },
];
export const FOOTER_GROUPS = [
  { title: "Products", items: [["5Pilot Governance", "/5pilot-governance", true], ["PUDICA Autonomy", "/pudica-autonomy", true], ["NativePilot Desktop Infrastructure (NPDI)", "/nativepilot", true], ["ProdSecApps", "/prodsecapps", true], ["Compare operating models", COMPARE_TO]] },
  { title: "Services", items: [["Service catalogue", "/services", true], ["Managed services", "/managed-security-operations"], ["CISO as a Service", "/services/ciso-as-a-service"], ["Entry assessments", "/products#entry-offers"], ["How to engage", "/services#how-to-engage"]] },
  { title: "Company", items: [["About V Pilot", "/company"], ["Company profile 2026", "/company/profile"], ["Why V Pilot?", "/company#why", true], ["How we operate", "/#operating-model"], ["Careers", "/company/careers"], ["Contact", "/contact"]] },
  { title: "Resources", items: [["Resources", "/resources"], ["Solutions", "/solutions"], ["5D Security Operations", "/resources/frameworks"], ["Architecture Center", "/architecture" ], ["Sample Change Decision", "/resources/sample-change-decision"], ["Executive Assurance Summary", "/resources/executive-assurance-summary"], ["Customer Support", "/support"]] },
];
export const LEGAL_LINKS = [["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"], ["Cookie Policy", "/cookies"], ["Security Policy", "/security-policy"], ["Accessibility", "/accessibility"]];
