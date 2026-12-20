/* Compare operating models · /products/compare */
export const CMP_COLS = ["SaaS self-service", "Co-managed", "Fully managed", "Executive & specialist"];
export const CMP_ROWS = [
  ["Day-to-day operator", "Your team, using the licensed product", "Your team and V Pilot, divided by a signed RACI", "V Pilot, within contracted hours and authority", "A named V Pilot specialist for the agreed deliverables"],
  ["Single point of contact", "Standard product support; no assigned SPOC", "Named SPOC", "Named SPOC", "Named engagement lead"],
  ["Who executes a production change", "Your team", "The party named in the RACI for that activity", "V Pilot, within delegated authority; material changes need your approval", "Not applicable unless separately scoped"],
  ["What you retain", "All operations and decisions", "Material decisions, owners, access and approvals", "Material decisions, oversight and dependencies", "Decisions; deliverables are recommendations"],
  ["Evidence", "Product records and reports", "Shared backlog, RACI evidence and verification", "Operating backlog, exceptions, verification and reviews", "Reports, decision packs and acceptance records"],
  ["Not implied", "Managed operations or a SPOC", "Unrestricted authority or 24/7 coverage", "Risk acceptance, release approval or 24/7 unless contracted", "Statutory appointment or audit conclusions"],
];
export const CMP_STATUS = { Available: "verified", Pilot: "pending", "In development": "neutral", Planned: "open" };
/* Capability status: publish only after management confirms each line. Default is "Pilot" until verified. */
export const CAP_COMPARE = [
  ["5Pilot Governance", "Pilot", "Five pillars and CISO as a Service. Confirm which SaaS workflows are generally available before publication."],
  ["Compliance Management", "Pilot", "Configuration acquisition and benchmark assessment for supported targets."],
  ["Integrated SIEM Monitoring", "Pilot", "Supported SIEM environments and connectors only."],
  ["Autonomous Incident Response", "Pilot", "Playbook exercises and coordinated response within contracted hours."],
  ["Integrated Vulnerability Remediation", "Pilot", "Isolated validation and approved execution for supported technologies."],
  ["NextGen Resilience Management", "Pilot", "Recovery drills; business-data backup uses separate technologies."],
  ["NPDI", "Pilot", "Verified Intune policy management in Microsoft tenants; broader workspace modules by scope."],
  ["ProdSecApps", "Pilot", "Supported scanners, repositories and pipelines; licences are separate."],
];
export const PRICING_ROWS = [
  ["5Pilot Governance", "Quoted by scope", "SaaS subscription, selected pillars, managed GRC workflows, and CISO as a Service where chosen."],
  ["PUDICA Autonomy", "Quoted by scope", "Selected services, in-scope assets, integrations, retention, and the operating model for each service."],
  ["NPDI", "Quoted by scope", "Tenants, device and user counts, workspace modules, ITSM hours and the operating model."],
  ["ProdSecApps", "Quoted by scope", "Applications in scope, service families, supported tools and the retest and release cadence."],
  ["Implementation & specialist", "Quoted by scope", "Assessments, onboarding, migrations and specialist engagements with their own acceptance criteria."],
];
