import { PortfolioBlueprint } from "../components/Blueprints";
import { MobileBrief } from "../components/MobileBrief";
import { SolutionFamilies } from "../components/SolutionParts";
import { ResponsibilityMap } from "../components/visuals/Visuals";
import { EmblemStack as VzEmblemStack } from "../components/brand";
import { SOLUTION_FAMILIES } from "../data/solutionStories";
import { ArchitectureExplorer } from "../components/ArchitectureExplorer";
/* PAGE: Home (/)
   Styles: styles/home.css
   Content: data/home.js (BUY_PATHS, HOME_CATEGORIES, lanes, flow), data/services.js */
import "../styles/home.css";
import { Fragment, useRef } from "react";
import { CtaBand } from "../components/CtaBand";
import { Icon } from "../components/Icon";
import { AdoptionJourney } from "../components/StepRail";
import { Btn, Eyebrow, SectionHead } from "../components/atoms";
import { Emblem, Emblem3D, EmblemStack, FiveDMark, ProductLogo, Tile } from "../components/brand";
import { PortfolioArchitecture, SaasAccess } from "../components/FiveD";
import { FIVE_D_SHORT } from "../data/frameworks";
import { productBy } from "../data/portfolio";
import { IntakeFlow, Ladder } from "../components/platform";
import { LogoWall, PortfolioCards } from "../components/Portfolio";
import { StepRail } from "../components/StepRail";
import { WHY_REASONS } from "../data/company";
import { PORTFOLIO_PROMISE, RISK_LOOP } from "../data/portfolio";
import { BUY_PATHS, CYCLE, FLOW, FLOW_BRANCH, FLOW_DELAYS, FRAMEWORK_RAIL, GAP_LEDGER, GAP_PROOF, HANDOFFS, HOME_CATEGORIES, HOME_TOOL_STEPS, LANES, LANE_DELAYS, LANE_STEPS } from "../data/home";
import { bySlug } from "../data/services";
import { useInView, useParallax, useSequence, useTabVisible } from "../hooks/index";
import { COMPARE_TO } from "../lib/config";
import { Link, contactTo } from "../lib/router";

/* ==========================================================================
   HOME · HERO (what customers can delegate; 3D Pilot emblem; value strip)
   ========================================================================== */
