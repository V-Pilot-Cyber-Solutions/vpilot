/* PAGE: 5-Dimensional Security Operations and the ProdSecApps lifecycle (/resources/frameworks)
   Styles: styles/frameworks.css, styles/premium.css
   Content: data/frameworks.js (FIVE_D, FIVE_D_CYCLE, FIVE_D_DOMAINS, FIVE_D_PRACTICES, PRODSECAPPS_DOMAINS) */
import "../styles/frameworks.css";
import { CtaBand } from "../components/CtaBand";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { AnchorBtn, SectionHead } from "../components/atoms";
import { ElementGlyph, EmblemStack, FiveDMark, FrameworkMark, ProductChip } from "../components/brand";
import { FiveDWheel } from "../components/FiveD";
import { FlowChain, KeyCall, SpecTable } from "../components/detail";
import { FIVE_D, FIVE_D_CYCLE, FIVE_D_DOMAINS, FIVE_D_NAME, FIVE_D_PRACTICES, FIVE_D_PROMISE, FW, PRODSECAPPS_DOMAINS } from "../data/frameworks";
import { Link } from "../lib/router";

export function FrameworksPage() {
  return (
    <>
      <PageHero art="contours" crumbs={[["Resources", "/resources"], [FIVE_D_NAME]]} eyebrow="Our integrated operations approach" title="Five essentials. Operated together."
        lead={<><span className="phero__headline">{FIVE_D_NAME} (5D)</span>{FIVE_D_PROMISE} 5D is how V Pilot connects governance, observation, response and recovery, workspaces and applications into one accountable operating approach. It is a method, not a separate product, standard or certification label.</>}
        actions={<><AnchorBtn href="#five-essentials">The five dimensions</AnchorBtn><AnchorBtn href="#prodsecapps" variant="ghost">ProdSecApps lifecycle</AnchorBtn></>}>
        <div className="glass glass--fived"><FiveDMark size={300} labels /></div>
      </PageHero>

      <section id="five-essentials" className="band" aria-labelledby="fd5-title"><div className="wrap">
        <SectionHead eyebrow="The five dimensions" title="Nature never relies on one essential. Neither should security." id="fd5-title" lead="A 360-degree view describes what you can see. 5D describes the five conditions a living organisation needs at the same time, and names the product and the people that keep each one healthy. Each dimension has a leading product, a defined owner and evidence that proves it is working." />
        <ol className="fived-grid">{FIVE_D.map((d, k) => (
          <li key={d.key} className={`fdcard fdcard--${d.key} tilt reveal`} data-tilt="4" style={{ "--i": k }}>
            <div className="fdcard__top"><span className="fdcard__glyph"><ElementGlyph name={d.key} size={30} /></span><span className="fdcard__n">0{k + 1}</span></div>
            <p className="fdcard__el">{d.element}<small>{d.nature}</small></p>
            <h3>{d.dim}</h3>
            <p>{d.line}</p>
            <div className="fdcard__lead"><EmblemStack kinds={d.kinds} size={26} /><span>{d.lead}</span></div>
            <p className="fdcard__proof"><b>Evidence</b>{d.proof}</p>
          </li>))}</ol>
      </div></section>

      <section id="interdependence" className="band band--navy" aria-labelledby="fdi-title"><div className="wrap">
        <SectionHead eyebrow="None of them works alone" title="One risk loop runs through all five dimensions." id="fdi-title" lead="A drifted configuration (Air) becomes a governed risk decision (Earth), a validated correction and tested recovery (Water), an enforced workspace control (Space) or a release condition (Fire). The products stay independently purchasable; the dimensions stay connected through authorised, tenant-scoped evidence." />
        <FiveDWheel />
      </div></section>

      <section id="framework-detail" className="band" aria-labelledby="fd-title"><div className="wrap">
        <SectionHead eyebrow="How 5D works" title="Operating practice and scope, dimension by dimension." id="fd-title" lead="5D integrates risk governance, configuration assurance, detection, response, remediation, recovery, workspace operations and application assurance through one production-aware approach, with explicit owners and evidence-based closure." />
        <h3 className="subhead subhead--left">The 5D operating cycle</h3>
        <FlowChain items={FIVE_D_CYCLE} label="5D operating cycle" />
        <SpecTable title="5D operational scope" cols={["Dimension", "Operational scope"]} rows={FIVE_D_DOMAINS} />
        <SpecTable title="How 5D works in practice" cols={["Practice", "Operational rule"]} rows={FIVE_D_PRACTICES} />
        <KeyCall label="Definition of done" text="Technical closure confirmed. Service health verified. Monitoring validated. Evidence preserved. Residual risk reviewed by its owner. Recovery checked where relevant." />
      </div></section>

      <section id="prodsecapps" className="band band--cloud" aria-labelledby="psa-title"><div className="wrap">
        <SectionHead eyebrow="The Fire dimension in depth" title="ProdSecApps: assure applications from design through runtime." id="psa-title" lead="ProdSecApps is V Pilot's application security operations product and runs as an iterative loop. Define who owns each web, mobile, API, SaaS and business application, what security it requires, and what evidence is needed to release, operate, recover or retire it. Informed by ISO/IEC 27034 concepts; application owners retain engineering and release authority." />
        <div className="fw fw--single">
          <article className="fw__card fw__card--apps reveal"><FrameworkMark kind="apps" size={340} labels /><p className="fw__tag"><ProductChip kind="prodsecapps" /> <span>/ application security operations</span></p><h3>One lifecycle loop: {FW.apps.words.join(", ")}.</h3><p className="card__ev"><b>Proof object</b>A release gate or application risk treatment record. ISO/IEC 27034-informed governance describes an approach, not an endorsement or certification.</p><Link className="textlink" to="/solutions/application-trust">Explore Application Trust <Icon name="arrow" size={15} /></Link></article>
        </div>
        <SpecTable title="ProdSecApps operational scope" cols={["Domain", "Operational scope"]} rows={PRODSECAPPS_DOMAINS} />
        <p className="note reveal">Organisation-wide AppSec policy is 5Pilot Pillar 5, Application Security Governance. <Link to="/prodsecapps">ProdSecApps</Link> performs technical assurance against that policy. Developers retain code and regression testing, and the designated release owner retains release authority.</p>
        <p className="note note--quiet reveal"><b>Naming.</b> Earlier V Pilot material used the name ProdSecOps for the production-security operating discipline. That framework name is retired; read it as {FIVE_D_NAME} (5D).</p>
      </div></section>
      <CtaBand title="Find the weakest of your five essentials." lead="Tell us which dimension worries you most: governance, visibility, response and recovery, workspaces or applications. We'll identify a sensible first step and the entry assessment that proves value." secondary={["Explore the four products", "/products"]} />
    </>
  );
}
