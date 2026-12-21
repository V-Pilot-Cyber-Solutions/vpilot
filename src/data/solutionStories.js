/* ==========================================================================
   SOLUTION STORIES · problem-led pages adopting the approved blueprint
   Plain ESM (no JSX) so scripts/postbuild-seo.mjs can build static bodies.
   Claims are labelled: Available · Pilot · Conceptual · Simulation.
   ========================================================================== */
import { ENDPOINT_BOUNDARY_COLS, ENDPOINT_BOUNDARY_LEAD, ENDPOINT_BOUNDARY_ROWS, ENDPOINT_BOUNDARY_RULES } from "./boundaries.js";

export const STATUS = {
  available: { label: "Available", note: "Generally available for supported environments." },
  pilot: { label: "Pilot", note: "Operating with selected customers under agreed scope." },
  conceptual: { label: "Conceptual target architecture", note: "Describes the intended design. Supported platforms, connectors and scope are confirmed per engagement." },
  simulation: { label: "Simulation", note: "A controlled rehearsal. It is not evidence of production performance." },
};

export const SOLUTION_FAMILIES = [
  { key: "risk", kinds: ["5pilot"], title: "Enterprise Cyber Risk & Assurance", primary: "5Pilot Governance", supporting: "GRCaaS, CISOaaS, ISMS, privacy, supplier and AppSec governance", to: "/solutions/governance-appsec", ask: "Which risks matter, who owns them and what evidence supports the decision?" },
  { key: "remediation", kinds: ["pudica"], title: "Integrated Vulnerability Remediation", primary: "PUDICA Autonomy", supporting: "Compliance, SIEM, incident response and resilience", to: "/solutions/simulated-cyberops", ask: "Which exposure matters, what is safe to change and was it verified?" },
  { key: "workspace", kinds: ["nativepilot"], title: "Secure Native Workspace", primary: "NativePilot Desktop Infrastructure (NPDI)", supporting: "Endpoint, identity and ITSM operations", to: "/solutions/secure-native-workspace", ask: "Can this workload run safely on a managed native device?" },
  { key: "appsec", kinds: ["5pilot", "prodsecapps"], title: "Application Security & Secure Delivery", primary: "ProdSecApps", supporting: "5Pilot AppSec Governance and eligible PUDICA runtime treatment", to: "/solutions/application-trust", ask: "Is this release secure enough, and who decided?" },
  { key: "integrated", kinds: ["5pilot", "pudica", "nativepilot", "prodsecapps"], title: "Integrated CyberOps Assurance", primary: "A selectable combination", supporting: "Authorised evidence exchange and customer-controlled decisions", to: "/architecture", ask: "How do governance, operations and evidence connect without a mandatory bundle?" },
];

const REFS = {
  intuneCA: ["Microsoft Learn: Conditional Access with Intune compliance policies", "https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/overview"],
  avd: ["Microsoft Learn: What is Azure Virtual Desktop?", "https://learn.microsoft.com/en-us/azure/virtual-desktop/overview"],
  zt: ["NIST SP 800-207: Zero Trust Architecture", "https://csrc.nist.gov/pubs/sp/800/207/final"],
  intuneData: ["Microsoft Learn: Intune data storage and processing", "https://learn.microsoft.com/en-us/intune/privacy/data-handling/data-storage-processing"],
  iso: ["ISO/IEC 27001 overview (ISO)", "https://www.iso.org/standard/27001"],
  sentinel: ["Microsoft Learn: Threat detection in Microsoft Sentinel", "https://learn.microsoft.com/en-us/azure/sentinel/threat-detection"],
  attack: ["MITRE ATT&CK: Adversary emulation plans", "https://attack.mitre.org/resources/adversary-emulation-plans/"],
  ir: ["NIST SP 800-61 Rev. 3: Incident response and risk management", "https://csrc.nist.gov/pubs/sp/800/61/r3/final"],
  asr: ["Microsoft Learn: Azure Site Recovery test failover", "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-test-failover-to-azure"],
  samm: ["OWASP SAMM", "https://owasp.org/projects/samm"],
};

