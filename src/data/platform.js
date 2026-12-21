import { asset } from "../lib/config";

export const DEPLOY_CARDS = [
  { icon: "cloud", t: "Platform hosting", d: "PUDICA Autonomy is delivered as SaaS. Customer-hosted requirements are discussed during scoping and agreed individually." },
  { icon: "flask", t: "Validation environment", d: "Eligible validation uses a customer-owned test bed, informed by the SecLabs Knowledge Center. Test-bed ownership does not make the platform customer-hosted." },
  { icon: "layers", t: "Test-bed provisioning", d: "Who provisions and maintains the test bed is confirmed during scoping." },
  { icon: "users", t: "Workflow operation", d: "The operating agreement names who runs the workflows: your team (SaaS self-service), your team and V Pilot under a signed RACI (co-managed), or V Pilot within contracted authority (fully managed)." },
];
export const MILESTONES = [
  { icon: "cloud", t: "Platform activation", d: "Your PUDICA SaaS workspace is set up. Activation is not production readiness." },
  { icon: "nodes", t: "Environment connection", d: "Connect a supported environment and agree access and baseline policies." },
  { icon: "flask", t: "Workflow validation", d: "Validate the first eligible workflow in your customer-owned test bed." },
  { icon: "gate", t: "Authorisation for production use", d: "Your authorised owners approve production use within agreed policy.", gate: true },
];
/* ==========================================================================
   PUDICA Autonomy
   ========================================================================== */
