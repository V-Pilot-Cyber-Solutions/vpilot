/* PAGES: Solution stories (/solutions/secure-native-workspace · /simulated-cyberops · /governance-appsec)
   and the Solutions hub (/solutions). Content: data/solutionStories.js */
import "../styles/solutions.css";
import { CtaBand } from "../components/CtaBand";
import { Icon } from "../components/Icon";
import { OnPageBar } from "../components/OnPageBar";
import { PageHero } from "../components/PageHero";
import { BlueprintFigure, CapabilityStatus, FaqList, NumberedPoints, ScenarioTimeline, SolutionFamilies, SourceList, StatusLegend, TruthLadder } from "../components/SolutionParts";
import { Visual } from "../components/visuals/Visuals";
import { AnchorBtn, Btn, SectionHead } from "../components/atoms";
import { EmblemStack } from "../components/brand";
import { KeyCall, ParaGrid, SpecTable } from "../components/detail";
import { SOLUTIONS_HUB, SOLUTION_FAMILIES } from "../data/solutionStories";
import { SOLUTIONS } from "../data/solutions";
import { Link, contactTo } from "../lib/router";

const NAV = { serverless: "Serverless-oriented", responsibilities: "Responsibilities", architecture: "Architecture", workflow: "Workflow", "npdi-vs-vdi": "NPDI vs VDI", "iso-5pilot": "ISO and 5Pilot", privacy: "Privacy", "endpoint-boundary": "Endpoint boundary", faq: "FAQ", core: "The core", scenario: "Scenario", services: "Services", siem: "SIEM", response: "Response", resilience: "Resilience", decisions: "Who decides", disciplines: "Disciplines", appsec: "AppSec", ownership: "Ownership", figure: "Portfolio", related: "Related" };
const BAND = { light: "band", cloud: "band band--cloud", navy: "band band--navy" };

function Section({ s, slug }) {
  return (
    <section id={s.id} className={BAND[s.tone] || "band"} aria-labelledby={`${s.id}-t`}>
      <div className="wrap sx">
        <SectionHead eyebrow={s.eyebrow} title={s.title} id={`${s.id}-t`} lead={s.lead} />
        {s.paras && (<div className="prose__body sx__prose reveal">{s.paras.map((p) => (<p key={p}>{p}</p>))}</div>)}
        {s.figure && <BlueprintFigure name={s.figure} id={`${slug}-${s.id}`} />}
        {s.visual && <Visual name={s.visual} id={`${slug}-${s.id}-vz`} LinkComponent={Link} />}
        {s.points && <NumberedPoints items={s.points} />}
        {s.timeline && <ScenarioTimeline stages={s.timeline} />}
        {s.ladder && <TruthLadder items={s.ladder} />}
        {s.table && <SpecTable title={s.table.title} cols={s.table.cols} rows={s.table.rows} />}
        {s.rules && <ParaGrid items={s.rules} />}
        {s.callout && <KeyCall label={s.callout[0]} text={s.callout[1]} />}
        {s.faq && <FaqList items={s.faq} />}
        {s.refs && <SourceList keys={s.refs} />}
      </div>
    </section>
  );
}

