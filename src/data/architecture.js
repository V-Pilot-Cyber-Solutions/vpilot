// Proposed architecture views; not assertions of deployed connector support.
export const ARCHITECTURES = {
  portfolio: {
    title: "Four products. Independent adoption. Governed evidence.", label: "Portfolio architecture", kind: null,
    intro: "Choose any product independently. Where contracts, implementation, and customer permissions allow it, security evidence may be referenced across services without transferring risk or production authority.",
    boundary: "Customer authorities approve policy, material production changes, formal residual risk, and application releases. Evidence references are not execution permissions.",
    steps: [
      {title:"Customer decision authority", by:"Customer leadership", detail:"The organization establishes control expectations, delegated responsibilities, business priorities and decision rights.", evidence:"Approved policy, authority matrix, risk criteria", gate:"Final organizational authority"},
      {title:"5Pilot Governance", by:"Risk and governance", detail:"Five governance disciplines maintain control requirements, risk owners, the Statement of Applicability, privacy/supplier/app-security records and exceptions.", evidence:"Risks, controls and decisions", gate:"No production execution"},
      {title:"PUDICA Autonomy", by:"Infrastructure CyberOps", detail:"Authorized infrastructure observations, threat-informed monitoring, isolated defensive validation, risk-governed remediation and recovery evidence.", evidence:"Configuration, incidents, change and recovery records",gate:"Production action approved separately"},
      {title:"NativePilot Desktop Infrastructure (NPDI)", by:"Endpoint and ITSM", detail:"Intune-device policy administration, Entra related access workflows, managed software, patches, requests and endpoint evidence.",evidence:"Device compliance, policies, service tickets",gate:"Customer-owned tenant and policies"},
      {title:"ProdSecApps", by:"Application assurance",detail:"Architecture and development-security findings, developer-remediation coordination, retesting, release evidence and runtime assurance.",evidence:"Findings, test and release evidence",gate:"Developers fix code; customer authorizes release"},
      {title:"Authorized evidence references",by:"Optional integration",detail:"Only the source-owned records that the customer permits may be linked by identity, asset or risk context. Integrations require actual supported implementation.",evidence:"Provenance and access audit",gate:"No mandatory bundle or unrestricted data transfer"}
    ]
  },
  "5pilot": {
    title:"Governance from obligation to accountable decision", label:"5Pilot Governance architecture",kind:"5pilot",
    intro:"Five distinct governance disciplines share a customer-owned policy, risk, control and evidence model. CISO as a Service provides optional leadership across pillars but is not a sixth discipline.",boundary:"5Pilot prepares requirements and decisions. Customer management accepts residual risks and approves policy; technical changes are operated by authorized teams.",
    steps:[
      {title:"Business and obligations",by:"Customer context",detail:"Record critical services, risk appetite, contractual commitments, applicable ISMS scope, privacy obligations and application portfolios.",evidence:"Context, inventory, assigned owners"},
      {title:"Five governance disciplines",by:"GOV-01/02/03/04/05/07/08",detail:"Enterprise Risk & Threat Intelligence; ISMS & Certification Readiness; Third-Party Assurance; Privacy, Data & AI; Application Security Governance.",evidence:"Policy framework and control criteria"},
      {title:"Assess control evidence",by:"GRC as a Service, if contracted",detail:"Link approved evidence to controls; evaluate currency, applicability, exceptions and corrective-action ownership.",evidence:"SoA, control index, evidence provenance"},
      {title:"Governed decisions",by:"Customer risk owners",detail:"Present options with impacts and exceptions; customer authorities approve treatment, renew exceptions or require further assurance.",evidence:"Risk treatment, decision and exception records",gate:"Customer risk acceptance"},
      {title:"Operational handoff",by:"Independent operational teams",detail:"When selected and authorized, refer technical requirements to PUDICA, NPDI, ProdSecApps or other customer providers.",evidence:"Referenced tasks / source-owned work records",gate:"No automatic change authority"},
      {title:"Executive assurance",by:"CISOaaS optional",detail:"Coordinate executive reporting, supplier and AppSec exposure, management reviews and operating improvements.",evidence:"Management decisions, program roadmap"}
    ]
  },
  pudica:{
    title:"Threat-informed configuration to verified resilience", label:"PUDICA Autonomy architecture",kind:"pudica",
    intro:"Designed lifecycle: Proactive → Reactive → Recover → Learn. Configuration evidence and relevant intelligence determine treatment and monitoring requirements, while SecLab and authorization govern production change.", boundary:"AI-assisted work remains in controlled analysis and SecLab. A distinct, least-privileged non-AI executor may apply exactly approved work. Test fidelity and real feature availability require validation.",
    steps:[
      {title:"SenseScan observed state",by:"Authorized read access",detail:"Collect supported, customer-authorized configurations, asset identities, service versions and relevant dependencies. Read access alone is not remediation permission.",evidence:"Observed state and acquisition provenance"},
      {title:"Six-layer configuration taxonomy",by:"Technical classification",detail:"L1 OS & authentication; L2 services/middleware; L3 database; L4 perimeter; L5 application runtime; L6 installed standalone software. Final labels require engineering signoff.",evidence:"Benchmark version, deviation, exceptions"},
      {title:"Threat relevance and risk",by:"Applicable evidence",detail:"Distinguish benchmark nonconformity from confirmed vulnerability, relevant exploitation and residual risk. Correlate supported vendor advisories, CISA KEV and business impact.",evidence:"Threat provenance, applicability, business priority"},
      {title:"GoldenVault / CaBC",by:"Configuration version control",detail:"Retain configuration-state evidence and approved treatment versions as Compliance as Backup Code; it is not business-data backup.",evidence:"Versioned configuration record and approved target"},
      {title:"SecLab isolated validation",by:"AI-assisted analysis",detail:"Evaluate specific defensive treatment, compatibility, detection, rollback and recovery in a representative isolated lab. Insufficient test fidelity blocks automatic promotion.",evidence:"SecLab test record and limitations",gate:"No AI production credentials"},
      {title:"ACR / ARC and ARP",by:"Change and eligibility control",detail:"ARC remediation is an ACR subtype. ARP governs action/asset execution eligibility, package identity and customer-approved conditions. PAP separately measures operating coverage.",evidence:"Change approvals, exception, rollback"},
      {title:"Customer-authorized execution",by:"Non-AI production mechanism",detail:"Apply the exact eligible, signed and approved package to explicitly scoped assets. Material actions require customer authority.",evidence:"Executor audit and applied version",gate:"Production authorization"},
      {title:"Verify · Monitor · Respond · Recover",by:"Independent evidence",detail:"Retest the original issue, maintain threat-risk SIEM rules and incident playbooks, and execute BCP/DR drills. Recovery covers configuration, business data and dependencies through their respective systems.",evidence:"Verification, detection, incident, drill tickets",gate:"No closure without evidence"}
    ]
  },
  nativepilot:{
    title:"Native endpoint policy and ITSM operating lifecycle",label:"NativePilot Desktop Infrastructure (NPDI) architecture",kind:"nativepilot",intro:"NPDI is a Microsoft-focused endpoint management and IT service operating layer, not a hosted virtual desktop system. Device policy enforcement relies on appropriately licensed Microsoft tools and customer tenant authority.",boundary:"NPDI governs endpoint administration and service tickets only where contracted. PUDICA owns separately selected infrastructure CyberOps. NPDI does not provide VDI-style remote execution isolation.",
    steps:[
      {title:"Enroll and inventory",by:"Managed endpoints",detail:"Establish authorized enrollment, device identity, assignment and lifecycle state.",evidence:"Device inventory and ownership"},
      {title:"Baseline and software",by:"Intune administration",detail:"Apply approved compliance policies, encryption and update rings, deploy allowed applications, and coordinate changes.",evidence:"Policy version and assigned targets"},
      {title:"Verify device compliance",by:"Customer Microsoft tenant",detail:"Separate configured, assigned and observed/verified states; investigate unknown or failed policy results.",evidence:"Compliance and variance evidence"},
      {title:"Identity-conditioned access",by:"Microsoft Entra integration",detail:"Where supported and licensed, Conditional Access uses relevant identity and device posture information to enforce customer access policy.",evidence:"Access assignment and exception records", gate:"Customer approves access policies"},
      {title:"ITSM and helpdesk",by:"Contracted NPDI team",detail:"Coordinate joiner/mover/leaver access requests, installations, patch issues, user incidents, service changes and escalations.",evidence:"Ticket, approval and resolution trail"},
      {title:"Reassess and offboard",by:"Endpoint lifecycle",detail:"Verify control application and patch posture, address unresolved exceptions, revoke agreed access and record offboarding.",evidence:"Service report and lifecycle closure"}
    ]
  },
  prodsecapps:{
    title:"Application security from design through runtime", label:"ProdSecApps application assurance architecture",kind:"prodsecapps",intro:"Three connected loops: Design & Build ↔ Assure & Release ↔ Operate & Improve. Technical security assurance does not replace developer code ownership or customer release authorization.",boundary:"5Pilot sets organization-wide AppSec criteria; ProdSecApps supplies technical assurance; developers implement fixes; PUDICA handles separately contracted infrastructure/runtime configuration; customer approves the release.",
    steps:[
      {title:"Application inventory and ownership",by:"Customer application portfolio",detail:"Identify critical services, architectures, data flows, developer owners and relevant release criteria.",evidence:"Inventory, owner and classification"},
      {title:"Architecture and threat model",by:"Assurance team",detail:"Evaluate trust boundaries, authentication, authorization and relevant design risks before delivery.",evidence:"Threat model and architecture review"},
      {title:"DevSecOps findings",by:"Supported tooling",detail:"Review authorized SAST, DAST, SCA, CI/CD, software dependencies and SBOM evidence according to customer criteria.",evidence:"Normalized risk-tagged findings"},
      {title:"Developer remediation",by:"Independent software developers",detail:"Assign findings, coordinate recommended corrections and request retest. ProdSecApps coordinates but does not own customer source changes.",evidence:"Developer tickets and retest results"},
      {title:"Release-security evidence",by:"AppSec assurance",detail:"Consolidate open findings, test scope, exceptions, control status and security recommendations.",evidence:"Release-assurance pack",gate:"Customer release authority"},
      {title:"WAF/runtime and improvement",by:"Contracted operations",detail:"Evaluate supported WAF/runtime controls, track temporary protection, and reassess after release or architecture changes.",evidence:"Runtime rule evidence and retirement tickets"}
    ]
  }
};
export const ARCH_KEYS = ["portfolio","5pilot","pudica","nativepilot","prodsecapps"];
