/* ==========================================================================
   VISUAL NARRATIVES · text for the native architecture visuals
   Plain ESM: the React visuals AND scripts/postbuild-seo.mjs read it, so every
   diagram label is also real, indexable page text.
   ========================================================================== */
export const AUTHORITY = ["Policy", "Risk acceptance", "Production changes", "Releases"];
export const ENGAGEMENT = ["SaaS", "Co-managed", "Fully managed", "Specialist advisory"];

export const RESPONSIBILITIES = [
  { key: "5pilot", name: "5Pilot Governance", art: "governance", tone: "gold", to: "/5pilot-governance",
    role: "Governance & risk orchestration", lines: ["Five governance disciplines", "Risk, controls and approvals"], env: "Governance records",
    headline: "Five governance disciplines. One accountable risk vision.",
    points: ["Business-level risk criteria, evaluation and treatment", "ISMS and certification readiness", "Supplier and privacy governance", "Organisation-wide AppSec policy"] },
  { key: "pudica", name: "PUDICA Autonomy", art: "infrastructure", tone: "teal", to: "/pudica-autonomy",
    role: "Threat-informed infrastructure CyberOps", lines: ["Integrated vulnerability remediation", "Validated infrastructure changes"], env: "Infrastructure configuration",
    headline: "Integrated vulnerability remediation, from finding to verified closure.",
    points: ["Actual-state evidence and threat relevance", "Isolated SecLab validation before change", "Customer-authorised, non-AI production execution", "Independent verification, or the item stays open"] },
  { key: "nativepilot", name: "NativePilot Desktop Infrastructure (NPDI)", short: "NativePilot NPDI", art: "endpoint", tone: "blue", to: "/nativepilot",
    role: "Endpoint management & ITSM", lines: ["Native endpoints and ITSM", "Compliance and support records"], env: "Managed endpoint estate",
    headline: "Managed endpoints. Governed access. Accountable IT operations.",
    points: ["Intune enrolment, compliance and patching", "Conditional Access and workspace boundaries", "Software, browser and data controls", "ITSM requests with reviewable evidence"] },
  { key: "prodsecapps", name: "ProdSecApps", art: "application", tone: "violet", to: "/prodsecapps",
    role: "Application security operations", lines: ["Application assurance", "Design, retest and release evidence"], env: "Applications & CI/CD",
    headline: "Application security beyond the scanner report.",
    points: ["Threat models and design findings", "Normalised scanner and dependency findings", "Remediation coordination and retests", "Release-security evidence and runtime review"] },
];
export const RESPONSIBILITY_NOTE = "Optional authorised evidence references. Never execution authority.";

export const REMEDIATION = {
  domains: ["Compliance-state impact", "Infrastructure & perimeter", "Application treatment coordination"],
  core: "Integrated Vulnerability Remediation",
  services: [
    ["Compliance Management", "Baseline and configuration impact"],
    ["Integrated SIEM Monitoring", "Simulated detection tests"],
    ["Autonomous Incident Response", "Playbook rehearsal"],
    ["NextGen Resilience Management", "Isolated active-active rehearsal, not a production SLA"],
  ],
  pipeline: [
    { t: "SenseScan", d: "Actual state", kind: "evidence" },
    { t: "Threat relevance", d: "GoldenVault / CaBC evidence", kind: "evidence" },
    { t: "SecLab", d: "Isolated validation", kind: "sim" },
    { t: "Customer authorisation", d: "Approval / ARP", kind: "gate" },
    { t: "Non-AI executor", d: "Approved change only", kind: "prod" },
    { t: "Independent verification", d: "Closed, or open with an owner", kind: "prod" },
  ],
};

export const PUDICA_WORKFLOW = {
  steps: [
    { n: 1, t: "SenseScan", d: "Authorised actual-state acquisition.", icon: "radar" },
    { n: 2, t: "Baselines & threat context", d: "Relevance against approved baselines.", icon: "layers" },
    { n: 3, t: "GoldenVault / CaBC", d: "Configuration evidence, not business-data backup.", icon: "vault" },
    { n: 4, t: "Isolated SecLab", d: "Candidate treatment tested in isolation.", icon: "flask", kind: "sim" },
    { n: 5, t: "ACR / ARC + ARP", d: "Change record, rollback and response plan prepared.", icon: "box" },
    { n: 6, t: "Customer approval", d: "Your designated authority decides.", icon: "users", kind: "gate" },
    { n: 7, t: "Non-AI execution", d: "A separately controlled executor applies only what was approved.", icon: "gear", kind: "prod" },
    { n: 8, t: "Independent verification", d: "Retest confirms closure, or the item stays open.", icon: "shield", kind: "prod" },
  ],
  loop: ["Proactive", "Reactive", "Recover", "Learn"],
  productionNote: "No AI production credentials",
  claim: "Target design · not a deployment claim",
};

export const NPDI_VS_VDI = {
  tenant: "Customer tenant / scoped administration",
  services: [["Intune", "Policy & compliance"], ["Entra", "Identity & Conditional Access"], ["NPDI", "ITSM & service records"]],
  up: "Device posture & managed telemetry", down: "Approved policies",
  endpoint: "Native endpoints: applications execute locally",
  privacy: "Privacy review: minimum data, retention, residency, access rights",
  vdiHost: "Hosted desktop / session hosts", vdiNote: "Desktop executes remotely",
  choose: "Choose by workload, not by a universal replacement claim",
};

