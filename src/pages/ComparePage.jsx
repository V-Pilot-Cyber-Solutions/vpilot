/* PAGE: Compare Operating Models (/products/compare): delivery options, responsibility table, workstreams, quote lines
   Styles: styles/compare.css
   Content: data/compare.js */
import "../styles/compare.css";
import { CtaBand } from "../components/CtaBand";
import { DeliveryChoices, FourQuestions } from "../components/Engagement";
import { PageHero } from "../components/PageHero";
import { StepRail } from "../components/StepRail";
import { AnchorBtn, Btn, SectionHead, Status } from "../components/atoms";
import { CAP_COMPARE, CMP_COLS, CMP_ROWS, CMP_STATUS, PRICING_ROWS } from "../data/compare";
import { ADOPT_STAGES } from "../data/services";
import { contactTo } from "../lib/router";

function StatusWord({ word }) { return <Status tone={CMP_STATUS[word] || "neutral"}>{word}</Status>; }
export function ComparePage() {
  return (
    <>
      <PageHero art="contours" crumbs={[["Products", "/products"], ["Compare Operating Models"]]} eyebrow="Operating models" title="Choose who runs the work."
        lead="Every product can be operated by your team, shared with V Pilot or delegated. The operating model decides who acts on a normal day, who holds the SPOC and what evidence you receive. It never changes who makes material decisions: that stays with your leadership."
        actions={<><AnchorBtn href="#compare-table">See the comparison</AnchorBtn><Btn to={contactTo("Compare operating models")} variant="ghost">Request a Scoped Quote</Btn></>} />
      <section id="delivery-options" className="band" aria-labelledby="dlv-h"><div className="wrap">
        <SectionHead eyebrow="Delivery options" title="Self-service operates. Managed services perform the delegated work." id="dlv-h" lead="Self-service gives your team the product and its support. Co-managed and fully managed engagements add a named SPOC and V Pilot operation of agreed work. Customer leaders retain material approvals and formal risk acceptance." />
        <DeliveryChoices />
        <FourQuestions />
      </div></section>
      <section id="compare-table" className="band band--cloud" aria-labelledby="cmp-h"><div className="wrap">
        <SectionHead eyebrow="Responsibility" title="Who does the work on a normal day, and who acts when automation stops." id="cmp-h" />
        <div className="cmp cmp--5 reveal">
          <table>
            <caption className="sr-only">Operating models compared</caption>
            <thead><tr><th scope="col">Decision</th>{CMP_COLS.map((c) => (<th key={c} scope="col">{c}</th>))}</tr></thead>
            <tbody>{CMP_ROWS.map(([k, ...cells], r) => (<tr key={k} style={{ "--i": r }}><th scope="row">{k}</th>{cells.map((c, i) => (<td key={i} data-label={CMP_COLS[i]}>{c}</td>))}</tr>))}</tbody>
          </table>
        </div>
        <p className="note reveal"><b>Operating model is not hosting.</b> 5Pilot, PUDICA Autonomy and NPDI are delivered as SaaS. Self-service describes who operates the workflows, not where the platform runs. Customer-hosted requirements are discussed individually.</p>
        <p className="note reveal"><b>Implementation and onboarding</b> (assessments, connector setup, validation pilots, documentation and handover) are scoped separately and do not include ongoing operation by V Pilot.</p>
      </div></section>
      <section id="capability-comparison" className="band" aria-labelledby="capc-h"><div className="wrap">
        <SectionHead eyebrow="Capability status" title="What is available, in pilot or planned." id="capc-h" lead="Product narratives describe the approved target portfolio. Each capability is labelled Available, Pilot, In development or Planned, and confirmed in your proposal. A delivery option is never a proxy for feature entitlement." />
        <ul className="cmpleg reveal" aria-label="Status key">{Object.keys(CMP_STATUS).map((w) => (<li key={w}><StatusWord word={w} /></li>))}</ul>
        <div className="cmp cmp--cap reveal">
          <table>
            <caption className="sr-only">Capability status by product and service</caption>
            <thead><tr><th scope="col">Product or service</th><th scope="col">Status</th><th scope="col">Comparison</th></tr></thead>
            <tbody>{CAP_COMPARE.map(([k, st, d], r) => (<tr key={k} style={{ "--i": r }}><th scope="row">{k}</th><td data-label="Status"><StatusWord word={st} /></td><td data-label="Comparison">{d}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="note reveal">Statuses shown are placeholders until management confirms each line. The proposal lists the selected services, their prerequisites and supported integrations. Each product can be bought on its own; shared evidence across products is optional.</p>
      </div></section>
      <section id="pricing" className="band band--cloud" aria-labelledby="pr-h"><div className="wrap">
        <SectionHead eyebrow="Pricing and quotes" title="Quoted by product and scope." id="pr-h" lead="Your proposal distinguishes product subscriptions, onboarding, support and managed delivery, so you can see what you are paying for and who runs each control. Amounts are published only after they are approved." />
        <div className="cmp cmp--price reveal">
          <table>
            <caption className="sr-only">What drives each quote</caption>
            <thead><tr><th scope="col">Quote line</th><th scope="col">Basis</th><th scope="col">What the quote shows</th></tr></thead>
            <tbody>{PRICING_ROWS.map(([k, basis, shows], r) => (<tr key={k} style={{ "--i": r }}><th scope="row"><span className="cmp__line">{k}</span><Btn to={contactTo(`Scoped quote: ${k}`)} size="sm" variant="outline">Request a Scoped Quote</Btn></th><td data-label="Basis">{basis}</td><td data-label="What the quote shows">{shows}</td></tr>))}</tbody>
          </table>
        </div>
        <p className="note reveal">Platform uptime, support response targets and operational coverage are stated separately. One does not imply the others. If an agreement combines services, the platform fee appears once and each control shows which team operates it. Platform activation is not production readiness.</p>
      </div></section>
      <section id="adoption" className="band" aria-labelledby="ado-h"><div className="wrap">
        <SectionHead eyebrow="Adoption" title="Assess → Launch → Operationalise → Scale." id="ado-h" lead="Enter at your current stage and see what you receive at the end of each one." />
        <StepRail items={ADOPT_STAGES} gateLabel="Go/no-go decision" />
        <p className="note reveal">We agree onboarding milestones after discovery. Platform activation, environment connection, workflow validation and authorisation for production use are separate milestones.</p>
      </div></section>
      <CtaBand title="Decide who runs the work, product by product." lead="Bring the product you are considering, your environment and the evidence your leadership needs. We'll confirm the operating model that fits and what your team retains." primary={["Request a Scoped Quote", contactTo("Compare operating models")]} secondary={["Explore the four products", "/products"]} />
    </>
  );
}
