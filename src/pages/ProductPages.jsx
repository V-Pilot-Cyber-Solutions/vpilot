import { ArchitectureExplorer } from "../components/ArchitectureExplorer";
/* PAGES: 5Pilot Governance (/5pilot-governance), NPDI (/nativepilot), ProdSecApps (/prodsecapps)
   Styles: styles/portfolio.css (+ shared components)
   Content: data/productPages.js, data/portfolio.js, data/services.js */
import "../styles/service-detail.css";
import { CtaBand } from "../components/CtaBand";
import { MobileBrief } from "../components/MobileBrief";
import { AppSecLifecycle, FivePillars, NpdiVsVdi, NpdiWorkflow } from "../components/visuals/Visuals";
import { Icon } from "../components/Icon";
import { OnPageBar } from "../components/OnPageBar";
import { PageHero } from "../components/PageHero";
import { ServiceCard } from "../components/ServiceCards";
import { StepRail } from "../components/StepRail";
import { AnchorBtn, Btn, SectionHead } from "../components/atoms";
import { Emblem3D, FrameworkMark, ProductLogo, Tile } from "../components/brand";
import { FlowChain, KeyCall, ParaGrid, SpecTable, ThreeCols } from "../components/detail";
import { PRINCIPLES, RISK_LOOP, productBy } from "../data/portfolio";
import { APPS_LIFECYCLE, APPS_OWNERSHIP, APPS_PIPELINE, APPS_SECTIONS, ENGAGE_5P, FIVEPILOT_SECTIONS, FIVEPILOT_WHY, NATIVE_CHANGE, NATIVE_MODELS, NATIVE_OUTCOMES, NATIVE_SECTIONS, NATIVE_USECASES, NIST_ROWS, VDI_ROWS } from "../data/productPages";
import { APPS_SERVICES, CISO, NATIVE_SERVICES, PILLARS } from "../data/services";
import { ENDPOINT_BOUNDARY_COLS, ENDPOINT_BOUNDARY_LEAD, ENDPOINT_BOUNDARY_ROWS, ENDPOINT_BOUNDARY_RULES } from "../data/boundaries";
import { COMPARE_TO } from "../lib/config";
import { Link, contactTo } from "../lib/router";

/* ---------- shared product-page parts ---------- */
function ProductHero({ product, title, lead, actions, brief }) {
  return (
    <>
    <PageHero art="soc" crumbs={[["Products", "/products"], [product.name]]} eyebrow={`${product.role} · ${product.domain}`} title={title} lead={lead} actions={actions}>
      <div className={`glass glass--brand glass--product glass--${product.key}`}>
        {product.key === "prodsecapps" ? <FrameworkMark kind="apps" size={250} labels /> : <Emblem3D kind={product.key} size={170} label={`${product.name} emblem`} />}
        <ProductLogo product={product} size={product.key === "pudica" ? 64 : 52} />
        <p className="glass__v">{product.tagline}</p>
      </div>
    </PageHero>
    {brief && <MobileBrief id={brief} full={lead} />}
    </>
  );
}
function PointGrid({ items, cols = 4 }) {
  return (<ul className={`points points--${cols}`}>{items.map((p, k) => (<li key={p.t} className="point tilt reveal" data-tilt="5" style={{ "--i": k % 4 }}><Tile icon={p.icon} sm size={22} /><h3>{p.t}</h3><p>{p.d}</p></li>))}</ul>);
}
function EntryOffer({ product }) {
  const [name, d] = product.entry;
  return (
    <section id="start" className="band band--cloud" aria-labelledby="start-title"><div className="wrap split">
      <SectionHead eyebrow="Start here" title={`Begin with the ${name}.`} id="start-title" lead={`${d} Nominate an executive sponsor, a technical owner and one priority. Agree the permitted evidence, approver, stop conditions and success criteria before work begins.`} />
      <div className="reveal" style={{ "--i": 1 }}>
        <KeyCall label="What leadership receives" text="Results against the agreed criteria, known limitations and a recommendation to scale, refine or stop. Any production work requires separate authority." />
        <p className="inline-links"><Btn to={contactTo(`Entry assessment: ${name}`)} variant="cyan">Request the {name}</Btn><Link to={COMPARE_TO}>Compare operating models <Icon name="arrow" size={16} /></Link></p>
      </div>
    </div></section>
  );
}
function Boundaries({ product, operates, decides, separately, lead }) {
  return (
    <section id="boundaries" className="band" aria-labelledby="bd-title"><div className="wrap">
      <SectionHead eyebrow="Boundaries" title="Clear about what it does, and what it doesn't." id="bd-title" lead={lead} />
      <ThreeCols operates={operates} decides={decides} separately={separately} labels={[`${product.short} operates`, "Your leadership decides", `Outside ${product.short}`]} />
    </div></section>
  );
}

