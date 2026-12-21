
/* ==========================================================================
   V PILOT CYBER SOLUTIONS LLP · vpilot.org
   Masterbrand site for four independently purchasable products:
     5Pilot Governance · PUDICA Autonomy · NativePilot Desktop Infrastructure (NPDI) · ProdSecApps
   Multi-page enterprise site · built-in router · continuous narrative stage
   ========================================================================== */

const BASE_RAW = import.meta.env.BASE_URL;
export const BASE = BASE_RAW.endsWith("/") ? BASE_RAW : BASE_RAW + "/";
export const asset = (file) => `${BASE}assets/${file}`;
export const hrefOf = (to) => (/^(https?:|mailto:|tel:)/.test(to) ? to : BASE + to.replace(/^\//, ""));
/* --- Confirm before launch -------------------------------------------------- */
export const CONTACT_EMAIL = "enquiry@vpilot.org";
export const PHONE = "+91 94423 31700";
export const PHONE_HREF = "tel:+919442331700";
export const ADDRESS = ["V Pilot Cyber Solutions LLP", "Suite No. 12, PulseBay 64", "Subbiah Salai, opposite Railway Station", "Puducherry 605001, India"];
export const MAP_SRC = "https://www.google.com/maps?q=Pulsebay%2064%20Puducherry%20605001&output=embed";
export const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Pulsebay%2064%20Puducherry%20605001";
export const FORM_ENDPOINT = ""; // optional POST endpoint (e.g. Formspree). Empty = opens an email draft for the visitor to send.
const PUDICA_URL = "https://pudica.io";
/* One sign-in entry point for all four SaaS products (5Pilot, PUDICA, NPDI, ProdSecApps).
   Replace with product-specific sign-in URLs only when they are confirmed. */
export const SAAS_SIGNIN = "https://marketplace.pudica.io/landing";
export const PUDICA_SIGNIN = SAAS_SIGNIN; // kept for older imports
export const SITE = "V Pilot";
export const DEFAULT_DESC = "V Pilot Cyber Solutions: four independently selectable products (5Pilot Governance, PUDICA Autonomy, NativePilot Desktop Infrastructure (NPDI) and ProdSecApps) with accountable delivery and customer-controlled decisions.";
export const SOCIAL = [
  ["Facebook", "https://www.facebook.com/VPilotCyberSolutions"],
  ["LinkedIn", "https://www.linkedin.com/company/vpilotcyber"],
  ["X", "https://x.com/vpilotcyber"],
  ["Instagram", "https://www.instagram.com/vpilotcyber"],
  ["GitHub", "https://github.com/V-Pilot-Cyber-Solutions"],
];
/* Campaign (ticker + /offers/dpo-onboarding). enabled:false hides it. Confirm approval, dates and terms before launch. */
/* HOLD (wording standard item 10): the privacy onboarding campaign is disabled. Reinstate it only after eligibility, discount basis, scope, validity and terms are approved:
   set enabled: true and fill badge, discount, service, urgency, cta and interest. While disabled, the header shows a static link to the privacy service instead of a ticker. */
export const OFFER = { enabled: false, badge: "", discount: "", service: "", urgency: "", cta: "", interest: "" };
/* HOLD (items 12, 13, 14): no consent manager is installed. When one is, set CONSENT_MANAGER = true and connect the "vpilot:open-cookie-settings" event. */
export const CONSENT_MANAGER = false;
/* HOLD (item 15): publish internship duration, week plan and priority-consideration wording only after HR confirms duration, stipend, IP, confidentiality and applicant-data handling. */
export const INTERNSHIP_TERMS_CONFIRMED = false;
const TRIAL_LABEL = "Free Trial";
const TRIAL_INTEREST = "Free trial";
export const HEADER_CTA = { label: "Book an Executive Briefing", interest: "Executive briefing" }; // switch to { label: TRIAL_LABEL, interest: TRIAL_INTEREST } only when the trial, eligibility and fulfilment are approved
export const SITE_URL = "https://vpilot.org";
export const COMPARE_TO = "/products/compare";
/* Published paths that moved. Checked as "path#hash" first, then "path". An incoming hash is kept when the target has none. */
export const REDIRECTS = {
  "/operating-model": "/#operating-model",
  "/how-we-operate": "/#operating-model",
  "/operating-model#authority": "/#authority",
  "/operating-model#cycle": "/#cycle",
  "/operating-model#structure": "/company#co-structure",
  "/operating-model/frameworks": "/resources/frameworks",
  "/operating-model/engagement": "/services#how-to-engage",
  "/solutions/npdi-vs-vdi": "/solutions/secure-native-workspace#npdi-vs-vdi",
  "/solutions/zpilot-cloud": "/solutions/secure-native-workspace#endpoint-boundary",
  "/solutions/integrated-vulnerability-remediation": "/solutions/simulated-cyberops",
  "/5pilot": "/5pilot-governance",
  "/governance": "/5pilot-governance",
  "/native-pilot": "/nativepilot",
  "/npdi": "/nativepilot",
  "/solutions/nativetrust": "/nativepilot",
  "/solutions/nativetrust-endpoint": "/nativepilot",
  "/products/nativetrust": "/nativepilot",
  "/products/nativetrust-endpoint": "/nativepilot",
  "/services/nativetrust-endpoint": "/nativepilot",
  "/products/5pilot-cloud": "/products/compare",
  "/products/5pilot-cloud#cloud-it-support": "/products/compare#compare-table",
  "/products/5pilot-cloud#workforce-identity-endpoint": "/nativepilot",
  "/products/5pilot-cloud#managed-security-ops": "/pudica-autonomy",
  "/products/5pilot-cloud#audit-readiness-evidence": "/5pilot-governance",
  "/services/grc-as-a-service": "/5pilot-governance",
  "/services/certification-readiness": "/services/isms-compliance-certification-readiness",
  "/services/enterprise-risk-vendor-assurance": "/services/enterprise-risk-threat-intelligence",
  "/services/privacy-operations-dpo-support": "/services/privacy-data-ai-governance",
  "/services/vulnerability-compliance-remediation-management": "/services/pudica-remediate",
  "/services/vulnerability-remediation": "/services/pudica-remediate",
  "/services/vulnerability-configuration-management": "/services/pudica-remediate",
  "/services/security-baselines-configuration-drift": "/services/pudica-compliance",
  "/services/managed-detection-siem-operations": "/services/pudica-siem",
  "/services/incident-readiness-response": "/services/pudica-respond",
  "/services/backup-recovery-assurance": "/services/pudica-recover",
  "/services/managed-identity-it-operations": "/services/it-support-itsm",
  "/services/managed-iam-operations": "/services/it-support-itsm",
  "/services/digital-forensics-investigation": "/services/digital-forensics-training-investigations",
  "/services#executive-governance": "/services#5pilot-governance",
  "/services#grc-as-a-service": "/services#5pilot-governance",
  "/services#managed-security-operations": "/services#pudica-services",
  "/services#specialist-solutions": "/services#specialist-practice",
  "/services#specialist-engagements": "/services#specialist-practice",
  "/pudica-autonomy/architecture": "/pudica-autonomy#validation-architecture",
  "/pudica-autonomy/readiness": "/pudica-autonomy#autonomy-readiness",
  "/pudica-autonomy#workstreams": "/pudica-autonomy#capabilities",
  "/offers/dpo-onboarding": "/services/privacy-data-ai-governance",
  "/security-disclosure": "/security-policy#vulnerability-reporting",
  "/resources/5d-security-operations": "/resources/frameworks",
  "/resources/frameworks#prodsecops": "/resources/frameworks#five-essentials",
};