export function Hero({ reduced }) {
  const ref = useRef(null);
  const photo = useRef(null);
  const inView = useInView(ref, "80px");
  const tabVisible = useTabVisible();
  const on = !reduced && inView && tabVisible;
  useParallax(photo, 0.1);
  return (
    <section id="top" ref={ref} className="hero" data-motion={on ? "on" : "off"} aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true"><div className="hero__photo anim" ref={photo} /><div className="hero__tint" /><div className="hero__grid" /><div className="hero__glow anim" /><div className="hero__pass anim" /><div className="hero__shade" /></div>
      <div className="wrap hero__in">
        <div className="hero__copy">
          <p className="hero__kicker">Your cybersecurity operating partner</p>
          <h1 id="hero-title"><span className="hero__line">We Pilot Your</span><span className="hero__line hero__line--accent">Security Operations.</span></h1>
          <p className="hero__tagline">Delegate the work. Keep control of the decisions.</p>
          <p className="hero__sub">V Pilot connects organisational risk governance with accountable technical operations across four independently selectable products. Our specialists run the responsibilities you delegate and show what was resolved, what remains exposed and who needs to act. Your leadership keeps policy approval, material production authorisation, formal risk acceptance and release decisions.</p>
          <div className="hero__cta"><Btn to={contactTo("Executive briefing")} variant="cyan">Book an Executive Briefing</Btn><Btn to="/#portfolio" variant="ghost">Explore the Four Products</Btn></div>
          <div className="hero__wall"><p>{PORTFOLIO_PROMISE}</p><LogoWall /></div>
        </div>
        <div className="hero__art">
          <Emblem3D kind="vpilot" size={270} label="V Pilot emblem" />
          <ul className="hero__promise" aria-label="Operational promise">{["Every action owned.", "Every decision governed.", "Every outcome verified."].map((t, i) => (<li key={t} style={{ "--i": i }}><Icon name="check" size={16} />{t}</li>))}</ul>
        </div>
      </div>
    </section>
  );
}
/* HOME · The four products (portfolio) */
function Portfolio() {
  return (
    <section id="portfolio" className="band" aria-labelledby="paths-title">
      <span id="paths" className="anchor" aria-hidden="true" />
      <div className="wrap">
        <SectionHead eyebrow="Four products, one accountable partner" title="Govern risk. Operate infrastructure. Run workspaces. Assure applications." id="paths-title" lead="Each product is a peer under the V Pilot masterbrand with its own licence or service entitlement. Buy the one that fits your first priority. Operate it yourself, co-manage it with V Pilot or delegate defined work fully. Connecting products is optional and authorised, never a bundle." />
        <PortfolioCards paths={BUY_PATHS} />
        <p className="note reveal"><b>No mandatory bundle.</b> Shared records preserve tenant isolation, original record ownership and scoped permissions. Product narratives describe the approved target portfolio; individual capabilities are confirmed as available, pilot or planned during scoping.</p>
        <p className="inline-links reveal"><Link to="/products">See the full portfolio <Icon name="arrow" size={16} /></Link><Link to={COMPARE_TO}>Compare operating models <Icon name="arrow" size={16} /></Link></p>
      </div>
    </section>
  );
}
/* HOME · Four independent operating responsibilities (native visual).
   Clicking a column scrolls to that product's existing card in #portfolio and spotlights it. */