/* ==========================================================================
   5PILOT GOVERNANCE
   ========================================================================== */
export function FivePilotPage() {
  const p = productBy("5pilot");
  return (
    <>
      <ProductHero brief="5pilot" product={p} title="Five governance disciplines. One accountable risk vision."
        lead={<><span className="phero__headline">Understand enterprise risk and operate accountable governance.</span>{p.lead}</>}
        actions={<><AnchorBtn href="#pillars">Explore the five pillars</AnchorBtn><Btn to={contactTo("5Pilot Governance")} variant="ghost">Book a 5Pilot briefing</Btn></>} />
      <OnPageBar items={FIVEPILOT_SECTIONS} />
      <section className="band" aria-labelledby="w5-title"><div className="wrap">
        <SectionHead eyebrow="Why 5Pilot" title="Governance that knows what is actually happening." id="w5-title" lead="5Pilot owns business-level risk criteria, evaluation, treatment and acceptance workflows. It stays independent of any one technology, and connects to technical evidence only when you authorise it." />
        <PointGrid items={FIVEPILOT_WHY} />
      </div></section>

      <section id="five-pillars" className="band" aria-labelledby="five-pillars-title"><div className="wrap">
        <SectionHead eyebrow="Five disciplines at a glance" title="Five pillars carry one accountable risk vision." id="five-pillars-title" lead="Each discipline connects requirements to evidence, owners and decisions. CISO as a Service is separate executive leadership across all five, not a sixth pillar." />
        <FivePillars id="fivepilot-pillars" />
      </div></section>
      <section id="pillars" className="band band--cloud" aria-labelledby="pl-title"><div className="wrap">
        <SectionHead eyebrow="The five pillars" title="Five buyer-recognisable disciplines. Commission any one." id="pl-title" lead="The five pillars are a brand taxonomy, not ISO requirements or mandatory subscriptions. Each has its own deliverables, prerequisites and decision rights." />
        <ol className="pillars">{PILLARS.map((s, k) => (
          <li key={s.slug} className="pillar tilt reveal" data-tilt="4" style={{ "--i": k }}>
            <span className="pillar__n">{s.pillar}</span><p className="pillar__code">{s.code}</p>
            <Tile icon={s.icon} sm size={22} /><h3>{s.name}</h3><p>{s.blurb}</p>
            <p className="pillar__ev"><b>Evidence</b>{s.evidence}</p>
            <Link className="textlink" to={`/services/${s.slug}`}>Explore pillar {s.pillar} <Icon name="arrow" size={15} /></Link>
          </li>))}</ol>
        <article className="pillarx reveal">
          <div><p className="pillar__code">{CISO.code} · cross-pillar service</p><h3>{CISO.name}</h3><p>{CISO.blurb} {CISO.callouts[0].t}</p></div>
          <Btn to={`/services/${CISO.slug}`} size="sm">Explore CISO as a Service</Btn>
        </article>
      </div></section>

      <section id="risk-loop" className="band band--navy" aria-labelledby="rl-title"><div className="wrap">
        <SectionHead eyebrow="Integrated risk loop" title="Technical signals become governed decisions." id="rl-title" lead="Operational signals and technical risk context from PUDICA, NPDI or ProdSecApps are assessed against each organisation's risk profile, then linked to a risk record or closed with a documented reason. 5Pilot owns the business decision; the operating product carries it out." />
        <StepRail items={RISK_LOOP} dark gateLabel="Owner decision" />
        <p className="note note--dark reveal"><b>Supports an ISO/IEC 31000-aligned risk process.</b> Alignment describes how the workflow is organised. It is not a certification, and integration with other V Pilot products is optional and requires your authorisation.</p>
      </div></section>

      <section id="nist" className="band" aria-labelledby="ni-title"><div className="wrap">
        <SectionHead eyebrow="NIST CSF 2.0" title="Govern sits with 5Pilot. Operations sit with the product that runs them." id="ni-title" lead="A practical mapping of the NIST Cybersecurity Framework 2.0 functions to the V Pilot portfolio. It shows where each function is most naturally operated, not a claim of conformance." />
        <SpecTable title="Where each CSF function is operated" cols={["CSF 2.0 function", "Primary V Pilot product", "What it contributes"]} rows={NIST_ROWS} />
      </div></section>

      <section id="engage" className="band band--cloud" aria-labelledby="en-title"><div className="wrap">
        <SectionHead eyebrow="How to engage" title="Software, managed governance or executive leadership." id="en-title" lead="Choose the subscription, the managed service, or both. Each is scoped separately so nothing is bought twice." />
        <ParaGrid items={ENGAGE_5P} />
      </div></section>

      <Boundaries product={p} lead="5Pilot is organisational governance. It is not technical AppSec scanning, infrastructure operations or an independent audit."
        operates={["Risk methodology, registers and treatment tracking", "ISMS calendar, evidence index and readiness reporting", "Supplier, privacy and AI-use records", "AppSec policy, release criteria and exception register"]}
        decides={["Risk appetite and formal acceptance", "Policy approval and organisational declarations", "Statutory appointments", "Application release authority"]}
        separately={["Certification and attestation (independent bodies)", "Technical operations (PUDICA, NPDI, ProdSecApps)", "Legal advice"]} />
      <EntryOffer product={p} />
      <section className="band"><div className="wrap"><ArchitectureExplorer architecture="5pilot" compact /></div></section>
      <CtaBand title="Give leadership the evidence to fund, correct or accept." lead="Bring your risk register, an upcoming audit or a supplier concern. We'll show which pillar to start with and what your owners would decide." primary={["Book a 5Pilot briefing", contactTo("5Pilot Governance")]} secondary={["See all products", "/products"]} />
    </>
  );
}

