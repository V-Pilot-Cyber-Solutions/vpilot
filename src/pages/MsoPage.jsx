/* PAGE: Managed services (/managed-security-operations)
   Delegated operations across the four products, with named SPOC and RACI.
   Styles: styles/services.css, styles/portfolio.css
   Content: data/portfolio.js, data/services.js */
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { ServiceCard } from "../components/ServiceCards";
import { AnchorBtn, Btn, SectionHead } from "../components/atoms";
import { ProductLogo, Tile } from "../components/brand";
import { SpecTable } from "../components/detail";
import { PRODUCTS } from "../data/portfolio";
import { byGroup } from "../data/services";
import { COMPARE_TO } from "../lib/config";
import { Link, contactTo } from "../lib/router";

const MANAGED_ROWS = [
  ["5Pilot Governance", "GRC as a Service across selected pillars; CISO as a Service for leadership", "Risk acceptance, policy approval, statutory appointments"],
  ["PUDICA Autonomy", "Integrated Vulnerability Remediation at the core, extended by Compliance Management, Integrated SIEM Monitoring, Autonomous Incident Response and NextGen Resilience Management workflows within contracted hours", "Material production change, containment and return to service"],
  ["NPDI", "Endpoint, access and ITSM operations with bulk-synced, verified policy changes", "Device, access and data policy; exceptions"],
  ["ProdSecApps", "Findings normalisation, remediation coordination, retests and release evidence", "Code changes (developers) and production release"],
];
export function MsoPage() {
  return (
    <>
      <PageHero art="contours" crumbs={[["Services", "/services"], ["Managed services"]]} eyebrow="Managed services" title="Delegate the work. Keep control of the decisions."
        lead={<><span className="phero__headline">Co-managed or fully managed, across any of the four products.</span>V Pilot operates the activities you delegate within named coverage and change authority, under a named SPOC, and reports what was verified, what remains open and who needs to act.</>}
        actions={<><AnchorBtn href="#responsibilities">See what you can delegate</AnchorBtn><Btn to={contactTo("Executive briefing")} variant="ghost">Scope managed services</Btn></>} />
      <section id="responsibilities" className="band band--cloud" aria-labelledby="mso-list"><div className="wrap">
        <SectionHead eyebrow="What you can delegate" title="Managed operations, product by product." id="mso-list" lead="Each product keeps its own boundary. Where two products touch the same control, the agreement names one operator and one evidence owner." />
        <SpecTable title="Delegation by product" cols={["Product", "What V Pilot can operate", "What you always decide"]} rows={MANAGED_ROWS} />
        <ul className="mlogos">{PRODUCTS.map((p, k) => (<li key={p.key} className="reveal" style={{ "--i": k }}><Link to={p.route}><ProductLogo product={p} size={p.key === "pudica" ? 48 : 34} /><span>{p.role}</span></Link></li>))}</ul>
      </div></section>
      <section className="band" aria-labelledby="mso-pudica"><div className="wrap">
        <SectionHead eyebrow="Most-delegated operations" title="PUDICA CyberOps services, operated by V Pilot." id="mso-pudica" lead="With Integrated Vulnerability Remediation at the core, the PUDICA services are the most frequently delegated. Each can be operated by your team, co-managed or fully managed." />
        <ul className="cards">{byGroup("pudica").map((s, i) => (<ServiceCard key={s.slug} s={s} i={i} />))}</ul>
      </div></section>
      <section className="band band--cloud" aria-labelledby="chg-title"><div className="wrap split">
        <SectionHead eyebrow="Delivery practice" title="Controlled change is how V Pilot delivers safely, not another service to buy." id="chg-title" lead="A change is proposed, validated where eligible, approved, executed in the agreed window and verified, whatever the product." />
        <ul className="points points--stack">{[["refresh", "Infrastructure (PUDICA)", "Validated in isolation, approved, executed by a least-privileged runner and retested in production."], ["laptop", "Workspaces (NPDI)", "Approved policy versions, bulk-synced to target devices, with enforced state verified."], ["code", "Applications (ProdSecApps)", "Developers fix; ProdSecApps retests; the release owner decides."]].map(([ic, t, d], k) => (<li key={t} className="point tilt reveal" data-tilt="4" style={{ "--i": k }}><Tile icon={ic} sm size={22} /><h3>{t}</h3><p>{d}</p></li>))}</ul>
      </div></section>
      <CtaBand title="Scope the operations you want to delegate." lead="Name the product, systems, coverage hours and change authority. We will confirm what V Pilot runs, what your team still approves and what evidence you will receive." primary={["Scope managed services", contactTo("Executive briefing")]} secondary={["Compare operating models", COMPARE_TO]} note="Existing customers with an active incident should use their contracted escalation channel." />
    </>
  );
}
