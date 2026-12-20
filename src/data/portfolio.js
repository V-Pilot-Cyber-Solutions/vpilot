/* ==========================================================================
   PORTFOLIO · four independently purchasable products under the V Pilot masterbrand
   Single source for product names, roles, boundaries, logos, routes and entry offers.
   ========================================================================== */
export const PORTFOLIO_PROMISE = "Four independently selectable products. Accountable work, customer-controlled decisions.";

export const PRODUCTS = [
  {
    key: "5pilot", group: "govern", name: "5Pilot Governance", short: "5Pilot", tone: "gold", icon: "chart",
    logo: "5pilot-logo.png", mark: "5pilot-mark.png", route: "/5pilot-governance", domain: "5pilot.com",
    role: "Governance & risk orchestration",
    tagline: "Five governance disciplines. One accountable risk vision.",
    outcome: "Understand enterprise risk and operate accountable governance.",
    boundary: "Organisational governance, not technical AppSec scanning or infrastructure operations.",
    lead: "5Pilot Governance is the enterprise risk and governance SaaS platform and its managed-services portfolio. Five buyer-recognisable disciplines connect business risk, compliance, suppliers, privacy and application-security policy to owned decisions. CISO as a Service is available separately as cross-pillar leadership.",
    owns: ["Business-level risk criteria, evaluation and treatment", "ISMS and certification readiness", "Supplier and privacy governance", "Organisation-wide AppSec policy"],
    entry: ["Enterprise Risk & ISMS Baseline", "Current state, ownership, gaps and a treatment roadmap."],
  },
  {
    key: "pudica", group: "pudica", name: "PUDICA Autonomy", short: "PUDICA", tone: "green", icon: "shieldcheck",
    logo: "pudica-pentagon.png", mark: "pudica-pentagon.png", route: "/pudica-autonomy", domain: "pudica.io",
    role: "Threat-informed infrastructure CyberOps",
    tagline: "Integrated vulnerability remediation, from finding to verified closure.",
    outcome: "Close infrastructure and application-layer exposure with evidence.",
    boundary: "Infrastructure controls, not employee Intune administration or business risk acceptance.",
    lead: "PUDICA Autonomy is V Pilot\'s infrastructure CyberOps platform, built around one core: Integrated Vulnerability Remediation. It brings the compliance-state impact of configuration, infrastructure and perimeter configuration remediation, and application-layer remediation into one governed workflow, validated in isolation and executed only with your authorisation. Compliance Management, Integrated SIEM Monitoring, Autonomous Incident Response and NextGen Resilience Management extend that core.",
    owns: ["Integrated vulnerability remediation (core)", "Configuration, perimeter and application-layer treatment", "Threat-informed detection and response", "Recovery and continuity testing"],
    entry: ["Configuration & Threat Exposure Assessment", "Representative configuration, relevant threats and one bounded validation case."],
  },
  {
    key: "nativepilot", group: "native", name: "NativePilot Desktop Infrastructure (NPDI)", short: "NPDI", tone: "blue", icon: "laptop",
    logo: "nativepilot-logo.png", mark: "nativepilot-mark.png", route: "/nativepilot", domain: "prodsecops.com",
    role: "Endpoint management & ITSM",
    tagline: "Managed endpoints. Governed access. Accountable IT operations.",
    outcome: "Operate secure endpoints, identity and managed workspaces.",
    boundary: "Endpoint policy administration, not infrastructure SOC ownership.",
    lead: "NativePilot Desktop Infrastructure (NPDI) is a Microsoft-focused endpoint, identity and ITSM operating model. It governs native employee workspaces for cloud-first and hybrid organisations: enrolment, compliance, access, software, browser and data controls, and everyday IT support, with evidence of enforced state.",
    owns: ["Intune enrolment, compliance and patching", "Conditional Access and workspace boundaries", "Software, browser and data controls where licensed", "IT support and ITSM"],
    entry: ["Managed Workspace Assessment", "Enrolment, access, device posture, policy and ITSM readiness."],
  },
  {
    key: "prodsecapps", group: "apps", name: "ProdSecApps", short: "ProdSecApps", tone: "violet", icon: "code",
    mark: null, route: "/prodsecapps", domain: "prodsecapps.com",
    role: "Application security operations",
    tagline: "Application security beyond the scanner report.",
    outcome: "Coordinate application assurance from design through runtime.",
    boundary: "Technical assurance, not code ownership or formal release approval.",
    lead: "ProdSecApps is independently purchasable application-security assurance: architecture and threat modelling, supported SAST, DAST, SCA and CI/CD findings, developer remediation coordination, release-security evidence, WAF and runtime assurance, and independent penetration-test coordination.",
    owns: ["Threat models and design findings", "Normalised scanner and dependency findings", "Remediation coordination and retests", "Release-security evidence and runtime review"],
    entry: ["Application Assurance Assessment", "Architecture, scanner findings, developer ownership and release evidence."],
  },
];
export const productBy = (k) => PRODUCTS.find((p) => p.key === k || p.group === k);

export const PRINCIPLES = [
  { icon: "search", t: "Evidence before inference", d: "Assess the observed state and the provenance of every finding." },
  { icon: "chart", t: "Risk before indiscriminate change", d: "Use applicable obligations, threat context and business consequence." },
  { icon: "gate", t: "Authorisation before consequential execution", d: "Separate analysis from customer-governed action." },
  { icon: "check", t: "Verification before closure", d: "Preserve the retest, service-health evidence and any unresolved disposition." },
];

export const AUTHORITY = [
  ["Customer leadership", "Policies, material business-risk decisions, production change authority and application releases."],
  ["V Pilot specialists", "Contracted operational and advisory work, evidence preparation and escalation."],
  ["Developers", "Application source-code changes and technical implementation."],
  ["Independent assessors", "Independent audit, penetration-test and certification conclusions."],
];

export const PRODUCT_BOUNDARIES = PRODUCTS.map((p) => [p.name, p.outcome, p.boundary]);

/* Integrated risk loop: technical signals inform governance; governance decisions drive operations. */
export const RISK_LOOP = [
  { icon: "database", kinds: ["pudica", "nativepilot", "prodsecapps"], t: "Operational signal", d: "PUDICA, NPDI or ProdSecApps records a finding, drift, incident or exception with evidence." },
  { icon: "chart", kinds: ["5pilot"], t: "Risk assessment", d: "5Pilot assesses it against the organisation's approved risk criteria and business context." },
  { icon: "gate", t: "Owner decision", d: "The accountable owner decides: treat, accept with expiry, or close with a documented reason.", gate: true },
  { icon: "gear", kinds: ["pudica", "nativepilot", "prodsecapps"], t: "Governed operation", d: "The relevant product carries out the approved treatment within delegated authority." },
  { icon: "check", kinds: ["5pilot"], t: "Verified outcome", d: "Verification evidence returns to the risk record. Residual risk stays visible." },
];

/* Product-specific entry offers shown on Solutions and Services. */
export const ENTRY_OFFERS = PRODUCTS.map((p) => ({ product: p, name: p.entry[0], d: p.entry[1] }));