function ResponsibilitiesHome() {
  return (
    <section id="responsibilities" className="band" aria-labelledby="resp-title">
      <div className="wrap">
        <SectionHead eyebrow="How the portfolio fits together" title="Four independent operating responsibilities. One authority: yours." id="resp-title" lead="Each product operates a different part of your estate and keeps its own source of truth. Evidence can be shared by authorised reference, never as execution authority. Select a responsibility to read what it covers." />
        <ResponsibilityMap id="home-resp" target="#portfolio" renderEmblem={(k) => <VzEmblemStack kinds={[k]} size={30} />} LinkComponent={Link} />
      </div>
    </section>
  );
}
/* HOME · Solutions designed around the operating problem */
function SolutionsHome() {
  return (
    <section id="solutions" className="band band--cloud" aria-labelledby="sol-home-title">
      <div className="wrap sx">
        <SectionHead eyebrow="Solutions" title="Start with the problem. We will show you the product." id="sol-home-title" lead="A managed workspace needs a different operating architecture from a hybrid production environment. An application finding needs a different owner from a firewall issue. A board risk decision needs different evidence from an incident response. These are customer problem categories, not extra products." />
        <SolutionFamilies items={SOLUTION_FAMILIES} compact />
        <p className="inline-links reveal"><Link to="/solutions">Browse all solutions <Icon name="arrow" size={16} /></Link><Link to="/solutions/secure-native-workspace#npdi-vs-vdi">NPDI vs VDI decision guide <Icon name="arrow" size={16} /></Link><Link to="/solutions/simulated-cyberops">Simulated CyberOps <Icon name="arrow" size={16} /></Link></p>
      </div>
    </section>
  );
}
/* HOME · Four-product architecture on the 5D operating approach, plus SaaS access */
function ArchitectureHome() {
  return (
    <section id="architecture" className="band band--navy" aria-labelledby="arch-title" data-tone="cyan">
      <div className="wrap">
        <div className="archhead">
          <SectionHead eyebrow="One architecture · four products · five dimensions" title="Governance above. Operations below. Your leadership in control." id="arch-title" lead="5Pilot Governance sets business-level risk criteria and owns risk decisions. PUDICA Autonomy, NPDI and ProdSecApps operate infrastructure, workspaces and applications, and return verified evidence. Together they cover the five essentials of 5-Dimensional Security Operations, while each product stays independently purchasable." />
          <Link to="/resources/frameworks" className="archhead__mark reveal" aria-label="Explore 5-Dimensional Security Operations"><FiveDMark size={150} labels /><span>{FIVE_D_SHORT}</span></Link>
        </div>
        <PortfolioArchitecture />
        <SaasAccess />
        <p className="inline-links reveal"><Link to="/resources/frameworks">Explore 5-Dimensional Security Operations <Icon name="arrow" size={16} /></Link><Link to="/products">See the full portfolio <Icon name="arrow" size={16} /></Link></p>
      </div>
    </section>
  );
}
/* HOME · Integrated risk loop */
function RiskLoopHome() {
  const fp = productBy("5pilot");
  return (
    <section id="risk-loop" className="band band--navy" aria-labelledby="rl-home-title">
      <div className="wrap">
        <SectionHead eyebrow="Integrated risk loop" title="Technical signals become governed decisions, and decisions become verified work." id="rl-home-title" lead="Operational signals from PUDICA, NPDI or ProdSecApps are assessed against your organisation's risk profile in 5Pilot, then linked to a risk record or closed with a documented reason. 5Pilot owns the business decision; the operating product carries it out and returns the evidence." />
        <StepRail items={RISK_LOOP} dark gateLabel="Owner decision" />
        <div className="rlhome reveal"><ProductLogo product={fp} size={34} /><p>Governance owns the decision. Operations own the execution. <b>Each product remains independently purchasable.</b></p><Link className="textlink" to="/5pilot-governance#risk-loop">How 5Pilot governs the loop <Icon name="arrow" size={15} /></Link></div>
      </div>
    </section>
  );
}
/* HOME · How we operate: lanes, one-line operating cycle, framework links */
function CycleLine() {
  const { i, setI, bind } = useSequence(CYCLE.length, [1600]);
  return (
    <div id="cycle" className="cycleline reveal" {...bind}>
      <p className="cycleline__k">Operating cycle</p>
      <ol>{CYCLE.map((c, k) => (<li key={c.k} className={k === i ? "is-active" : k < i ? "is-past" : ""}><button type="button" onClick={() => setI(k)} aria-pressed={k === i}><Icon name={c.icon} size={16} />{c.k}</button></li>))}</ol>
      <p className="cycleline__t">{CYCLE[i].kinds && <EmblemStack kinds={CYCLE[i].kinds} size={22} />}<span><b>{CYCLE[i].k}.</b> {CYCLE[i].t}</span></p>
    </div>
  );
}
function FrameworkRail() {
  return (<ul className="frail">{FRAMEWORK_RAIL.map((f) => (<li key={f.t}><Link to={f.to}><Tile icon={f.icon} mark={f.mark} emblem={f.kind} sm size={20} /><span><b>{f.t}</b>{f.d}</span></Link></li>))}</ul>);
}
function ResponsibilitySection() {
  return (
    <section id="operating-model" className="band" aria-labelledby="om-title">
      <div className="wrap">
        <SectionHead eyebrow="How we operate" title="Delegate the work. Keep control of the decisions." id="om-title" lead="Before work begins, we agree which systems and controls V Pilot will run, who approves material changes and where issues escalate. Our specialists maintain the operating backlog and verify the work we can close. Your leadership retains policy approval, material production authorisation, formal residual-risk acceptance and release decisions. The products evidence and execute only within those boundaries." />
        <OperatingLanes />
        <CycleLine />
        <FrameworkRail />
        <p className="inline-links reveal"><Link to="/services#how-to-engage">Compare SaaS self-service, co-managed and fully managed engagement <Icon name="arrow" size={16} /></Link></p>
      </div>
    </section>
  );
}
function ToolsHome() {
  return (
    <section id="tools" className="band band--navy pudica pudica--page" aria-labelledby="tools-home-title">
      <div className="wrap">
        <SectionHead eyebrow="Work with the tools you already have" title="Turn supported findings and alerts into work someone owns." id="tools-home-title" lead="A scanner finding, security alert, device or identity event, application finding or backup report can start the work. We confirm what can be integrated, imported or reviewed manually. An operator connects the evidence to a service, assigns an owner and defines what will prove closure. Receiving evidence does not grant permission to change a system." />
        <IntakeFlow steps={HOME_TOOL_STEPS} note={<><b>Keeping your existing tools can work, but not every tool or output is supported.</b> Infrastructure connectors and validation mechanics sit on the PUDICA page; device and identity sources on the NPDI page; scanners and pipelines on the ProdSecApps page.</>} />
        <p className="inline-links reveal"><Link to="/pudica-autonomy#validation-architecture">See the Validation Architecture <Icon name="arrow" size={16} /></Link></p>
      </div>
    </section>
  );
}
function AutonomyReadinessHome() {
  return (
    <section id="autonomy-readiness" className="band" aria-labelledby="ar-home-title">
      <div className="wrap">
        <SectionHead eyebrow="PUDICA Autonomy Readiness" title="Expand automation only when the workflow is ready." id="ar-home-title" lead="AI may assist analysis and isolated validation, but it never holds production credentials. Start with observation and recommendations. Progress to human-approved execution, then to policy-governed execution only where repeatability, observability, recovery and human override have been demonstrated. The readiness levels are criteria, not a timetable." />
        <AdoptionJourney id="readiness-home" />
        <div className="ladderbox reveal">
          <div>
            <p className="ladderbox__k">Levels a workflow can qualify for</p>
            <h3>A0 to A5 are not a timetable, and nothing progresses automatically.</h3>
            <p>Each workflow is assessed separately. Novel incidents, irreversible actions, material approvals and formal risk acceptance stay human-accountable.</p>
            <div className="guard guard--stack"><span className="guard__label">Guardrails</span><ul>{["Human override", "Segregation of duties", "Evidence", "Recovery readiness"].map((g) => (<li key={g}>{g}</li>))}</ul></div>
          </div>
          <Ladder />
        </div>
        <p className="inline-links reveal"><Link to="/pudica-autonomy#autonomy-readiness">See the full readiness model <Icon name="arrow" size={16} /></Link><Link to={contactTo("Autonomy readiness assessment")}>Assess autonomy readiness <Icon name="arrow" size={16} /></Link></p>
      </div>
    </section>
  );
}
function ServicesOverview() {
  return (
    <section id="services-overview" className="band band--cloud" aria-labelledby="svc-over-title">
      <div className="wrap">
        <SectionHead eyebrow="Service catalogue" title="Every product comes with defined managed services." id="svc-over-title" lead="Choose the work first, then choose who runs it. Each service names its deliverables, prerequisites, exclusions and the evidence that proves completion. Open a service to see how it works and what you receive." />
        <ul className="svcats svcats--4">
          {HOME_CATEGORIES.map((c, k) => (
            <li key={c.key} className={`svcat svcat--${c.key} tilt reveal`} data-tilt="4" style={{ "--i": k }}>
              <header><ProductLogo product={productBy(c.product)} size={c.product === "pudica" ? 44 : 30} wordmark={false} /><div><p className="svcat__eyebrow">{c.eyebrow}</p><h3>{c.title}</h3></div></header>
              <p className="svcat__copy">{c.copy}</p>
              <p className="svcat__for"><Icon name="users" size={15} />{c.for}</p>
              <ul className="svcat__list">
                {c.slugs.map((slug) => { const it = bySlug(slug); return (<li key={slug}><Link to={`/services/${slug}`}><span><b>{it.name}</b><small>{it.blurb.split(". ")[0].replace(/\.$/, "")}.</small></span><Icon name="arrow" size={15} /></Link></li>); })}
              </ul>
              <p className="svcat__rec"><b>You receive</b>{c.receive}</p>
              <Btn to={c.cta[1]} size="sm">{c.cta[0]}</Btn>
            </li>
          ))}
        </ul>
        <p className="inline-links reveal"><Link to="/services">Browse the full service catalogue <Icon name="arrow" size={16} /></Link><Link to="/services#how-to-engage">Compare engagement options <Icon name="arrow" size={16} /></Link><Link to="/company/profile">Read the company profile <Icon name="arrow" size={16} /></Link></p>
      </div>
    </section>
  );
}
export function Home({ reduced }) {
  return (<><Hero reduced={reduced} /><MobileBrief id="home" full="V Pilot connects organisational risk governance with accountable technical operations across four independently selectable products. Our specialists run the responsibilities you delegate and show what was resolved, what remains exposed and who needs to act. Your leadership keeps policy approval, material production authorisation, formal risk acceptance and release decisions." /><ResponsibilitiesHome /><Portfolio />
      <PortfolioBlueprint id="portfolio-blueprint" /><section className="band" aria-label="Four-product reference architecture"><div className="wrap"><ArchitectureExplorer compact architecture="portfolio" /></div></section><ArchitectureHome /><SolutionsHome /><CisoGap /><ResponsibilitySection /><RiskLoopHome /><ToolsHome /><AutonomyReadinessHome /><ServicesOverview /><CtaBand title="Bring us one operation you need to make more reliable." lead="Tell us whether the priority is risk, infrastructure, workspaces or applications, which system matters most and what your team wants to retain. We'll identify one sensible first step." secondary={["Explore the four products", "/products"]} /></>);
}
/* HOME · The operating gap: six steps, one worked example */
function FindingFlow() {
  const { i, setI, bind } = useSequence(FLOW.length, FLOW_DELAYS);
  const cur = FLOW[i];
  return (
    <div className="flow" {...bind}>
      <ol className="flow__row" style={{ "--n": FLOW.length, "--a": i }}>
        {FLOW.map((s, k) => (
          <li key={s.t} className={`fnode ${k === i ? "is-active" : ""} ${k < i ? "is-past" : ""} ${s.gate ? "is-gate" : ""}`}>
            <button type="button" onClick={() => setI(k)} aria-pressed={k === i}><span className="fnode__ico"><Icon name={s.icon} size={20} /></span><span className="fnode__n">{k + 1}</span><span className="fnode__t">{s.t}</span></button>
          </li>
        ))}
      </ol>
      <div className="flow__detail">
        <p className="flow__caption"><b>{i + 1}. {cur.t}.</b> {cur.d}</p>
        <p className="flow__example"><span>Worked example · a change that closes</span>{cur.ex}</p>
      </div>
      <p className={`flow__branch ${i >= 4 ? "is-on" : ""}`}><Icon name="restore" size={16} /><span>{FLOW_BRANCH}</span></p>
      <ol className="flow__trail" aria-label="The worked example so far">{FLOW.map((s, k) => (<li key={s.t} className={k <= i ? "is-on" : ""}><i /></li>))}</ol>
      <div className="flow__rail"><i className="anim" /><span><Icon name="clipboard" size={14} /> Evidence and executive reporting are outputs throughout the flow.</span></div>
    </div>
  );
}
function CisoGap() {
  return (
    <section id="gap" className="band band--cloud gapx" aria-labelledby="gap-title">
      <div className="wrap">
        <div className="gapx__grid">
          <header className="gap__head reveal">
            <Eyebrow>The operating gap</Eyebrow>
            <h2 id="gap-title">Tools surface issues. Someone still has to close them.</h2>
            <p className="lead">Someone has to confirm which service is affected, decide what can change and verify that the result holds in production. We agree who owns each step before work begins, so your team can tell verified closure from an issue that still needs an owner or a decision.</p>
          </header>
          <ul className="ledger" aria-label="What tools surface, and what must be proven">
            {GAP_LEDGER.map((g, k) => (
              <li key={g.a} className="ledger__row reveal" style={{ "--i": k }}>
                <span className="ledger__ico"><Icon name={g.icon} size={18} /></span>
                <p className="ledger__claim"><span className="ledger__a">{g.a}</span> <span className="ledger__b">{g.b}</span></p>
                <p className="ledger__proof"><small>What we prove instead</small>{g.proof}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="gapx__console reveal">
          <div className="gapx__bar"><span className="gapx__dots" aria-hidden="true"><i /><i /><i /></span><b>Operating record</b><span>Worked example · one finding, six owned steps</span><em>Illustrative</em></div>
          <FindingFlow />
        </div>
        <ul className="gapproof">{GAP_PROOF.map((p, k) => (<li key={p.t} className="gapproof__card tilt reveal" data-tilt="6" style={{ "--i": k }}><span className="gapproof__seal"><Icon name={p.icon} size={24} /></span><p className="gapproof__k">{p.k}</p><h3>{p.t}</h3><p>{p.d}</p></li>))}</ul>
        <div className="whyx reveal">
          <div className="whyx__brand"><span className="whyx__plate"><Emblem kind="vpilot" size={58} /></span><div><p className="eyebrow">Why V Pilot?</p><h3>Someone has to run the work, and prove it.</h3><Link className="textlink" to="/company#why">More about V Pilot <Icon name="arrow" size={15} /></Link></div></div>
          <ol className="whyx__list">{WHY_REASONS.slice(0, 3).map((w, k) => (<li key={w.t}><span className="whyx__n">0{k + 1}</span><span><b>{w.t}</b>{w.d}</span></li>))}</ol>
        </div>
      </div>
    </section>
  );
}
/* HOME · How responsibility works (animated three-lane model) */
function Handoff({ id, step }) {
  const labels = HANDOFFS[id];
  const live = step.conn === id ? step.dir : null;
  return (<div className={`hand hand--${id}`}>{["fwd", "back"].map((d) => (<div key={d} className={`hand__arrow hand__arrow--${d} ${live === d ? "is-on" : ""}`}><span className="hand__label">{labels[d]}</span><span className="hand__line" aria-hidden="true"><i /></span></div>))}</div>);
}
function OperatingLanes() {
  const { i, setI, bind } = useSequence(LANE_STEPS.length, LANE_DELAYS);
  const step = LANE_STEPS[i];
  return (
    <div className="lanes" id="authority" {...bind}>
      <div className="lanes__row">
        {LANES.map((l, k) => (
          <Fragment key={l.key}>
            <article className={`lane lane--${l.key} ${step.lanes.includes(k) ? "is-active" : ""}`}>
              <span className="lane__step" aria-hidden="true">{k + 1}</span>
              <header>{l.kinds ? <EmblemStack kinds={l.kinds} size={30} className="lane__stack" /> : <Tile icon={l.icon} emblem={l.emblem} />}<div><p className="lane__who">{l.who}</p><p className="lane__verb">{l.verb}</p></div></header>
              <p>{l.text}</p>
              <ul className="lane__tags">{l.tags.map((t) => (<li key={t}>{t}</li>))}</ul>
              <p className="lane__out"><span>Output</span>{l.out}</p>
              {l.note && <p className="lane__note">{l.note}</p>}
            </article>
            {k < LANES.length - 1 && <Handoff id={k === 0 ? "a" : "b"} step={step} />}
          </Fragment>
        ))}
      </div>
      <div className="lanes__cap"><ol aria-label="Handoff sequence">{LANE_STEPS.map((s, k) => (<li key={k}><button type="button" className={k === i ? "is-on" : k < i ? "is-past" : ""} aria-label={`Step ${k + 1}: ${s.t}`} aria-pressed={k === i} onClick={() => setI(k)} /></li>))}</ol><p><b>{i + 1}.</b> {step.t}</p></div>
    </div>
  );
}