/* ==========================================================================
   NATIVEPILOT
   ========================================================================== */
export function NativePilotPage() {
  const p = productBy("nativepilot");
  return (
    <>
      <ProductHero brief="npdi" product={p} title="Manage the endpoint. Govern access. Operate the workspace."
        lead={<><span className="phero__headline">Govern native employee workspaces and everyday IT for cloud-first and hybrid organisations.</span>{p.lead}</>}
        actions={<><AnchorBtn href="#services">See the managed services</AnchorBtn><Btn to={contactTo("NPDI demo")} variant="ghost">Request an NPDI demo</Btn></>} />
      <OnPageBar items={NATIVE_SECTIONS} />
      <section id="outcomes" className="band" aria-labelledby="no-title"><div className="wrap">
        <SectionHead eyebrow="Outcomes" title="Centrally governed controls on the devices people already use." id="no-title" lead="NPDI applies centrally governed controls to enrolled native devices: business-account access, approved URLs and software, least-privilege operation, customer-specific access boundaries and reviewable evidence." />
        <PointGrid items={NATIVE_OUTCOMES} />
        <p className="note reveal"><b>5D operating discipline.</b> NPDI leads the Space dimension of <Link to="/resources/frameworks">5-Dimensional Security Operations</Link>: governed request, validation, approval, implementation, verification and evidence for every material change.</p>
      </div></section>

      <section id="services" className="band band--cloud" aria-labelledby="ns-title"><div className="wrap">
        <SectionHead eyebrow="Managed services" title="Three managed families. One operating record." id="ns-title" lead="Buy NPDI as self-service, co-managed or fully managed. Recurring managed contracts include a named SPOC; hours, volumes and SLAs are agreed explicitly." />
        <ul className="cards">{NATIVE_SERVICES.map((s, k) => (<ServiceCard key={s.slug} s={s} i={k} />))}</ul>
      </div></section>

      <section id="npdi-workflow" className="band" aria-labelledby="npdi-workflow-title"><div className="wrap">
        <SectionHead eyebrow="Endpoint and identity workflow" title="Six governed stages, from enrolment to evidence." id="npdi-workflow-title" lead="Every device follows the same path. Policy is approved before it is assigned, compliance is verified on the device, and every change leaves a service record." />
        <NpdiWorkflow id="npdi-wf" />
      </div></section>
      <section id="change" className="band band--navy" aria-labelledby="nc-title"><div className="wrap">
        <SectionHead eyebrow="Governed change" title="Every policy change is deliberate and auditable." id="nc-title" lead="Policy and configuration changes follow one governed path. After an approved policy is implemented, applicable target devices are bulk-synced so the change takes effect promptly, then enforced state is verified on the devices themselves." />
        <StepRail items={NATIVE_CHANGE} dark gateLabel="Customer approval" />
      </div></section>

      <section id="vdi" className="band" aria-labelledby="nv-title"><div className="wrap">
        <SectionHead eyebrow="NPDI vs VDI" title="A risk-based alternative to some VDI use cases, not all of them." id="nv-title" lead="Many organisations adopt VDI to control access, software and data. Where workloads can run safely on supported native endpoints, NPDI provides workspace governance without hosted desktops. Where contractual, technical or regulatory requirements call for true isolation or remote execution, dedicated or hosted environments remain the right answer." />
        <NpdiVsVdi id="npdi-vdi" />
        <SpecTable title="Control categories compared" cols={["Control category", "Typical VDI approach", "NPDI approach", "When isolation is still needed"]} rows={VDI_ROWS} />
        <KeyCall label="Workspace governance, not workspace isolation" text="NPDI governs how native devices are used. It does not replace isolated or remote execution where those are required, and it does not claim to replace every VDI capability." />
      
        <p className="inline-links reveal"><Link to="/solutions/secure-native-workspace">Read the full Secure Native Workspace solution <Icon name="arrow" size={16} /></Link><Link to="/solutions/secure-native-workspace#privacy">What we document for privacy <Icon name="arrow" size={16} /></Link></p>
      </div></section>

      <section id="use-cases" className="band band--cloud" aria-labelledby="nu-title"><div className="wrap">
        <SectionHead eyebrow="Use cases" title="Where NPDI fits first." id="nu-title" />
        <PointGrid items={NATIVE_USECASES} />
      </div></section>

      <section id="models" className="band" aria-labelledby="nm-title"><div className="wrap">
        <SectionHead eyebrow="Cloud-first and hybrid" title="One operating model for both." id="nm-title" lead="NPDI keeps the same governed operating model whether your organisation is fully cloud-managed or still runs on-premises identity and applications." />
        <ParaGrid items={NATIVE_MODELS} />
      </div></section>

      <section id="endpoint-boundary" className="band band--cloud" aria-labelledby="eb-title"><div className="wrap">
        <SectionHead eyebrow="NPDI · PUDICA · zPilot Cloud" title="One owner for every employee device." id="eb-title" lead={ENDPOINT_BOUNDARY_LEAD} />
        <SpecTable title="Who operates what on the endpoint estate" cols={ENDPOINT_BOUNDARY_COLS} rows={ENDPOINT_BOUNDARY_ROWS} />
        <ParaGrid items={ENDPOINT_BOUNDARY_RULES} />
      </div></section>

      <Boundaries product={p} lead="NPDI is endpoint and workspace policy administration. It is not infrastructure SOC ownership, and it depends on supported Microsoft licensing and devices."
        operates={["Intune enrolment, policy assignment and compliance verification", "Conditional Access and workspace boundaries, tested before enforcement", "Software, patch, browser and data controls where licensed", "ITSM requests, lifecycle events and endpoint incidents"]}
        decides={["Device management, encryption and access policy", "Approved applications and URLs", "Exceptions and their expiry", "Material policy changes"]}
        separately={["Infrastructure CyberOps (PUDICA)", "Microsoft licences", "Universal zero-trust certification", "Isolated or remote-execution environments"]} />
      <EntryOffer product={p} />
      <section className="band"><div className="wrap"><ArchitectureExplorer architecture="nativepilot" compact /></div></section>
      <CtaBand title="See NPDI in your Microsoft tenant." lead="Bring your device estate, licences and the controls your customers or regulators expect. We'll show what can be governed natively and what still needs isolation." primary={["Request an NPDI demo", contactTo("NPDI demo")]} secondary={["Compare operating models", COMPARE_TO]} />
    </>
  );
}

