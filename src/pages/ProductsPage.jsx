/* PAGE: Products overview (/products)
   Styles: styles/products.css, styles/portfolio.css
   Content: data/portfolio.js, data/solutions.js, data/services.js (ADOPT_STAGES) */
import "../styles/products.css";
import { CtaBand } from "../components/CtaBand";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { EntryOffers, LogoWall, PortfolioCards } from "../components/Portfolio";
import { StepRail } from "../components/StepRail";
import { AnchorBtn, Btn, SectionHead } from "../components/atoms";
import { Emblem, EmblemStack, ProductEmblem, Tile } from "../components/brand";
import { KeyCall, SpecTable } from "../components/detail";
import { AUTHORITY, PORTFOLIO_PROMISE, PRODUCT_BOUNDARIES } from "../data/portfolio";
import { ADOPT_STAGES } from "../data/services";
import { PRODUCT_CAPS, PRODUCT_SOLUTIONS } from "../data/solutions";
import { COMPARE_TO } from "../lib/config";
import { Link, contactTo } from "../lib/router";
import { PrinciplesStrip } from "./ProductPages";

export function ProductsPage() {
  return (
    <>
      <PageHero art="soc" crumbs={[["Products"]]} eyebrow="The V Pilot portfolio" title="Four products. One accountable partner."
        lead={<><span className="phero__headline">{PORTFOLIO_PROMISE}</span>Govern risk with 5Pilot, operate threat-informed infrastructure CyberOps with PUDICA Autonomy, run secure native workspaces with NPDI and assure applications with ProdSecApps. Buy one product, or several. Operate it yourself, or delegate defined work to V Pilot.</>}
        actions={<><AnchorBtn href="#portfolio">Explore the products</AnchorBtn><Btn to={COMPARE_TO} variant="ghost">Compare operating models</Btn></>}>
        <div className="glass glass--brand glass--wall"><Emblem kind="vpilot" size={64} /><p className="glass__k">We Pilot Your Security Operations</p><LogoWall /></div>
      </PageHero>
      <section id="portfolio" className="band" aria-labelledby="pf-h"><div className="wrap">
        <SectionHead eyebrow="Portfolio" title="Peers under one masterbrand. No mandatory bundle." id="pf-h" lead="Each product has its own licence or service entitlement. A common account and authorised evidence references can connect them, while tenant isolation, original record ownership and scoped permissions are preserved." />
        <PortfolioCards />
      </div></section>
      <section id="principles" className="band band--cloud" aria-labelledby="pr-h"><div className="wrap">
        <SectionHead eyebrow="Operating principles" title="Four principles every product follows." id="pr-h" />
        <PrinciplesStrip />
        <SpecTable title="Accountability boundaries" cols={["Party", "Primary authority"]} rows={AUTHORITY} />
      </div></section>
      <section id="boundaries" className="band" aria-labelledby="bd-h"><div className="wrap">
        <SectionHead eyebrow="Product boundaries" title="Distinct roles, so nothing is sold twice." id="bd-h" lead="Governance, infrastructure operations, workspace operations and application assurance stay distinct. Where two products touch the same control, the agreement names one operator and one evidence owner." />
        <SpecTable title="What each product is for" cols={["Product", "Buyer outcome", "Boundary"]} rows={PRODUCT_BOUNDARIES} />
      </div></section>
      <section id="capabilities" className="band band--cloud" aria-labelledby="cap-h"><div className="wrap">
        <SectionHead eyebrow="Capabilities" title="Every service, by product." id="cap-h" lead="Open any service to see when it fits, what V Pilot delivers, who decides and what evidence you receive." />
        <div className="capgroups capgroups--4">{PRODUCT_CAPS.map((g, k) => (
          <article key={g.title} className={`capgroup capgroup--${g.kind} tilt reveal`} data-tilt="4" style={{ "--i": k }}>
            <h3><ProductEmblem kind={g.kind} size={30} />{g.title}</h3>
            <ul>{g.links.map(([t, to]) => (<li key={t}><Link to={to}>{t} <Icon name="arrow" size={14} /></Link></li>))}</ul>
          </article>))}</div>
      </div></section>
      <section id="solutions" className="band" aria-labelledby="sol-h"><div className="wrap">
        <SectionHead eyebrow="Solutions" title="Start with the outcome you need." id="sol-h" lead="Some outcomes sit inside one product. Others combine two, such as 5Pilot policy with ProdSecApps assurance. Choose the outcome, then the products and services that achieve it." />
        <ul className="sol sol--three">{PRODUCT_SOLUTIONS.map((s, i) => (
          <li key={s.t} className="sol__card tilt reveal" data-tilt="5" style={{ "--i": i % 3 }}>
            {s.kinds ? <EmblemStack kinds={s.kinds} size={40} className="sol__emb" /> : <Tile icon={s.icon} />}<p className="sol__tag">{s.tag}</p><h3>{s.t}</h3><p>{s.d}</p>
            <Link className="textlink" to={s.to}>{s.cta} <Icon name="arrow" size={15} /></Link>
          </li>))}</ul>
      </div></section>
      <section id="entry-offers" className="band band--cloud" aria-labelledby="eo-h"><div className="wrap">
        <SectionHead eyebrow="Entry assessments" title="One assessment per product, to prove value first." id="eo-h" lead="Proof of value assesses evidence freshness, verified remediation, detection-test success, patch and compliance outcomes, application finding disposition, recovery exercises and the full cost of service against your own baseline." />
        <EntryOffers />
        <KeyCall label="Claim discipline" text="We do not promise fixed savings, global support coverage or unconditional automation. Measured outcomes require a customer baseline." />
      </div></section>
      <section id="adoption" className="band" aria-labelledby="ad-h"><div className="wrap">
        <SectionHead eyebrow="Adoption" title="Assess, launch, operationalise, scale." id="ad-h" lead="Enter at your current stage and see what you receive at the end of each one. Elapsed time alone does not move a workflow into automation." />
        <StepRail items={ADOPT_STAGES} gateLabel="Go/no-go decision" />
      </div></section>
      <CtaBand title="Choose the product that fits your first priority." lead="Tell us whether the priority is risk, infrastructure, workspaces or applications. We'll recommend one entry assessment, not a bundle." primary={["Book an Executive Briefing", contactTo("Executive briefing")]} secondary={["Compare operating models", COMPARE_TO]} />
    </>
  );
}
