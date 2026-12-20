/* PAGE: Services (/services): catalogue by product, how to engage, proof of concept
   Styles: styles/services.css
   Content: data/services.js (GROUP_INTRO, ENGAGEMENT, ENGAGEMENT_PATTERNS, ADOPT_STAGES) */
import "../styles/services.css";
import { CtaBand } from "../components/CtaBand";
import { DeliveryOptions, EngagementCards, FourQuestions } from "../components/Engagement";
import { PageHero } from "../components/PageHero";
import { LogoWall } from "../components/Portfolio";
import { GroupSection, IndependencePanel } from "../components/ServiceCards";
import { StepRail } from "../components/StepRail";
import { AnchorBtn, Btn, SectionHead } from "../components/atoms";
import { CheckList, KeyCall } from "../components/detail";
import { ADOPT_STAGES, ENGAGEMENT_PATTERNS } from "../data/services";
import { COMPARE_TO } from "../lib/config";
import { contactTo } from "../lib/router";

export function ServicesPage() {
  return (
    <>
      <PageHero art="contours" crumbs={[["Services"]]} eyebrow="V Pilot Services" title="Choose the work, then who runs it."
        lead="Every V Pilot product comes with defined managed services. Each service names its deliverables, prerequisites, exclusions and the evidence that proves completion. Before work starts, we agree what V Pilot will operate, what your leadership will approve and what you will receive."
        actions={<><AnchorBtn href="#catalogue">Browse the catalogue</AnchorBtn><AnchorBtn href="#how-to-engage" variant="ghost">Compare engagement options</AnchorBtn></>}>
        <div className="glass glass--brand glass--wall"><p className="glass__k">Services by product</p><LogoWall /></div>
      </PageHero>
      <div id="catalogue" className="anchor" aria-hidden="true" />
      <GroupSection g="govern" band="band--cloud" extra={<div className="gov2"><IndependencePanel /></div>} cta={["Discuss 5Pilot Governance", contactTo("5Pilot Governance")]} />
      <GroupSection g="pudica" band="" cta={["Scope PUDICA services", contactTo("PUDICA Autonomy")]} />
      <GroupSection g="native" band="band--cloud" cta={["Scope NPDI", contactTo("NPDI")]} />
      <GroupSection g="apps" band="" cta={["Discuss ProdSecApps", contactTo("ProdSecApps")]} />
      <GroupSection g="specialist" band="band--cloud" cta={["Discuss a specialist engagement", contactTo("Executive briefing")]} />
      <section id="how-to-engage" className="band" aria-labelledby="eng-title"><div className="wrap">
        <SectionHead eyebrow="How to engage" title="Choose how much responsibility to delegate." id="eng-title" lead="The same product can be operated by your team, shared with V Pilot or delegated. The statement of work defines assets, access, operating hours, service levels, escalation, third-party responsibilities and handover." />
        <EngagementCards />
        <KeyCall label="How we word every commitment" text="Self-service means your team operates. Co-managed means a signed RACI divides the work. Fully managed means V Pilot performs the agreed workflows. Customer leaders always retain material approvals and formal risk acceptance." />
        <h3 className="subhead">Four questions every scope answers</h3>
        <FourQuestions />
        <CheckList title="Priority entry offers and commercial patterns (quoted by scope)" items={ENGAGEMENT_PATTERNS} />
        <h3 className="subhead">Enter at your current stage</h3>
        <StepRail items={ADOPT_STAGES} gateLabel="Go/no-go decision" />
        <DeliveryOptions />
      </div></section>
      <section id="proof-of-concept" className="band band--cloud" aria-labelledby="poc-title"><div className="wrap split">
        <SectionHead eyebrow="Start small" title="Prove one outcome before committing to a wider programme." id="poc-title" lead="Nominate an executive sponsor, a technical owner and one priority: a risk that needs an owner, an exposure that needs verified closure, a workspace control that needs testing or a release that needs evidence. Agree the permitted evidence, test boundary, approver, stop conditions and success criteria before work begins." />
        <div className="reveal" style={{ "--i": 1 }}>
          <KeyCall label="What leadership receives" text="Results against the agreed criteria, known limitations and a recommendation to scale, refine or stop. Any production work requires separate authority." />
          <p className="inline-links"><Btn to={contactTo("Proof-of-concept scoping discussion")} variant="cyan">Request a Proof-of-Concept Scoping Discussion</Btn></p>
        </div>
      </div></section>
      <CtaBand title="Scope the work you want V Pilot to run." lead="Tell us the risk you need governed, the infrastructure you need operated, the workspaces you need managed or the application you need assured. We'll define the scope, the approval boundaries and how to show completion." primary={["Book an Executive Briefing", contactTo("Executive briefing")]} secondary={["Compare Operating Models", COMPARE_TO]} note="Existing customers with an active incident should use their contracted escalation channel, not the general enquiry form. Do not submit credentials, incident evidence or sensitive customer data through the enquiry form." />
    </>
  );
}
