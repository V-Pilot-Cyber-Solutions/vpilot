/* ENDPOINT BOUNDARY · NPDI, PUDICA Autonomy and the zPilot Cloud delivery model.
   One source of truth; the NPDI page, PUDICA page, solution page and Ask V Pilot read it. */
export const ENDPOINT_BOUNDARY_LEAD = "Three names touch the endpoint estate, so we are explicit about who does what. NPDI owns every employee device and the IT service around it. zPilot Cloud is how NPDI can be delivered with a serverless-oriented operating core, not a separate product. PUDICA's endpoint capability analyses and validates endpoint exposures as part of Integrated Vulnerability Remediation, and approved fixes for employee devices are applied through NPDI's governed change path.";
export const ENDPOINT_BOUNDARY_COLS = ["Responsibility", "NPDI (NativePilot Desktop Infrastructure)", "PUDICA Autonomy (endpoint capability)", "zPilot Cloud (NPDI delivery model)"];
export const ENDPOINT_BOUNDARY_ROWS = [
  ["Employee device enrolment, Intune policy and compliance", "Operates under your approved policy", "Not operated", "Same NPDI service, delivered with a serverless-oriented operating core"],
  ["Conditional Access and workspace access boundaries", "Designs, tests and enforces after your approval", "Not operated", "Same NPDI service"],
  ["Software, patch and browser controls on employee devices", "Packages, deploys and verifies", "Supplies threat-informed priority and validated fix guidance", "Same NPDI service"],
  ["Endpoint vulnerability and configuration findings", "Receives the approved change and verifies device state", "Analyses, classifies and validates in isolation (SecLab)", "Not a separate finding source"],
  ["Servers, network, perimeter and cloud infrastructure", "Outside scope", "Operates within approved authority", "Outside scope"],
  ["ITSM requests, lifecycle events and endpoint incidents", "Operates", "Escalates suspected exploitation to Autonomous Incident Response", "Same NPDI service"],
  ["Policy approval, material change and risk acceptance", "Your leadership decides", "Your leadership decides", "Your leadership decides"],
];
export const ENDPOINT_BOUNDARY_RULES = [
  ["One owner per device change", "A change to an employee device has exactly one operating owner, NPDI, even when PUDICA identified and validated the fix."],
  ["One delivery choice, not two products", "Choosing zPilot Cloud changes how NPDI is hosted and operated, not what NPDI does or who approves it. Serverless-oriented does not mean no cloud infrastructure, no processing or no retention; those are defined in your agreement."],
  ["Independent purchase", "NPDI can be bought without PUDICA, and PUDICA without NPDI. Without NPDI, endpoint fixes validated by PUDICA are handed to your own device team as approved change records."],
];