export const TOOL_SOURCES = [["search", "Scanner report"], ["alert", "SIEM alert"], ["key", "Identity or endpoint event"], ["code", "Application finding"], ["restore", "Backup report"]];
export const TOOL_STEPS = [
  { icon: "database", t: "Ingest the evidence", d: "Supported outputs enter as findings, alerts and control evidence." },
  { icon: "layers", t: "Match it", d: "Link each finding to the asset, owner, deployed configuration and baseline." },
  { icon: "flask", t: "Test the proposed action", d: "Eligible actions are tested in isolation, away from production." },
  { icon: "gate", t: "Apply customer-approved authority", d: "Policy decides what can run. A lab result supports the decision; it is not permission.", gate: true },
  { icon: "check", t: "Verify and record", d: "Production checks show whether it worked, and the result is recorded." },
];
/* PUDICA's five independently selectable services (explorer tabs on /pudica-autonomy). */
export const WORKSTREAMS = [
  { icon: "shieldcheck", slug: "pudica-remediate", name: "Integrated Vulnerability Remediation", core: true, sub: "Core service · configuration, perimeter and application-layer remediation",
    promise: "The core of PUDICA. One remediation workflow that weighs compliance-state impact, treats infrastructure and perimeter configuration and coordinates application-layer fixes, rather than treating a scanner finding as a closed change.",
    buyer: "Whether the treatment addresses the deployed component, with isolated validation, rollback, approval and a production retest.",
    evidence: "Finding-to-asset map, ARC record, lab results and limitations, approval record, rollback instructions and production retest.",
    uses: ["Gateway update: bind the ARC to its GoldenVault version, validate compatibility and rollback, then retest after approval.", "Deferred fix: link the open exposure to compensating controls and an owner-approved expiry."] },
  { icon: "sliders", slug: "pudica-compliance", name: "Compliance Management", sub: "Configuration assurance and hardening",
    promise: "Make actual infrastructure posture understandable to operational teams and risk owners, with versioned, reproducible assessment evidence.",
    buyer: "Which benchmark and version apply to each asset, where the actual state deviates, whether the deviation applies, and who owns it.",
    evidence: "Asset and configuration inventory, evidence snapshots, prioritised deviation register, hardening plan and verified tickets.",
    uses: ["Drift ticket: a remote-access rule left open after an incident is compared with the approved baseline and routed to its owner.", "Applicability: a legacy workload's deviation is recorded with compensating controls and an expiry."] },
  { icon: "search", slug: "pudica-siem", name: "Integrated SIEM Monitoring", sub: "Threat-informed detection and monitoring",
    promise: "Focus detection on material scenarios, critical assets, accepted exposures and monitoring gaps rather than raw alert counts.",
    buyer: "Whether expected telemetry arrives, whether each rule fires on a bounded test, and who receives the alert.",
    evidence: "Monitoring profile, logging inventory, rule catalogue, detection validation records and coverage gaps.",
    uses: ["New log source: confirm receipt and routing with controlled test telemetry.", "Exception monitoring: link a time-bound accepted exposure to compensating detection, reviewed at expiry."] },
  { icon: "alert", slug: "pudica-respond", name: "Autonomous Incident Response", sub: "Governed incident operations",
    promise: "Coordinate evidence-preserving investigation, customer-approved containment and return-to-service decisions under well-defined playbooks.",
    buyer: "Which playbooks have been exercised, which actions are pre-approved, and who authorises material containment.",
    evidence: "Incident timeline, evidence chain, executed-action record, review report and follow-up tickets.",
    uses: ["Rehearsal: exercise an account-compromise playbook with controlled defensive signals.", "Live incident: proceed with pre-approved steps only when conditions match the validated workflow; otherwise escalate."] },
  { icon: "restore", slug: "pudica-recover", name: "NextGen Resilience Management", sub: "Cyber resilience and continuity testing",
    promise: "Establish recoverability evidence using threat scenarios, the customer's business-impact analysis and validated restoration of critical dependencies.",
    buyer: "What configuration can be reconstructed, what business data is separately protected, and what service recovery has actually been tested.",
    evidence: "Recovery dependency map, drill plan, restoration log, observed recovery times and business-owner acceptance.",
    uses: ["Configuration reconstruction: rebuild service settings from a named GoldenVault version.", "Restore drill: measure when a critical service actually worked against its agreed RTO."] },
];
/* Threat-informed lifecycle across the five services. */
export const LIFECYCLE = [
  { icon: "shield", t: "Remediate (core)", d: "Integrated Vulnerability Remediation applies threat context to configuration, perimeter and application-layer exposure, with Compliance Management keeping the baseline current.", out: "Hardened, verified state" },
  { icon: "eye", t: "Reactive", d: "Integrated SIEM Monitoring and Autonomous Incident Response detect and contain material scenarios under approved playbooks.", out: "Contained incident, preserved evidence" },
  { icon: "restore", t: "Recover", d: "NextGen Resilience Management restores configuration, data and dependencies against agreed objectives.", out: "Measured recovery" },
  { icon: "refresh", t: "Learn", d: "Verified outcomes update baselines, detections, playbooks and automation eligibility.", out: "Improved operating knowledge" },
];
/* Unified service ticket: which service owns which ticket type. */
export const TICKET_OWNERSHIP = [
  ["Compliance Management", "Drift and benchmark tickets", "Observed setting matches the approved baseline, or an owned exception exists."],
  ["Integrated SIEM Monitoring", "Monitoring-rule and telemetry tickets", "Telemetry confirmed and the rule fires on a bounded test."],
  ["Autonomous Incident Response", "Incidents and playbooks", "Actions trace to accountable people; findings handed over with verified status."],
  ["Integrated Vulnerability Remediation (core)", "ARC change tickets within the ACR family", "Original weakness retested and dependent service health measured."],
  ["NextGen Resilience Management", "BCP and DR drill and restoration tickets", "Recovery meets agreed functional criteria, or gaps are assigned."],
];
export const TICKET_FLOW = ["Intake", "Triage", "Proposed treatment", "Validation", "Approval", "Authorised action", "Independent verification", "Disposition"];
/* Autonomy Risk Profile (ARP) operating paths. */
export const ARP_PATHS = [
  ["Observe", "Evidence is collected and reported. No action is proposed."],
  ["Assisted", "A treatment is prepared for a specialist to review and perform."],
  ["Approval-bound", "Each run requires a named approver; production results are verified."],
  ["Policy-governed", "Eligible actions run within customer pre-authorised policy, with human override."],
  ["Restricted", "Automation is not permitted; the action stays with a qualified specialist."],
];
export const STAGES = [
  { icon: "database", v: "Acquire", verb: "SenseScan acquires", sys: "SenseScan", short: "Capture authorised configuration evidence and correlate applicable findings.",
    text: "Authorised Forensic Configuration Acquisition captures evidence against applicable CIS Benchmarks or customer-defined controls, organised across the Six-Layer Technical Taxonomy. Supported scanner findings are linked to the asset, component and configuration version. This is configuration evidence, not incident forensic collection.",
    items: ["Authorised configuration", "Supported scanner findings", "Supported SIEM telemetry", "Six-layer taxonomy"] },
  { icon: "layers", v: "Version", verb: "GoldenVault versions the observed state", sys: "GoldenVault", short: "Keep the observed state separate from the approved baseline.",
    text: "Store Compliance as Backup Code (CaBC) as a versioned configuration package or GoldenVault image. Keep the observed state separate from the approved baseline: a captured system may contain drift, and versioning it does not approve it. GoldenVault preserves configuration and reconstruction knowledge. It does not back up business data by default.",
    items: ["Versioned observed state", "Approved baselines", "Monitoring profiles", "Recovery procedures"] },
  { icon: "flask", v: "Validate", verb: "Validation in isolation", sys: "Test bed", sandbox: true, short: "Reconstruct the relevant conditions and test the proposed action away from production.",
    text: "The relevant conditions are reconstructed in an isolated environment. In PUDICA Autonomy this is SecLab validation in a customer-owned test bed, informed by the SecLabs Knowledge Center. AI may assist defensive scenario selection and interpretation here, and has no production credentials. The team compares the observed or drifted state with the approved baseline, checks remediation and service compatibility, and validates detection, rollback and restoration where applicable, using controlled defensive simulations. A lab result is not proof of production behaviour.",
    items: ["Compatibility", "Expected detection signals", "Service impact", "Rollback and restoration"] },
  { icon: "gate", v: "Authorise", verb: "Customer-approved authority governs execution", sys: "Authority gate", gate: true, short: "The Autonomy Risk Profile routes the action to review, approval or pre-approved policy.",
    text: "The Autonomy Risk Profile (ARP) determines the route to production: expert review, explicit approval or a pre-approved policy. When evidence, dependencies or recovery readiness are insufficient, the action is held for specialist treatment or raised as a time-bound risk exception with an owner, compensating controls and an expiry date. A passing test is evidence, not permission.",
    items: ["Expert review", "Explicit approval", "Pre-approved policy", "Hold or time-bound exception"] },
  { icon: "chart", v: "Verify", verb: "Production checks verify the outcome", sys: "Production", short: "Execute only within approved authority, then check service health and control effect.",
    text: "Where appropriate, the validated treatment is packaged as a version-bound Auto Remediate Change (ARC), the remediation subtype of the Autonomy Change Request (ACR), with its tested detection logic, playbook and rollback or restore procedure. A separate least-privileged, non-AI executor or qualified specialist applies it. After authorised deployment, production checks verify the control, service health and expected telemetry. Reuse the evidence only within its validated scope.",
    items: ["Service health", "Control effect", "Expected telemetry", "Escalate or roll back"] },
];
export const STAGE_DELAYS = [1800, 1800, 2800, 3800, 3000];
export const GOLDENVAULT_ROWS = [
  ["Golden images", "Approved operating-system and platform images by version and use case."],
  ["Configuration state", "Versioned identity, endpoint, network, database, middleware, cloud and application settings."],
  ["Security baselines", "CIS Benchmarks, organizational standards, accepted deviations and evidence."],
  ["Remediation knowledge", "Validated patch, configuration, code and compensating-control procedures."],
  ["Rollback and recovery", "Rollback instructions, backup dependencies, reconstruction and recovery blueprints."],
  ["Historical evidence", "Prior tests, failures, exceptions, approvals, telemetry and production outcomes."],
];
export const VALIDATION_ROWS = [
  ["Vulnerability validation", "Assess applicability, exposure and dependencies from authorized configuration evidence and scanner findings."],
  ["Remediation testing", "Test patches, configuration changes, code corrections and compensating controls."],
  ["Detection assurance", "Generate controlled telemetry and verify SIEM, EDR and control response."],
  ["Application assurance", "Test APIs, dependencies, runtime configuration and release gates."],
  ["Rollback validation", "Confirm that disruptive or failed change can be reversed safely."],
  ["Recovery proving", "Test restoration, reconstruction, dependencies, service health, RTO and RPO."],
  ["Evidence generation", "Preserve before and after state, telemetry, decisions, approvals and outcomes."],
];
export const ACR_LINKS = [
  { icon: "layers", t: "GoldenVault version", d: "The named observed state the change is built from." }, { icon: "clipboard", t: "Validation criteria", d: "Expected outcome, acceptance and compatibility checks." },
  { icon: "search", t: "Detection evidence", d: "The telemetry and alerts that should appear after change." }, { icon: "restore", t: "Recovery requirements", d: "Rollback or restoration that must be shown to work." },
];
const RESILIENCE_PILLARS = [
  { t: "Reconstruct configuration", d: "Rebuild settings from a versioned CaBC package or GoldenVault image." },
  { t: "Protect business data", d: "Separately scoped backup systems protect data and workloads." },
  { t: "Prove service recovery", d: "Restoration exercises and dependency checks show the service can return." },
];
export const LAYERS = ["OSE Kernel", "Services and Middleware", "Database", "EMS (Enterprise Managed Layer)", "Network", "Standalone Software Packages"];
export const AUTONOMY = [
  { a: "A0", n: "Observe", d: "Observe the workflow and baseline the evidence. No action is taken." },
  { a: "A1", n: "Recommend", d: "Recommend a treatment. A person decides and acts." },
  { a: "A2", n: "Prepare", d: "Prepare the change, validation and rollback for approval." },
  { a: "A3", n: "Human-approved execution", d: "A named approver authorises each run, and production results are verified." },
  { a: "A4", n: "Policy-Governed Execution", d: "Eligible actions run within customer-approved policy. Exceptions go to a named owner, and production results are verified." },
  { a: "A5", n: "Governed closed loop", d: "Eligible workflows complete the loop within approved policy, with human override and recovery readiness preserved." },
];
export const ADOPTION = [
  { icon: "eye", t: "Observe & baseline", d: "Understand the environment." }, { icon: "refresh", t: "Understand risk", d: "Analyse exposure and dependencies." },
  { icon: "flask", t: "Recommend & validate", d: "Test and prove in a controlled scope." },
  { icon: "gate", t: "Authorise", d: "The customer decides which workflows may run, and under what policy.", gate: true },
  { icon: "chart", t: "Operate under policy & verify", d: "Run approved workflows and verify every outcome." },
];
export const RECORD = [
  { label: "Proposed change", status: "Proposed", tone: "neutral", text: "A package update and a configuration correction for the remote-access gateway." },
  { label: "GoldenVault version used", status: "Referenced", tone: "neutral", text: "The proposal is linked to a named GoldenVault version, kept separate from the approved baseline." },
  { label: "Isolated checks", status: "Validated in isolation", tone: "verified", text: "Access, expected SIEM signals and rollback checked in an isolated environment. Material differences from production recorded." },
  { label: "Change approval", status: "Awaiting approval", tone: "pending", text: "The designated change approver decides on rollout. The risk owner reviews any exception separately, with rationale and expiry." },
  { label: "Production verification", status: "Verification due", tone: "open", text: "Confirm service access, telemetry and the intended corrective outcome. If checks fail, apply approved rollback or escalation." },
];
export const SUMMARY_FIELDS = [
  ["Priority exposure", "Remote-access gateway configuration drift"], ["Service affected", "Remote workforce access"], ["Treatment owner", "Named infrastructure owner"],
  ["Due date", "Set by the change approver"], ["Prior approval", "Approval history linked to the originating work"], ["Recovery evidence", "Restore or rollback test result"], ["Next decision", "Exception review with expiry date"],
];
/* ==========================================================================
   PUDICA + OPERATING MODEL + OTHER PAGES
   ========================================================================== */
/* ==========================================================================
   PUDICA AUTONOMY: one page, visible sections
   Capabilities · Validation Architecture · Autonomy Readiness · Sample Change Decision · Deployment
   ========================================================================== */
export const PUDICA_SECTIONS = [["ivr-map", "At a glance"], ["remediation-core", "Remediation core"], ["target-workflow", "Target workflow"], ["capabilities", "Services"], ["lifecycle", "Lifecycle"], ["cloud-operations", "Cloud"], ["hybrid-operations", "Hybrid"], ["validation-architecture", "Validation Architecture"], ["autonomy-readiness", "Autonomy Readiness"], ["sample-change-decision", "Sample Change Decision"], ["evidence-fabric", "Evidence fabric"], ["deployment", "Deployment"]];
