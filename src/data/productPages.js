/* ==========================================================================
   PRODUCT PAGE CONTENT · /5pilot-governance · /nativepilot · /prodsecapps
   (PUDICA Autonomy keeps its dedicated page and data/platform.js)
   ========================================================================== */

/* ---------------- 5Pilot Governance ---------------- */
export const FIVEPILOT_SECTIONS = [["pillars", "Five pillars"], ["risk-loop", "Integrated risk loop"], ["nist", "NIST CSF 2.0"], ["engage", "How to engage"], ["boundaries", "Boundaries"], ["start", "Start"]];
export const FIVEPILOT_WHY = [
  { icon: "chart", t: "Business-level risk decisions", d: "Risk criteria, evaluation, treatment and acceptance owned by the people accountable for the business." },
  { icon: "nodes", t: "Connected to real operations", d: "Technical signals from PUDICA, NPDI and ProdSecApps can be linked to the risk record with authorisation." },
  { icon: "clipboard", t: "Evidence all year", d: "Readiness becomes a by-product of operating the management system, not a pre-audit scramble." },
  { icon: "gate", t: "Decisions stay with you", d: "5Pilot does not accept risk, appoint statutory officers or certify. It makes your decisions traceable." },
];
export const NIST_ROWS = [
  ["Govern (GV)", "5Pilot Governance", "Risk strategy, roles, policy, supplier oversight and governance reporting."],
  ["Identify (ID)", "5Pilot · Compliance Management · NPDI", "Business-service and supplier context (5Pilot); actual asset and configuration state (PUDICA, NPDI)."],
  ["Protect (PR)", "Compliance Management & Integrated Vulnerability Remediation · NPDI · ProdSecApps", "Hardening and validated treatment, workspace access and device controls, application assurance."],
  ["Detect (DE)", "Integrated SIEM Monitoring", "Threat-informed monitoring, tested rules and coverage gaps."],
  ["Respond (RS)", "Autonomous Incident Response", "Governed incident operations under approved playbooks."],
  ["Recover (RC)", "NextGen Resilience Management", "Recovery drills against agreed objectives across configuration, data and dependencies."],
];
export const ENGAGE_5P = [
  ["5Pilot SaaS subscription", "Governance workflows for your own team to operate. The subscription does not appoint V Pilot as your CISO or external risk owner."],
  ["GRC as a Service", "V Pilot operates selected recurring governance workflows across the pillars you choose, under a separate service agreement."],
  ["CISO as a Service (GOV-06)", "Executive security leadership: strategy, oversight, investment prioritisation and board reporting. Separate from the five pillars."],
  ["Executive Governance", "A combined engagement of agreed GRCaaS, CISOaaS and specialist services, scoped once without duplicate charges."],
];