export const NPDI_WORKFLOW = [
  { t: "Enrol", d: "Devices join the managed estate.", icon: "laptopPlus" },
  { t: "Configure", d: "Approved policy is assigned.", icon: "sliders" },
  { t: "Verify compliance", d: "Enforced state is checked on the device.", icon: "shield" },
  { t: "Control access", d: "Conditional Access uses identity and device signals.", icon: "lock" },
  { t: "Patch & support", d: "Software, patching and ITSM requests run to SLA.", icon: "refresh" },
  { t: "Report evidence", d: "Service records show what changed and who approved it.", icon: "doc" },
];

export const FIVE_PILLARS = {
  pillars: [
    { t: "Risk & Threat Intelligence", full: "Enterprise Risk & Threat Intelligence", icon: "shieldChart" },
    { t: "ISMS & Compliance", full: "ISMS, Compliance & Certification Readiness", icon: "checklist" },
    { t: "Supply Chain Assurance", full: "Third-Party & Supply Chain Assurance", icon: "network" },
    { t: "Privacy, Data & AI", full: "Privacy, Data & AI Governance", icon: "chipLock" },
    { t: "Application Security Governance", full: "Application Security Governance", icon: "codeShield" },
  ],
  band: "CISO as a Service: cross-pillar leadership, outside the five pillars",
};

export const APPSEC_LIFECYCLE = {
  phases: ["Design & Build", "Assure & Release", "Operate & Improve"],
  steps: [
    { n: 1, t: "Threat model", d: "Architecture and threats before code.", phase: 0, icon: "tree" },
    { n: 2, t: "Scan & assess", d: "SAST, SCA, DAST and secrets as applicable.", phase: 1, icon: "codeSearch" },
    { n: 3, t: "Developer fixes", d: "Your developers own source-code corrections.", phase: 0, icon: "codeCycle" },
    { n: 4, t: "Retest", d: "Fixes are verified, not assumed.", phase: 1, icon: "clipboard" },
    { n: 5, t: "Release evidence", d: "Evidence against your 5Pilot release criteria.", phase: 1, icon: "certificate" },
    { n: 6, t: "Runtime assurance", d: "WAF and runtime review feed the next design.", phase: 2, icon: "monitor" },
  ],
  footer: "Your release authority approves deployment. 5Pilot owns the policy.",
};

export const VISUAL_TEXT = {
  responsibilities: { title: "V Pilot: four independent operating responsibilities",
    caption: "Four independently selectable products under your authority. Evidence references between them are optional and never carry execution authority.",
    long: `Your leadership keeps authority over ${AUTHORITY.join(", ").toLowerCase()}. ` + RESPONSIBILITIES.map((r) => `${r.name}: ${r.lines.join("; ").toLowerCase()}. Source of truth: ${r.env.toLowerCase()}.`).join(" ") + ` Engagement: ${ENGAGEMENT.join(", ")}.` },
  remediation: { title: "PUDICA Autonomy: Integrated Vulnerability Remediation",
    caption: "Three treatment domains feed one remediation core. Four extending services give feedback. Simulation is dashed, your approval is gold.",
    long: `${REMEDIATION.domains.join(", ")} feed ${REMEDIATION.core}. Extending services: ${REMEDIATION.services.map((s) => `${s[0]} (${s[1].toLowerCase()})`).join(", ")}. Lifecycle: ${REMEDIATION.pipeline.map((p) => `${p.t} (${p.d.toLowerCase()})`).join(", then ")}.` },
  workflow: { title: "PUDICA Autonomy: target workflow",
    caption: "Eight stages from actual-state evidence to independent verification. Production stages run without AI production credentials. Target design, not a deployment claim.",
    long: PUDICA_WORKFLOW.steps.map((s) => `${s.n}. ${s.t}: ${s.d}`).join(" ") + ` The cycle repeats: ${PUDICA_WORKFLOW.loop.join(", ")}.` },
  npdiVdi: { title: "NPDI native endpoint operations compared with hosted VDI",
    caption: "Applications run on the managed device; Microsoft services evaluate policy and access; NPDI keeps the service records. Hosted VDI runs the desktop remotely.",
    long: `Inside the ${NPDI_VS_VDI.tenant.toLowerCase()}: ${NPDI_VS_VDI.services.map((s) => `${s[0]} for ${s[1].toLowerCase()}`).join(", ")}. ${NPDI_VS_VDI.up} flow up; ${NPDI_VS_VDI.down.toLowerCase()} flow down. ${NPDI_VS_VDI.endpoint}. ${NPDI_VS_VDI.privacy}. Hosted VDI: ${NPDI_VS_VDI.vdiNote.toLowerCase()} on session hosts. ${NPDI_VS_VDI.choose}.` },
  npdiFlow: { title: "NPDI: endpoint and identity workflow", caption: "Six governed stages, from enrolment to evidence.",
    long: NPDI_WORKFLOW.map((s, k) => `${k + 1}. ${s.t}: ${s.d}`).join(" ") },
  pillars: { title: "5Pilot Governance: five disciplines", caption: "Five governance disciplines with CISO as a Service as separate cross-pillar leadership.",
    long: FIVE_PILLARS.pillars.map((p) => p.full).join(", ") + `. ${FIVE_PILLARS.band}.` },
  appsec: { title: "ProdSecApps: application assurance lifecycle",
    caption: "Six stages across Design & Build, Assure & Release and Operate & Improve. Developers fix code; you authorise release.",
    long: APPSEC_LIFECYCLE.steps.map((s) => `${s.n}. ${s.t} (${APPSEC_LIFECYCLE.phases[s.phase]}): ${s.d}`).join(" ") + ` ${APPSEC_LIFECYCLE.footer}` },
};