export function SolutionStoryPage({ story }) {
  const nav = story.sections.filter((s) => NAV[s.id]).map((s) => [s.id, NAV[s.id]]);
  nav.push(["related", NAV.related]);
  return (
    <>
      <PageHero art="soc" crumbs={[["Solutions", "/solutions"], [story.name]]} eyebrow={story.eyebrow} title={story.h1} lead={story.lead}
        actions={<><Btn to={contactTo(story.interest)} variant="cyan">{story.cta.primary}</Btn><Btn to="/architecture" variant="ghost">Explore the architecture</Btn></>}>
        <div className="glass glass--brand glass--product sx-glance">
          <EmblemStack kinds={story.kinds} size={46} />
          <CapabilityStatus status={story.status} />
          <p className="glass__k">At a glance</p>
          <ul>{story.glance.map((g) => (<li key={g}><Icon name="check" size={15} />{g}</li>))}</ul>
        </div>
      </PageHero>
      <OnPageBar items={nav} />
      {story.sections.map((s) => (<Section key={s.id} s={s} slug={story.slug} />))}
      <section id="related" className="band band--cloud" aria-labelledby="related-t">
        <div className="wrap sx">
          <SectionHead eyebrow="Related" title="Go deeper." id="related-t" />
          <ul className="sx__related reveal">{story.related.map(([to, t]) => (<li key={to}><Link to={to}>{t} <Icon name="arrow" size={14} /></Link></li>))}</ul>
          <StatusLegend />
        </div>
      </section>
      <CtaBand title={story.cta.title} lead={story.cta.lead} primary={[story.cta.primary, contactTo(story.interest)]} secondary={["Browse all solutions", "/solutions"]} />
    </>
  );
}

export function SolutionsHubPage() {
  return (
    <>
      <PageHero art="soc" crumbs={[["Solutions"]]} eyebrow="Solutions" title={SOLUTIONS_HUB.h1} lead={SOLUTIONS_HUB.lead}
        actions={<><AnchorBtn href="#families">See the solution families</AnchorBtn><Btn to="/architecture" variant="ghost">Explore the architecture</Btn></>}>
        <div className="glass glass--brand glass--product sx-glance">
          <EmblemStack kinds={["5pilot", "pudica", "nativepilot", "prodsecapps"]} size={42} />
          <p className="glass__k">How to read this page</p>
          <ul><li><Icon name="check" size={15} />Start with the problem you need solved.</li><li><Icon name="check" size={15} />Each solution points to the product that owns it.</li><li><Icon name="check" size={15} />Products stay independently selectable.</li></ul>
        </div>
      </PageHero>
      <section id="families" className="band" aria-labelledby="fam-t">
        <div className="wrap sx">
          <SectionHead eyebrow="Five solution families" title="Choose by the question you are trying to answer." id="fam-t" lead="These are recommended customer problem categories. They are not five additional mandatory products." />
          <SolutionFamilies items={SOLUTION_FAMILIES} />
        </div>
      </section>
      <section id="figure" className="band band--navy" aria-labelledby="fig-t">
        <div className="wrap sx">
          <SectionHead eyebrow="Across the portfolio" title="Four independent responsibilities under your authority." id="fig-t" lead="Governance records sit with 5Pilot. Operational evidence comes from the product that does the work. Evidence references are optional and never carry execution authority." />
          <BlueprintFigure name="portfolio" id="hub-portfolio" />
        </div>
      </section>
      <section id="all" className="band band--cloud" aria-labelledby="all-t">
        <div className="wrap sx">
          <SectionHead eyebrow="All solution pages" title="Go straight to the detail." id="all-t" />
          <ul className="sx__related sx__related--wide reveal">
            <li><Link to="/solutions/secure-native-workspace">Secure Native Workspace, with NPDI vs VDI <Icon name="arrow" size={14} /></Link></li>
            <li><Link to="/solutions/simulated-cyberops">Simulated CyberOps and Integrated Vulnerability Remediation <Icon name="arrow" size={14} /></Link></li>
            <li><Link to="/solutions/governance-appsec">Governance and Application Security Governance <Icon name="arrow" size={14} /></Link></li>
            {SOLUTIONS.map((s) => (<li key={s.slug}><Link to={`/solutions/${s.slug}`}>{s.name} <Icon name="arrow" size={14} /></Link></li>))}
          </ul>
        </div>
      </section>
      <CtaBand title="Tell us the problem. We will point to the product." lead="Bring one operating problem and one thing your leadership must still decide. We will recommend the product, the engagement model and the evidence you would receive." primary={["Book an Executive Briefing", contactTo("Executive briefing")]} secondary={["Compare operating models", "/products/compare"]} />
    </>
  );
}