/* Figures render as native visuals (components/visuals); text here is the caption and reading order. */
export const FIGURES = {
  npdi: { visual: "npdiVdi", status: "conceptual",
    caption: "Figure 1. Proposed NPDI operating architecture compared with hosted VDI. Conceptual design, not a verified deployment or a completed privacy assessment.",
    reading: ["Native endpoint: applications execute locally on the managed device.", "Cloud-management services: Intune evaluates policy and compliance.", "Identity and access: Entra applies Conditional Access using identity and device signals.", "ITSM evidence: NPDI keeps requests, changes and service records.", "Privacy boundary: minimum data, retention, residency and access rights are reviewed.", "VDI comparison: a hosted desktop executes remotely on session hosts."] },
  pudica: { visual: "remediation", status: "simulation",
    caption: "Figure 2. Proposed PUDICA architecture connecting remediation, simulated detection validation, governed response and resilience rehearsal. Simulation evidence is not a statement of verified production performance.",
    reading: ["Three treatment domains: compliance-state impact, infrastructure and perimeter, application treatment coordination.", "Actual-state evidence: SenseScan, threat relevance and GoldenVault configuration evidence.", "Isolated validation: SecLab, dashed because it is a simulation boundary.", "Authorisation: your designated approver, shown in gold.", "Non-AI production execution, then independent verification.", "Supporting services give feedback: compliance, monitoring, response and resilience."] },
  portfolio: { visual: "responsibilities", status: "conceptual",
    caption: "Figure 3. Proposed V Pilot solutions architecture. Four independent products support different responsibilities, with optional authorised evidence exchange and customer-controlled material decisions.",
    reading: ["Customer authority: policy, risk acceptance, production changes and releases.", "Four product responsibilities: 5Pilot, PUDICA, NPDI and ProdSecApps.", "Managed environments: governance records, infrastructure configuration, endpoint estate, applications and CI/CD.", "Optional evidence relationships: references only, never execution authority.", "Engagement options: SaaS, co-managed, fully managed and specialist advisory."] },
};

