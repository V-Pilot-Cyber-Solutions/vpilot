/* ==========================================================================
   HOME content · data/home.js
   ========================================================================== */
import { PRODUCTS } from "./portfolio";

/* Four product entry paths (Home #portfolio and /products). */
export const BUY_PATHS = PRODUCTS.map((p) => ({
  key: p.key, product: p, tag: p.role, title: p.name, copy: p.lead,
  buys: {
    "5pilot": "A 5Pilot subscription for governance workflows, with managed GRC services, pillar engagements or CISO as a Service selected separately.",
    pudica: "One or more PUDICA services, operated by your team, co-managed or fully managed. Shared evidence across services is optional.",
    nativepilot: "An NPDI subscription for supported Microsoft tenants, with self-service, co-managed or fully managed operation.",
    prodsecapps: "Application assurance by service family, coordinated with your developers and measured against your 5Pilot AppSec policy where you have one.",
  }[p.key],
  chips: p.owns.slice(0, 3), cta: [`Explore ${p.name}`, p.route],
}));

export const HOME_TOOL_STEPS = [
  { icon: "database", t: "Receive evidence", d: "A supported finding, alert, device event or application result starts the work." },
  { icon: "users", t: "Assign ownership", d: "Each item gets an accountable owner and an agreed closure test." },
  { icon: "flask", t: "Validate where appropriate", d: "Eligible changes are tested in isolation before production." },
  { icon: "gate", t: "Approve and act", d: "The designated approver decides. A passing test is not permission.", gate: true },
  { icon: "check", t: "Verify or escalate", d: "Production checks confirm closure. Anything unresolved stays open with an owner." },
];

/* Home #services-overview: managed services grouped by product. */
export const HOME_CATEGORIES = [
  { key: "govern", product: "5pilot", eyebrow: "5Pilot Governance", title: "Five pillars, plus executive leadership.",
    copy: "Enterprise risk and threat intelligence, ISMS and certification readiness, supplier assurance, privacy and AI governance, and application-security governance. Commission any pillar on its own; add CISO as a Service for cross-pillar leadership.",
    for: "For leaders who need decisions backed by current evidence.", receive: "Risk registers, readiness roadmaps, supplier and privacy records, AppSec policy.",
    slugs: ["enterprise-risk-threat-intelligence", "isms-compliance-certification-readiness", "third-party-supply-chain-assurance", "privacy-data-ai-governance", "application-security-governance", "ciso-as-a-service"], cta: ["Explore 5Pilot Governance", "/5pilot-governance"] },
  { key: "pudica", product: "pudica", eyebrow: "PUDICA Autonomy", title: "Integrated vulnerability remediation at the core.",
    copy: "One remediation core closes vulnerabilities across compliance-state configuration impact, infrastructure and perimeter configuration, and the application layer. Compliance Management, SIEM monitoring, incident response and resilience extend that core. Each is selectable on its own.",
    for: "For infrastructure teams that need verified closure, not more reports.", receive: "Deviation registers, detection coverage, incident timelines, ARC records and recovery results.",
    slugs: ["pudica-remediate", "pudica-compliance", "pudica-siem", "pudica-respond", "pudica-recover"], cta: ["Explore PUDICA Autonomy", "/pudica-autonomy"] },
  { key: "native", product: "nativepilot", eyebrow: "NativePilot Desktop Infrastructure (NPDI)", title: "Endpoints, identity and IT support, natively managed.",
    copy: "Intune enrolment and compliance, Conditional Access and workspace boundaries, software, browser and data controls where licensed, and ITSM support with evidence of enforced state.",
    for: "For Microsoft-centric organisations with cloud-first or hybrid workforces.", receive: "Device compliance, access-policy registers and closed ITSM records.",
    slugs: ["endpoint-intune-operations", "zero-trust-workspace", "it-support-itsm"], cta: ["Explore NPDI", "/nativepilot"] },
  { key: "apps", product: "prodsecapps", eyebrow: "ProdSecApps", title: "Application assurance from design to runtime.",
    copy: "Threat models, normalised scanner and dependency findings, developer remediation coordination, release-security evidence and runtime review. Developers fix code; your release owner decides.",
    for: "For software-producing organisations and their suppliers.", receive: "Threat models, normalised backlogs, retests and release assurance packs.",
    slugs: ["architecture-threat-modeling", "devsecops-pipeline-assurance", "remediation-release-assurance", "runtime-waf-independent-testing"], cta: ["Explore ProdSecApps", "/prodsecapps"] },
];

export const VALUES = [
  { icon: "nodes", t: "Operational ownership", d: "Know who operates the work and where it escalates." },
  { icon: "shieldcheck", t: "Risk-governed action", d: "Prioritise changes by exposure, business impact and dependencies." },
  { icon: "restore", t: "Tested resilience", d: "See which changes and restorations have been tested." },
  { icon: "clipboard", t: "Continuous assurance", d: "Capture decisions, exceptions and results as the work happens." },
];