/* ==========================================================================
   PRODSECAPPS
   ========================================================================== */
export function ProdSecAppsPage() {
  const p = productBy("prodsecapps");
  return (
    <>
      <ProductHero brief="prodsecapps" product={p} title="Application security beyond the scanner report."
        lead={<><span className="phero__headline">Coordinate application assurance from design through runtime.</span>{p.lead}</>}
        actions={<><AnchorBtn href="#services">See the assurance services</AnchorBtn><Btn to={contactTo("ProdSecApps")} variant="ghost">Book a ProdSecApps briefing</Btn></>} />
      <OnPageBar items={APPS_SECTIONS} />
      <section id="assurance-loop" className="band band--cloud" aria-labelledby="assurance-loop-title"><div className="wrap">
        <SectionHead eyebrow="Design & Build · Assure & Release · Operate & Improve" title="The application assurance loop." id="assurance-loop-title" lead="Threat modelling before code, normalised findings, developer-owned fixes, retests, release evidence and runtime review that feeds the next design. Your release authority decides; 5Pilot owns the policy." />
        <AppSecLifecycle id="apps-loop" />
      </div></section>
      <section id="lifecycle" className="band" aria-labelledby="al-title"><div className="wrap split">
        <SectionHead eyebrow="Iterative assurance" title="An infinity loop, because assurance never finishes at release." id="al-title" lead="The ProdSecApps identity communicates iterative assurance, not governance authority. 5Pilot owns the AppSec rules, developers own code changes and customer release owners authorise deployment." />
        <div className="reveal" style={{ "--i": 1 }}><div className="fwshow"><FrameworkMark kind="apps" size={380} labels /></div><FlowChain items={APPS_LIFECYCLE} label="ProdSecApps lifecycle" /></div>
      </div></section>

      <section id="services" className="band band--cloud" aria-labelledby="as-title"><div className="wrap">
        <SectionHead eyebrow="Assurance services" title="Four service families, from design to runtime." id="as-title" lead="Each family is independently selectable and measured against your application-security policy, whether that comes from 5Pilot or your own standard." />
        <ul className="cards cards--2">{APPS_SERVICES.map((s, k) => (<ServiceCard key={s.slug} s={s} i={k} />))}</ul>
      </div></section>

      <section id="pipeline" className="band band--navy" aria-labelledby="ap-title"><div className="wrap">
        <SectionHead eyebrow="Independent development, governed security" title="Security clearance without taking over the codebase." id="ap-title" lead="ProdSecApps works alongside independent development teams. Security approval is not business release authority: the customer's release owner decides, and alerts return to developers as backlog." />
        <StepRail items={APPS_PIPELINE} dark gateLabel="Release owner decides" />
      </div></section>

      <section id="ownership" className="band" aria-labelledby="ao-title"><div className="wrap">
        <SectionHead eyebrow="Who owns what" title="Five parties, five clear responsibilities." id="ao-title" />
        <SpecTable title="Application security responsibilities" cols={["Party", "Responsibility"]} rows={APPS_OWNERSHIP} />
        <p className="inline-links reveal"><Link to="/solutions/application-trust">See how 5Pilot and ProdSecApps work together <Icon name="arrow" size={16} /></Link></p>
      </div></section>

      <Boundaries product={p} lead="ProdSecApps is technical assurance. It is not code ownership, formal release approval or a guarantee against zero-day exploits."
        operates={["Threat models and design finding registers", "Normalised SAST, DAST, SCA and secrets findings", "Developer remediation coordination and retests", "Release assurance packs and runtime review"]}
        decides={["Code changes (developers)", "Production release (release owner)", "Risk acceptance for open findings", "Testing authorisation and rules of engagement"]}
        separately={["Organisation-wide AppSec policy (5Pilot)", "Scanner and WAF licences", "Independent penetration-test conclusions", "Infrastructure package remediation (PUDICA)"]} />
      <EntryOffer product={p} />
      <section className="band"><div className="wrap"><ArchitectureExplorer architecture="prodsecapps" compact /></div></section>
      <CtaBand title="Turn findings into evidenced release decisions." lead="Bring one application, its pipeline and its next release date. We'll show what evidence your release owner would receive." primary={["Book a ProdSecApps briefing", contactTo("ProdSecApps")]} secondary={["See all products", "/products"]} />
    </>
  );
}
/* Shared principle strip (used on the products overview). */
export function PrinciplesStrip() { return <PointGrid items={PRINCIPLES} />; }
