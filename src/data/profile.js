

export const PROFILE_MISSION = [
  "Integrate fragmented cyber and technology operations.", "Convert findings and alerts into accountable work.",
  "Validate material actions before production use.", "Connect infrastructure and application security.",
  "Embed privacy and enterprise risk into operational decisions.", "Produce evidence through everyday operations.",
  "Strengthen recoverability and business resilience.", "Automate suitable activities within customer-approved authority.",
  "Preserve human accountability for material risk and business decisions.",
];
export const PROFILE_MARKET = [
  ["Vulnerabilities without accountable remediation", "Risk persists despite reporting", "Contextualize, validate, assign, remediate and verify."],
  ["SIEM alerts without business context", "Noise competes with material threats", "Correlate telemetry with assets, applications, exceptions and recovery."],
  ["AppSec findings outside engineering work", "Defects age without ownership", "5Pilot sets the rules; ProdSecApps routes findings to developers and assembles release evidence."],
  ["Risk registers disconnected from operations", "Accepted risk does not change monitoring", "5Pilot links technical signals to risk records; PUDICA turns decisions into controls, detections and expiry."],
  ["Backup success without restore proof", "Recovery assumptions remain untested", "Govern restoration, RTO/RPO, dependencies and evidence."],
  ["Audit evidence assembled manually", "High cost and weak freshness", "Produce evidence as a by-product of daily operations."],
];
export const PROFILE_LAYERS = [
  ["1. Customer governance", "Business ownership, data ownership, risk appetite, budgets, material approvals", "Customer board, executives, business and risk owners."],
  ["2. Governance", "5Pilot Governance: risk, ISMS, suppliers, privacy and AppSec policy; CISO as a Service", "Customer owners decide; V Pilot operates selected governance workflows."],
  ["3. Operations", "PUDICA Autonomy (infrastructure), NPDI (workspaces and ITSM), ProdSecApps (applications)", "Self-service, co-managed or fully managed, per the signed RACI."],
  ["4. Technical foundation", "SenseScan, GoldenVault, SecLab validation, identity, endpoint, cloud, applications, data, backup", "Authorised, least-privileged operators; AI has no production credentials."],
  ["5. Independent assurance", "Auditors, certification bodies, assessors and legal counsel", "Independent professionals retain conclusions and decisions."],
];
export const PROFILE_LIFECYCLE = ["Sense", "Context", "Plan", "Validate", "Authorize", "Act", "Verify", "Recover", "Learn"];
export const PROFILE_STAGES = [
  ["Sense and intake", "Ingest findings, alerts, requests, incidents, audit actions and changes.", "Traceable work with an owner."],
  ["Contextualize", "Correlate criticality, exposure, configuration, threat, privacy, dependencies and recovery.", "Business-relevant priority."],
  ["Plan", "Define treatment, acceptance criteria, authority, rollback, recovery and evidence.", "Executable work item."],
  ["Validate", "Use versioned GoldenVault evidence to test eligible actions in a customer-owned test bed, informed by the SecLabs Knowledge Center.", "Action shown to be suitable."],
  ["Authorize and act", "Apply change, risk, segregation-of-duties and customer approval policies.", "Controlled execution."],
  ["Verify, recover and learn", "Confirm closure, service health, monitoring, evidence, residual risk and recovery.", "Verified outcome and improved knowledge."],
];
export const PROFILE_PARTNERS = [
  ["Customer", "Business and data ownership, risk appetite, formal acceptance, budget and material approvals", "Governance facilitation without replacing customer authority."],
  ["ERP / application provider", "Requirements, configuration, engineering, integration, testing and product support", "ProdSecApps, security architecture, access, change and release assurance."],
  ["Independent auditor", "Independent procedures, findings and professional conclusions", "Evidence coordination, access governance and corrective-action tracking."],
  ["Certification body", "Independent audit and certification decision", "Readiness and evidence support without compromising independence."],
  ["Technology provider", "Platform, licensing, warranty, product support and provider SLA", "Service integration, escalation, customer controls and evidence."],
];
export const PROFILE_MEASURES = [
  ["Remediation", "Time to validate, assign, implement, retest and close; exception age and recurrence."],
  ["Monitoring", "Telemetry coverage, detection performance, alert quality, escalation and validation."],
  ["Incident response", "Time to investigate, contain, restore and close corrective actions."],
  ["Applications", "Finding disposition, remediation age, retest results, release evidence and runtime assurance."],
  ["Risk and privacy", "Treatment closure, exception expiry, KRI trends, DPIAs and rights requests."],
  ["Resilience", "Backup success, restoration evidence, exercise completion and RTO/RPO achievement."],
  ["Compliance", "Evidence freshness, control health, audit-action closure and repeat findings."],
  ["Autonomy (PAP)", "Supported coverage and maturity: evidence freshness, validated workflows, detection coverage, recovery readiness and exception ageing. Not a savings claim."],
  ["Workspaces", "Enrolment coverage, assigned versus enforced compliance, patch outcomes and ITSM closure."],
];
export const PROFILE_STANDARDS = [
  ["Security management", "ISO/IEC 27001:2022 and 27002:2022 (including Annex A 5.7 threat intelligence), ISO/IEC 31000 risk process, NIST CSF 2.0."],
  ["Business continuity", "ISO 22301, RTO/RPO, BIA, recovery exercises and corrective actions."],
  ["Privacy", "India DPDPA, GDPR and ISO/IEC 27701 where applicable."],
  ["Payment and assurance", "PCI DSS and SOC 2 readiness, with independent assessors retaining conclusions."],
  ["Microsoft security", "Microsoft Entra ID, Intune, Defender, Conditional Access, BitLocker and Windows Autopilot."],
  ["Application assurance", "ISO/IEC 27034-aligned governance (5Pilot); OWASP ASVS and SAMM; threat modelling, SAST, DAST, SCA and CI/CD controls as scoped (ProdSecApps)."],
  ["Infrastructure operations", "CIS Benchmarks, DISA STIGs, CISA KEV, MITRE ATT&CK, NIST SP 800-61 Rev. 3 and SP 800-34."],
  ["Operations", "ITSM-aligned incident, change, problem, service request, knowledge and continual improvement practices."],
];