export const SOLUTION_STORIES = {
  "secure-native-workspace": {
    slug: "secure-native-workspace", tone: "blue", kinds: ["nativepilot"], status: "conceptual", interest: "NPDI workspace assessment",
    seoTitle: "Secure Native Workspaces | NPDI vs VDI | V Pilot",
    seoDesc: "NativePilot Desktop Infrastructure (NPDI): serverless-oriented, zero-trust-informed native endpoint operations and a qualified alternative to VDI for suitable workloads.",
    name: "Secure Native Workspace", eyebrow: "Solution · NativePilot Desktop Infrastructure (NPDI)",
    h1: "Secure Native Workspaces Without Unnecessary Desktop Infrastructure.",
    lead: "Cloud-managed controls. Native endpoint execution. Accountable IT operations. NPDI is designed for organisations whose employee workloads can run securely on managed native devices.",
    glance: ["Applications run on the managed device.", "Supported Microsoft services evaluate policy, device state and access.", "NPDI keeps the service records and the evidence."],
    sections: [
      { id: "serverless", tone: "light", eyebrow: "What serverless-oriented means", title: "Fewer servers for you to run. Not no servers.",
        paras: [
          "NPDI's proposed operating model coordinates supported endpoint-management, identity, application-access and IT-service capabilities around your approved requirements, rather than introducing hosted virtual desktops by default.",
          "A serverless-oriented management approach means reducing the customer-managed server infrastructure inside the agreed workspace scope. It does not mean that cloud services have no underlying servers, or that all endpoint processing happens on the device.",
          "Zero trust is an architectural approach, not a guarantee. NIST SP 800-207 describes it as removing implicit trust based only on network location or asset ownership, and making authentication and authorisation discrete functions before a session starts.",
        ], refs: ["zt", "intuneCA"] },
      { id: "responsibilities", tone: "cloud", eyebrow: "Four architectural responsibilities", title: "Who does what, and where it happens.",
        points: [
          { t: "Native execution", d: "Supported employee applications run on managed endpoints." },
          { t: "Cloud-managed policy", d: "Supported Microsoft management and identity services evaluate policy, device state and access conditions. Microsoft documents that Intune compliance information can be used by Entra Conditional Access, subject to supported configuration and licensing." },
          { t: "Privacy-conscious administration", d: "The workflow is designed around necessary information, restricted access, approved retention and documented handling." },
          { t: "Accountable ITSM", d: "Onboarding, changes, incidents, patching and service requests link to named ownership and verification evidence." },
        ], refs: ["intuneCA"] },
      { id: "architecture", tone: "navy", figure: "npdi", eyebrow: "Architecture", title: "Native endpoint model beside the hosted VDI model.", lead: "The illustration separates native execution, Microsoft services and NPDI's operating responsibilities. Microsoft's cloud services are Microsoft's, not NPDI-owned infrastructure." },
      { id: "workflow", tone: "light", visual: "npdiFlow", eyebrow: "Endpoint and identity workflow", title: "Six governed stages, from enrolment to evidence." },
      { id: "npdi-vs-vdi", tone: "cloud", eyebrow: "Decision guide", title: "NPDI versus VDI, by workload.",
        lead: "NPDI is a qualified alternative to VDI for suitable workloads, not a universal replacement. Azure Virtual Desktop, for example, is a separate desktop and app virtualisation service that runs on Azure.",
        table: { title: "NPDI native endpoint compared with VDI", cols: ["Consideration", "NPDI native endpoint", "VDI"], rows: [
          ["Application execution", "Usually on the managed device", "Hosted session environment"],
          ["Management focus", "Device and ITSM lifecycle", "Desktop and session hosting"],
          ["Data locality", "Depends on the application and configuration", "Depends on the hosted environment"],
          ["Offline working", "Possible for suitable local workloads", "Remote access depends on connectivity"],
          ["Infrastructure", "No customer-managed VDI core needed for suitable scope", "Hosted desktop infrastructure required"],
          ["Isolation", "Endpoint and application controls", "Centralised hosting and session controls"],
          ["Best suited", "Suitable cloud-first, native workloads", "Central execution or isolation requirements"],
        ] }, refs: ["avd"] },
      { id: "iso-5pilot", tone: "light", eyebrow: "Standards and governance", title: "Informed by ISO/IEC 27001. Governed by 5Pilot.",
        paras: [
          "NPDI's operating practices can support organisational information-security requirements informed by ISO/IEC 27001:2022, including access accountability, endpoint configuration, change management, operational evidence and risk treatment.",
          "5Pilot Governance provides the matching organisational context: risk criteria, policies, control ownership and exceptions. 5Pilot Application Security Governance sets the assurance expectations for the applications that run on the workspace.",
          "NPDI supplies operational evidence. It does not certify anything, and it does not imply certification for you or for V Pilot.",
        ], refs: ["iso"] },
      { id: "privacy", tone: "cloud", eyebrow: "Privacy assurance", title: "What we document in every engagement.",
        lead: "We do not make absolute claims such as \"your personal data never leaves the endpoint\". Microsoft's own documentation says Intune data location depends on tenant geography and has stated exceptions. Instead, we write down:",
        points: [
          { t: "Data collected from devices", d: "Which signals, from which devices, for which purpose." },
          { t: "Who processes it", d: "Which provider holds it, and in which service geography." },
          { t: "Purpose and lawful basis", d: "Why it is collected, in line with the customer's own privacy decisions." },
          { t: "Storage and retention", d: "How long it is kept and how it is deleted." },
          { t: "Administrative access", d: "Who can see it, under which roles and approvals." },
          { t: "Customer-controlled policies and limits", d: "What you configure, and the geographic and contractual limits that apply." },
        ], refs: ["intuneData"] },
      { id: "endpoint-boundary", tone: "light", eyebrow: "NPDI · PUDICA · zPilot Cloud", title: "One owner for every employee device.", lead: ENDPOINT_BOUNDARY_LEAD,
        table: { title: "Who operates what on the endpoint estate", cols: ENDPOINT_BOUNDARY_COLS, rows: ENDPOINT_BOUNDARY_ROWS }, rules: ENDPOINT_BOUNDARY_RULES },
      { id: "faq", tone: "cloud", eyebrow: "Questions", title: "Straight answers.",
        faq: [
          ["Is NPDI a VDI replacement?", "It is a qualified alternative for suitable workloads, not a universal replacement. Where processing must stay remote, applications cannot run on supported endpoints or isolation is required, VDI or another hosted environment remains appropriate."],
          ["Does serverless mean there is no infrastructure?", "No. It describes a reduction in customer-managed server responsibilities within the agreed scope. Cloud infrastructure, processing and retention still exist, and are defined in your agreement."],
          ["Does NPDI provide ISO/IEC 27001 certification?", "No. NPDI provides operational evidence that supports your assurance activities. Certification decisions belong to independent bodies."],
          ["Is zPilot Cloud a different product?", "No. It is a delivery model for NPDI with a serverless-oriented operating core. Choosing it changes how NPDI is hosted and operated, not what NPDI does or who approves changes."],
        ] },
    ],
    cta: { title: "Assess your native workspace architecture.", lead: "Bring your device estate, licences and the workloads you are unsure about. We will show what can run natively, what needs isolation and what evidence you would receive.", primary: "Assess Workspace Suitability" },
    related: [["/nativepilot", "NativePilot Desktop Infrastructure"], ["/services/zero-trust-workspace", "Identity & Zero-Trust Workspace"], ["/services/endpoint-intune-operations", "Endpoint & Intune Operations"], ["/5pilot-governance", "5Pilot Governance"]],
  },

  "simulated-cyberops": {
    slug: "simulated-cyberops", tone: "green", kinds: ["pudica"], status: "simulation", interest: "PUDICA simulated CyberOps",
    seoTitle: "Simulated CyberOps & Vulnerability Remediation | V Pilot",
    seoDesc: "PUDICA Autonomy: Integrated Vulnerability Remediation, with simulated detection validation, governed incident response and isolated resilience rehearsal. Customer authorisation at every material step.",
    name: "Simulated CyberOps", eyebrow: "Solution · PUDICA Autonomy",
    h1: "Remediate Relevant Exposure. Rehearse the Response. Validate Recovery Readiness.",
    lead: "PUDICA's core service remains Integrated Vulnerability Remediation. Four independently selectable services use the same evidence to strengthen compliance, detection coverage, response preparedness and recovery readiness.",
    glance: ["Remediation is the core. Simulation is how we test around it.", "A passing simulation is evidence for a decision, never permission.", "You authorise material production change."],
    sections: [
      { id: "core", tone: "light", eyebrow: "The core stays the core", title: "Vulnerability treatment first. Everything else extends it.",
        paras: [
          "Infrastructure security works better when vulnerability treatment, detection engineering, incident response and resilience planning share the same technical context.",
          "PUDICA's operating architecture starts with observed configuration evidence, then applies threat relevance, business impact, approved requirements and clear treatment ownership. Eligible changes are validated in isolation before they reach customer authorisation and controlled production execution.",
          "The four supporting services are additional capabilities. They are not replacements for vulnerability treatment, and none is required to make another useful.",
        ] },
      { id: "scenario", tone: "navy", eyebrow: "One representative scenario", title: "A middleware vulnerability on a business-critical application.",
        lead: "A security assessment identifies a relevant vulnerability in middleware that a business-critical application depends on. Five stages take it from finding to verified closure.",
        timeline: [
          { k: "01", t: "Understand exposure", d: "SenseScan acquires authorised configuration evidence. The finding is tied to the affected asset, software version, approved baseline and technical context.", tag: "Evidence" },
          { k: "02", t: "Evaluate treatment", d: "PUDICA evaluates eligible infrastructure remediation, compliance-state impact and operational dependencies. Application-specific findings go to ProdSecApps and the developers who own the code.", tag: "Analysis" },
          { k: "03", t: "Validate safely", d: "SecLab evaluates supported treatment scenarios in isolation. A successful simulation is evidence supporting a decision, not authorisation to change production.", tag: "Simulation" },
          { k: "04", t: "Govern execution", d: "Your designated authority approves the change or an authorised execution policy. A separately controlled, non-AI path performs eligible production actions.", tag: "Your approval", gate: true },
          { k: "05", t: "Verify", d: "Technical retesting determines whether the finding is resolved. Anything unverified or remaining stays open with an accountable owner.", tag: "Verification" },
        ] },
      { id: "services", tone: "cloud", eyebrow: "How the four services contribute", title: "Four services. Each can be bought alone.",
        table: { title: "Extending services and the evidence they produce", cols: ["Service", "Proposed contribution", "Appropriate evidence"], rows: [
          ["Compliance Management", "Baseline and configuration impact", "Deviation and retest records"],
          ["Integrated SIEM Monitoring", "Detection scenario validation", "Simulated event, rule and alert results"],
          ["Autonomous Incident Response", "Controlled playbook rehearsal", "Approval, containment and exercise records"],
          ["NextGen Resilience Management", "Recovery and failover simulation", "Restoration findings, measured objectives and gaps"],
        ] }, refs: ["sentinel", "attack", "ir"] },
      { id: "architecture", tone: "navy", figure: "pudica", eyebrow: "Architecture", title: "Simulation boundary, approval gate, production path.", lead: "Evidence flows pause at the authorisation boundary. Simulated stages are dashed and labelled. Production stages are solid." },
      { id: "workflow", tone: "light", visual: "workflow", eyebrow: "Target workflow", title: "Eight stages. AI never holds production credentials." },
      { id: "siem", tone: "cloud", eyebrow: "Integrated SIEM Monitoring · simulated", title: "Validate detection scenarios before relying on them.",
        paras: [
          "Integrated SIEM Monitoring is positioned around relevant threat scenarios, supported telemetry, detection engineering and operational investigation.",
          "Where a supported simulation environment is available, representative events can be run against candidate detection rules to find missed signals, incorrect correlation and investigation gaps. The deliverable is a documented assessment of detection behaviour within the tested scenario.",
        ], callout: ["What a simulation does not prove", "A simulated detection is not proof that every real-world attack will be detected."], refs: ["sentinel", "attack"] },
      { id: "response", tone: "light", eyebrow: "Autonomous Incident Response · governed", title: "Rehearse the response. Govern the action.",
        paras: [
          "Autonomous Incident Response means automation inside established authorisation boundaries. The service connects incident triggers, investigation context, validated playbooks, escalation responsibilities and accountable decisions.",
          "Response scenarios are rehearsed before eligible actions are allowed in production. Material containment stays subject to your approved authority, and exceptions and irreversible decisions are escalated.",
        ], refs: ["ir"] },
      { id: "resilience", tone: "cloud", eyebrow: "NextGen Resilience Management · simulated", title: "Test continuity assumptions before the business depends on them.",
        paras: [
          "NextGen Resilience Management helps organisations examine whether critical services can keep running or recover under defined failure scenarios.",
          "The proposed architecture supports controlled simulation of primary and secondary service paths, configuration reconstruction, data restoration, dependency availability and authorised failover behaviour. Where an active-active design is appropriate, an isolated rehearsal can test how that design behaves under selected conditions.",
          "A successful rehearsal does not show that production is active-active, continuously available or guaranteed to meet recovery objectives. Microsoft documents disaster-recovery test failovers that validate recovery strategy while the test stays isolated from production.",
        ],
        ladder: [
          { t: "Simulation", d: "A controlled representation of a failure scenario.", no: "Does not prove production behaviour.", mode: "sim" },
          { t: "Rehearsal", d: "Execution of an approved recovery procedure inside a defined test scope.", no: "Does not prove it works at production scale.", mode: "sim" },
          { t: "Production active-active", d: "A separately engineered workload architecture.", no: "Is not created by a rehearsal.", mode: "prod" },
          { t: "Verified recovery result", d: "Observed restoration evidence under documented conditions.", no: "Applies only to those conditions.", mode: "prod" },
          { t: "RTO / RPO commitment", d: "A contractually or operationally approved recovery objective.", no: "Is never inferred from a simulation.", mode: "prod" },
        ], refs: ["asr"] },
      { id: "decisions", tone: "navy", eyebrow: "Who decides", title: "PUDICA operates inside your authority.",
        points: [
          { t: "5Pilot Governance", d: "Sets risk criteria and records the risk decision." },
          { t: "ProdSecApps", d: "Coordinates technical application assurance. Developers fix code." },
          { t: "Your designated approver", d: "Authorises material production change and accepts residual risk." },
          { t: "Independent verification", d: "Confirms the outcome. Unresolved items stay open." },
        ] },
    ],
    cta: { title: "Assess your recovery readiness.", lead: "Bring one business-critical exposure or service. We will show how it would be remediated, rehearsed and verified, and where your approval sits.", primary: "Assess Recovery Readiness" },
    related: [["/services/pudica-remediate", "Integrated Vulnerability Remediation"], ["/services/pudica-siem", "Integrated SIEM Monitoring"], ["/services/pudica-respond", "Autonomous Incident Response"], ["/services/pudica-recover", "NextGen Resilience Management"]],
  },

  "governance-appsec": {
    slug: "governance-appsec", tone: "gold", kinds: ["5pilot", "prodsecapps"], status: "available", interest: "5Pilot Governance",
    seoTitle: "Governance & AppSec Governance Solution | 5Pilot | V Pilot",
    seoDesc: "5Pilot Governance connects enterprise risk, ISMS readiness, supplier, privacy and application-security governance with technical evidence from the products you choose.",
    name: "Governance and Application Security Governance", eyebrow: "Solution · 5Pilot Governance",
    h1: "Governance That Connects Requirements With Technical Evidence.",
    lead: "5Pilot sets the organisational context for infrastructure, workspace and application-security work. Technical products supply the evidence. Your leadership makes the decision.",
    glance: ["Exactly five governance disciplines.", "CISO as a Service is separate.", "Developers fix code. You authorise releases."],
    sections: [
      { id: "disciplines", tone: "light", visual: "pillars", eyebrow: "Five disciplines", title: "One accountable risk vision.",
        points: [
          { t: "Enterprise Risk & Threat Intelligence", d: "Business-relevant cyber risk, threats and treatment ownership." },
          { t: "ISMS, Compliance & Certification Readiness", d: "Management-system responsibilities, evidence and corrective actions." },
          { t: "Third-Party & Supply Chain Assurance", d: "Governing the security reliance on suppliers and providers." },
          { t: "Privacy, Data & AI Governance", d: "Accountable requirements for information processing and approved AI use." },
          { t: "Application Security Governance", d: "Classification, required testing, release criteria and exceptions for every application." },
        ], callout: ["Separate from the five", "CISO as a Service is independently selectable executive leadership. It is not a sixth discipline."] },
      { id: "appsec", tone: "cloud", visual: "appsec", eyebrow: "Application Security Governance", title: "Set the rules once. Hold every application to them.",
        paras: [
          "Establish the application-security requirements your organisation expects across secure design, development, testing, deployment and ongoing operation.",
          "5Pilot supports policy, risk ownership, assurance criteria, exceptions and management decisions. ProdSecApps coordinates technical assurance and evidence against those criteria. Developers remain responsible for source-code corrections, and your release authority approves deployment.",
        ], refs: ["samm"] },
      { id: "ownership", tone: "light", eyebrow: "Who owns what", title: "Five responsibilities, five clear owners.",
        table: { title: "Application security responsibilities", cols: ["Responsibility", "Owner", "What it produces"], rows: [
          ["Organisation-wide AppSec requirements", "5Pilot Governance", "Policy, classification, release criteria, exception register"],
          ["Technical application assurance", "ProdSecApps", "Threat models, normalised findings, retests, release evidence"],
          ["Eligible infrastructure and runtime treatment", "PUDICA Autonomy (if contracted)", "Validated, authorised configuration change"],
          ["Source-code corrections", "Your developers or suppliers", "Fixes and regression results"],
          ["Production release", "Your release authority", "The recorded release decision"],
        ] } },
      { id: "figure", tone: "navy", figure: "portfolio", eyebrow: "Across the portfolio", title: "Four independent responsibilities under your authority.", lead: "Governance records sit with 5Pilot. Operational evidence comes from the product that does the work. Evidence references are optional and never carry execution authority." },
    ],
    cta: { title: "Make your next governance decision evidence-based.", lead: "Begin with one framework obligation, one critical application or one executive risk decision.", primary: "Discuss 5Pilot Governance" },
    related: [["/5pilot-governance", "5Pilot Governance"], ["/services/application-security-governance", "Application Security Governance"], ["/prodsecapps", "ProdSecApps"], ["/solutions/application-trust", "Application Trust"]],
  },
};

export const SOLUTION_SLUGS = Object.keys(SOLUTION_STORIES);
export const storyRef = (k) => REFS[k];
export const SOLUTIONS_HUB = {
  seoTitle: "Cybersecurity Solutions by Operating Problem | V Pilot",
  seoDesc: "Choose cybersecurity solutions by the problem you need solved: governance, vulnerability remediation, secure native workspaces and application security. Four independent products.",
  h1: "Cybersecurity Solutions Designed Around Your Operating Reality.",
  lead: "Different environments demand different security responsibilities. A managed employee workspace does not need the same operating architecture as a hybrid production environment. An application finding needs a different owner from a firewall configuration issue. A board-level risk decision needs different evidence from an incident-response action.",
};