/* Operating cycle with the product that leads each stage. */
export const CYCLE = [
  { k: "Govern", t: "5Pilot sets risk criteria, policy and owned decisions.", icon: "clipboard", kinds: ["5pilot"] },
  { k: "Protect", t: "Compliance Management and NPDI maintain baselines; ProdSecApps checks what is released.", icon: "shield", kinds: ["pudica", "nativepilot", "prodsecapps"] },
  { k: "Monitor", t: "Integrated SIEM Monitoring verifies telemetry and threat-informed detection.", icon: "eye", kinds: ["pudica"] },
  { k: "Respond", t: "Autonomous Incident Response exercises playbooks and coordinates authorised action.", icon: "alert", kinds: ["pudica"] },
  { k: "Recover", t: "NextGen Resilience Management tests restoration and records what remains unproven.", icon: "restore", kinds: ["pudica"] },
  { k: "Learn", t: "Verified outcomes update risk records, detections, playbooks and automation eligibility.", icon: "refresh", kinds: ["5pilot", "pudica"] },
];
export const FLOW = [
  { icon: "search", t: "Find the issue", d: "A scanner, SIEM, device or application check surfaces a problem.", ex: "A scanner flags an SSH-related finding on an administration host." },
  { icon: "users", t: "Assign an owner", d: "Every finding gets an accountable owner and an escalation path.", ex: "The infrastructure owner confirms it is an admin service and takes the work." },
  { icon: "flask", t: "Validate the proposed treatment", d: "Define the fix, acceptance criteria and rollback; test eligible changes in isolation.", ex: "Access, expected SIEM signals and rollback are checked in an isolated environment." },
  { icon: "gate", t: "Obtain approval", d: "The designated approver decides. A passing test is not permission.", ex: "The change approver reviews the evidence and approves the maintenance window.", gate: true },
  { icon: "gear", t: "Act", d: "Execute within approved authority and the agreed window.", ex: "The correction is applied in the window, with rollback ready if service health changes." },
  { icon: "check", t: "Verify the result", d: "Confirm closure, service health and monitoring. Exceptions stay open with an owner.", ex: "The retest passes, access still works and monitoring fires. The record closes with an owner and date." },
];
export const FLOW_DELAYS = [1800, 2000, 2200, 3000, 2200, 2800];
export const FLOW_BRANCH = "If a change fails verification or cannot proceed, we record the reason and follow the agreed rollback or escalation path. An approved exception stays visible until the designated owner reviews or closes it.";
export const GAP_PROOF = [
  { icon: "shieldcheck", t: "Owned remediation", k: "Proof", d: "A retest or exception record. Closure is confirmed after rollout, not assumed from a ticket status." },
  { icon: "restore", t: "Tested recovery", k: "Proof", d: "Restoration criteria and gaps. What remains unproven stays visible." },
  { icon: "chart", t: "Executive visibility", k: "Proof", d: "The risk, the owner and the next decision, so leadership sees what was closed and what remains exposed." },
];
export const LANES = [
  { key: "customer", icon: "building", who: "Your leadership", verb: "Decides", text: "Approves policy, material production changes, formal residual-risk acceptance and application releases.", tags: ["Policy", "Material approvals", "Risk acceptance", "Release"], out: "The decision, recorded" },
  { key: "vpilot", emblem: "vpilot", who: "Your team, V Pilot, or both", verb: "Operates", text: "In self-service, your team runs the products. In co-managed and fully managed engagements, V Pilot specialists run the delegated work under a named SPOC and escalate decisions outside their authority.", tags: ["Delivery", "Backlog", "Escalation", "Reporting"], out: "Operating backlog and escalation record", note: "Developers keep code changes. Independent assessors keep their conclusions." },
  { key: "pudica", icon: "layers", kinds: ["5pilot", "pudica", "nativepilot", "prodsecapps"], who: "The four products", verb: "Evidence and execute", text: "5Pilot records risk and decisions; PUDICA, NPDI and ProdSecApps link technical evidence to the affected service, validate where appropriate, apply approved authority and verify the result.", tags: ["Evidence", "Validation", "Approved execution", "Verification"], out: "Linked evidence and verification records" },
];
export const HANDOFFS = { a: { fwd: "Delegates scope and authority", back: "Reports and escalates" }, b: { fwd: "Eligible work", back: "Evidence and verification" } };
export const LANE_STEPS = [
  { lanes: [0], t: "Your leadership sets priorities, authority and risk appetite." },
  { lanes: [0, 1], conn: "a", dir: "fwd", t: "The customer delegates the agreed scope and authority to the operator." },
  { lanes: [1, 2], conn: "b", dir: "fwd", t: "The operator runs eligible work through the relevant product, validating where appropriate." },
  { lanes: [2, 1], conn: "b", dir: "back", t: "The product returns validation evidence and verification records." },
  { lanes: [1, 0], conn: "a", dir: "back", t: "Outcomes are reported, and material decisions are escalated back to the customer." },
];
export const LANE_DELAYS = [2200, 2500, 2500, 2500, 2700];
export const FRAMEWORK_RAIL = [
  { mark: "5d", t: "5D Security Operations", d: "Five essentials operated together: govern, observe, respond and recover, workspace, build", to: "/resources/frameworks" },
  { mark: "apps", t: "ProdSecApps", d: "Application security operations, from design to runtime", to: "/prodsecapps" },
  { kind: "5pilot", t: "5Pilot Governance", d: "Risk, compliance, supplier, privacy and AppSec governance", to: "/5pilot-governance" },
];

/* Home #gap · the contrast ledger: what tools surface vs what must be proven. */
export const GAP_LEDGER = [
  { a: "A finding", b: "is not a fix.", proof: "Retest and service-health record", icon: "search" },
  { a: "A backup", b: "is not a recovery test.", proof: "Restoration exercise with gaps visible", icon: "restore" },
  { a: "An alert", b: "is not a response.", proof: "Contained, investigated and recorded", icon: "alert" },
  { a: "A policy", b: "is not a control.", proof: "Evidence of enforced state", icon: "clipboard" },
];