/* ---------------- NPDI ---------------- */
export const NATIVE_SECTIONS = [["outcomes", "Outcomes"], ["services", "Services"], ["change", "Governed change"], ["vdi", "NPDI vs VDI"], ["use-cases", "Use cases"], ["models", "Cloud-first and hybrid"], ["npdi-workflow", "Workflow"], ["endpoint-boundary", "Endpoint boundary"], ["start", "Start"]];
export const NATIVE_OUTCOMES = [
  { icon: "laptop", t: "Enrolled and compliant devices", d: "Supported devices enrolled through approved Intune mechanisms, with assigned and enforced state shown separately." },
  { icon: "key", t: "Governed access", d: "Conditional Access, MFA and time-bound privilege, tested with pilot accounts before enforcement." },
  { icon: "browser", t: "Approved software, URLs and data", d: "Approved packages and update rings; browser, URL and data controls where licensing supports them." },
  { icon: "headset", t: "Everyday IT, with records", d: "Requests, joiners, movers and leavers, and endpoint incidents handled through ITSM with verified closure." },
];
export const NATIVE_CHANGE = [
  { icon: "clipboard", t: "Request", d: "A policy or configuration change is raised with its reason and target groups." },
  { icon: "flask", t: "Validate", d: "Impact is assessed and the change is piloted on representative devices or accounts." },
  { icon: "gate", t: "Approve", d: "The customer's designated owner approves the change and its window.", gate: true },
  { icon: "gear", t: "Implement", d: "The approved policy version is applied to the agreed target groups." },
  { icon: "refresh", t: "Bulk-sync targets", d: "Applicable target devices are synced so the approved change takes effect promptly." },
  { icon: "check", t: "Verify and evidence", d: "Enforced state is checked on devices, exceptions are routed, and the record is closed." },
];
export const VDI_ROWS = [
  ["Business-account access only", "Session runs on a hosted desktop signed in with business identity.", "Conditional Access and device compliance limit business data to managed, compliant devices.", "Workloads that must never touch the endpoint."],
  ["Approved URLs and software", "Locked hosted image with approved applications.", "Approved packages, update rings and browser and URL policy on the native device.", "Applications that cannot run on supported endpoints."],
  ["Least-privilege operation", "Users have no admin rights inside the session.", "Standard-user devices with time-bound, approved elevation.", "Tasks needing privileged isolated environments."],
  ["Customer-specific access boundaries", "Separate desktop pools per client.", "Per-engagement access boundaries, even when one engineer serves several customers.", "Contracts that require physical or remote-execution isolation."],
  ["Data protection", "Data stays in the data centre.", "Encryption, DLP and information controls where licensed and compatible.", "Regulatory rules that prohibit any local processing."],
  ["Reviewable evidence", "Session logs from the VDI platform.", "Policy versions, enforced compliance, access records and ITSM history.", "None: evidence is required in both models."],
];
export const NATIVE_USECASES = [
  { icon: "lock", t: "Personal data under the DPDP Act", d: "Keep customer personal data on encrypted, compliant devices with business-only access and an evidence trail, while 5Pilot privacy governance records processing purposes. Legal interpretation stays with you and your counsel." },
  { icon: "building", t: "SMB retail and manufacturing", d: "Give shop-floor, store and office staff secure, managed devices and fast IT support without building a VDI farm, with patching and access you can show to customers and auditors." },
  { icon: "users", t: "Service teams serving many clients", d: "Separate access boundaries per client engagement so one engineer can serve several customers without crossing data boundaries." },
  { icon: "cloud", t: "Cloud-first organisations", d: "Run Microsoft 365, Intune and Entra-centred workplaces with governed change, compliance evidence and managed support." },
];
export const NATIVE_MODELS = [
  ["Cloud-first", "Devices, identity and applications are managed from Microsoft cloud services. NPDI operates enrolment, compliance, access, software and support from one governed operating model."],
  ["Hybrid", "Some identity, applications or infrastructure remain on-premises. The same operating model applies to supported endpoints; infrastructure security, including servers, network and perimeter, sits with PUDICA, and workloads needing true isolation may stay on hosted environments."],
];

/* ---------------- ProdSecApps ---------------- */
export const APPS_SECTIONS = [["lifecycle", "Lifecycle"], ["services", "Services"], ["pipeline", "Release pipeline"], ["ownership", "Who owns what"], ["boundaries", "Boundaries"], ["start", "Start"]];
export const APPS_LIFECYCLE = ["Design", "Build", "Test", "Release", "Operate", "Retire"];
export const APPS_PIPELINE = [
  { icon: "users", t: "Sprint and code", d: "The independent development team owns code, fixes and repositories." },
  { icon: "layers", t: "Shift-left review", d: "Architecture review, threat model, SAST, SCA and secrets scanning as applicable." },
  { icon: "search", t: "Security clearance", d: "Findings are normalised and mapped to the release criteria set by your 5Pilot policy." },
  { icon: "gate", t: "Release decision", d: "Your release owner authorises production; exceptions need a risk owner.", gate: true },
  { icon: "shield", t: "WAF protect and observe", d: "Runtime rules are tested with the owner and rolled out safely." },
  { icon: "refresh", t: "Runtime and backlog", d: "Alerts and findings return to the remediation backlog for developers." },
];
export const APPS_OWNERSHIP = [
  ["5Pilot Application Security Governance", "Organisation-wide AppSec rules: classification, required evidence, release criteria, exceptions and supplier obligations."],
  ["ProdSecApps", "Technical assurance: threat models, normalised findings, remediation coordination, retests, release evidence and runtime review."],
  ["Developers and suppliers", "Source-code changes, regression testing and technical implementation."],
  ["Customer release owner", "Formal production authorisation, with accepted exceptions recorded."],
  ["Independent assessors", "Penetration-test and certification conclusions, which ProdSecApps never alters."],
];
