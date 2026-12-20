/* ==========================================================================
   FRAMEWORKS · 5-Dimensional Security Operations (5D) + ProdSecApps lifecycle
   5D replaces the retired "ProdSecOps" framework name. It is V Pilot's
   integrated operations approach: a method, not a product or certification.
   The element-to-dimension mapping is held here so it can be changed in one place.
   ========================================================================== */
export const FW = {
  apps: { name: "PROD SEC APPS", short: "ProdSecApps", m1: "#6d4cff", m2: "#e08bff", words: ["Design", "Build", "Test", "Release", "Operate", "Retire"] },
};

export const FIVE_D_NAME = "5-Dimensional Security Operations";
export const FIVE_D_PROMISE = "Every living thing depends on five essentials at once: solid ground held in place by gravity, air to breathe, water to sustain and heal, space to grow, and fire, the energy that powers every action. None of them works alone. Neither does security.";
export const FIVE_D_SHORT = "Five essentials, operated together. None of them works alone, and neither does security.";

/* key = element glyph; kinds = product emblems that lead the dimension. */
export const FIVE_D = [
  { key: "earth", element: "Earth", nature: "Solid ground, held in place by gravity", dim: "Govern", line: "Risk criteria, policy and accountable decisions that hold every other activity in place.", kinds: ["5pilot"], lead: "5Pilot Governance", proof: "Approved risk criteria, owned decisions, and residual risk accepted with an expiry." },
  { key: "air", element: "Air", nature: "The air we breathe, without pause", dim: "Observe", line: "Continuous visibility of actual configuration, telemetry and threat-informed detection.", kinds: ["pudica"], lead: "PUDICA Autonomy · Compliance and SIEM", proof: "Deviation registers, detection coverage and alerts that have been tested." },
  { key: "water", element: "Water", nature: "Water sustains and heals", dim: "Respond & Recover", line: "Contain, remediate and restore, then prove the business service is healthy again.", kinds: ["pudica", "5pilot"], lead: "PUDICA Autonomy · Integrated Vulnerability Remediation, Incident Response and Resilience, governed by 5Pilot", proof: "Incident timelines, retests and restoration exercises with open gaps visible." },
  { key: "space", element: "Space", nature: "Room to grow", dim: "Workspace", line: "Governed native workspaces where people work securely and the organisation can scale.", kinds: ["nativepilot"], lead: "NPDI", proof: "Enforced device compliance, access-policy registers and closed ITSM records." },
  { key: "fire", element: "Fire", nature: "The energy that powers every action", dim: "Build", line: "Applications that power the business, assured from design through runtime.", kinds: ["prodsecapps"], lead: "ProdSecApps", proof: "Threat models, retests and release-security evidence for the release owner." },
];

export const FIVE_D_CYCLE = ["Discover", "Assess", "Prioritise", "Validate", "Authorise", "Act", "Observe", "Recover", "Verify", "Improve"];
export const FIVE_D_DOMAINS = [
  ["Earth · Govern", "Enterprise risk, policy, exceptions, supplier and privacy governance, control health and management reporting."],
  ["Air · Observe", "Secure configuration, vulnerability exposure, SIEM telemetry, threat intelligence and detection engineering."],
  ["Water · Respond & Recover", "Incident response, validated remediation, change, problem, backup, recovery, BCP and DR."],
  ["Space · Workspace", "Entra ID, Conditional Access, privileged access, Intune, endpoint compliance, secure remote work and IT support."],
  ["Fire · Build", "Application architecture, DevSecOps pipelines, developer remediation, release evidence and runtime assurance."],
];
export const FIVE_D_PRACTICES = [
  ["One shared backlog", "Findings, alerts, support, change, incidents, backup failures, risk treatments and audit actions enter one owned record."],
  ["Risk in context", "Priority considers business impact, severity, exposure, exploit activity, actual state, existing controls and recovery."],
  ["Validation before production", "High-risk remediation, detection, rollback and recovery are tested in an isolated environment where practical."],
  ["Authority before action", "A passing test is not permission. The designated approver decides, and execution stays within delegated authority."],
  ["Evidence-based closure", "Implementation alone is insufficient; retest, service health, monitoring, recovery and residual risk are checked."],
  ["Continual improvement", "Verified outcomes update risk records, procedures, detections, playbooks, controls and automation eligibility."],
];
export const PRODSECAPPS_DOMAINS = [
  ["Portfolio governance", "Inventory, business and technical ownership, criticality, classification, supplier and lifecycle."],
  ["Required Level of Trust", "Risk-proportionate security, privacy, monitoring, evidence and recovery requirements."],
  ["Secure acquisition", "Supplier assurance, contractual controls, provenance, data use, support and exit."],
  ["Architecture and privacy", "Threat modelling, trust boundaries, identity, authorization, cryptography and privacy by design."],
  ["DevSecOps", "SAST, DAST, SCA, API, secrets, container, Kubernetes, IaC and CI/CD controls."],
  ["Engineering remediation", "Validation, root cause, code and dependency correction, regression, retest and evidence."],
  ["Production assurance", "Release gates, exceptions, runtime monitoring, incidents, recovery and retirement."],
];
