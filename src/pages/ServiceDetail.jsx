/* PAGE: Every service page (/services/:slug) across 5Pilot, PUDICA, NPDI, ProdSecApps and specialist engagements
   Styles: styles/service-detail.css
   Content: data/services.js (SERVICES, NT_ENDPOINT) */
import "../styles/service-detail.css";
import { CtaBand } from "../components/CtaBand";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { IndependencePanel } from "../components/ServiceCards";
import { AnchorBtn, Btn, SectionHead } from "../components/atoms";
import { Emblem, ProductLogo, Tile } from "../components/brand";
import { CheckList, FlowChain, KeyCall, ParaGrid, SampleRecord, SpecTable, ThreeCols, UseCases } from "../components/detail";
import { productBy } from "../data/portfolio";
import { GROUPS, GROUP_KIND, GROUP_ROUTE } from "../data/services";
import { Link, contactTo } from "../lib/router";

/* ==========================================================================
   SERVICE DETAIL (one structure for every service)
   Hero > When this fits > What V Pilot delivers > How we work with your team > What it looks like in practice > Evidence and next step
   ========================================================================== */
export function ServiceDetail({ item }) {
  const interest = item.name;
  const product = GROUP_KIND[item.group] ? productBy(GROUP_KIND[item.group]) : null;
  const crumbs = [["Services", "/services"], ...(product ? [[GROUPS[item.group], GROUP_ROUTE[item.group]]] : []), [item.name]];
  return (
    <>
      <PageHero art="contours" crumbs={crumbs} eyebrow={item.eyebrow} title={item.name} lead={<><span className="phero__headline">{item.headline}</span>{item.scope}</>}
        actions={<><Btn to={contactTo(interest)} variant="cyan">{item.cta}</Btn><AnchorBtn href="#practice" variant="ghost">See an example record</AnchorBtn></>}>
        <div className="glass glass--ev">
          {product ? <ProductLogo product={product} size={product.key === "pudica" ? 54 : 36} /> : <Tile icon={item.icon} dark size={30} />}
          {item.code && <p className="glass__code">{item.code}{item.pillar ? ` · Pillar ${item.pillar} of 5` : ""}</p>}
          <p className="glass__k">Evidence you receive</p><p className="glass__v">{item.evidence}</p>
        </div>
      </PageHero>
      

      <section className="band" aria-labelledby="d-fit"><div className="wrap">
        <SectionHead n="2" eyebrow="When this fits" title="Recognise the situation." id="d-fit" />
        <ul className="fits">{item.fits.map((f, k) => (<li key={f} className="fit tilt reveal" data-tilt="4" style={{ "--i": k }}><span className="fit__n">{k + 1}</span><p>{f}</p></li>))}</ul>
      </div></section>

      <section className="band band--cloud" aria-labelledby="d-del"><div className="wrap">
        <SectionHead n="3" eyebrow="What V Pilot delivers" title="The work, and what counts as done." id="d-del" />
        <article className="dwide reveal"><Tile icon={item.icon} /><p>{item.delivers}</p></article>
        {product && (<aside className="pcall reveal"><Emblem kind={product.key} size={34} /><p><b>{product.name}.</b> {product.outcome} {product.boundary} <Link to={product.route}>Product overview</Link></p></aside>)}
          {(item.flow || item.tables || item.bullets || item.paras || item.callouts) && (
            <div id="how-it-runs" className="run">
              <SectionHead eyebrow={item.runEyebrow || "How the work runs"} title={item.runTitle || "From request to verified closure."} id="d-run" lead={item.runLead} />
              {item.flow && <FlowChain items={item.flow} />}
              {item.bullets && <CheckList title={item.bulletsTitle} items={item.bullets} />}
              {item.paras && <ParaGrid items={item.paras} />}
              {(item.tables || []).map((t) => (<SpecTable key={t.title} {...t} />))}
              {(item.callouts || []).map((c) => (<KeyCall key={c.k} label={c.k} text={c.t} />))}
            </div>
          )}
      </div></section>

      <section className="band" aria-labelledby="d-how"><div className="wrap">
        <SectionHead n="4" eyebrow="How we work with your team" title="Who operates, who decides, what is scoped separately." id="d-how" />
        <ThreeCols operates={item.operates} decides={item.decides} separately={item.separately} />
      </div></section>

      <section id="practice" className="band band--cloud" aria-labelledby="d-prac"><div className="wrap">
        <SectionHead n="5" eyebrow="What it looks like in practice" title="One scenario, and the record behind it." id="d-prac" lead="Illustrative scenarios and a sample record, not customer case studies or promised results." />
        <div className="practice"><UseCases cases={item.cases} label="Scenario" /><SampleRecord rec={item.record} /></div>
      </div></section>

      {item.group === "govern" && (<section className="band" aria-labelledby="d-ind"><div className="wrap"><h2 id="d-ind" className="sr-only">Independence</h2><div className="gov2"><IndependencePanel /></div></div></section>)}
      {item.perspectives && (<section className="band" aria-labelledby="d-persp"><div className="wrap">
        <SectionHead eyebrow="One capability, four perspectives" title="Described from each buyer's point of view." id="d-persp" lead="Identity operations appear in several places. It is one capability seen from different buyer perspectives, not duplicate offers." />
        <ul className="persp">{item.perspectives.map(([t, d], k) => (<li key={t} className="persp__card tilt reveal" data-tilt="4" style={{ "--i": k }}><b>{t}</b><p>{d}</p></li>))}</ul>
      </div></section>)}

      <section className="band" aria-labelledby="d-ev"><div className="wrap">
        <SectionHead n="6" eyebrow="Evidence and next step" title="What you receive, and what to bring." id="d-ev" />
        <div className="next">
          <article className="evcard evcard--big reveal"><p className="evcard__k"><Icon name="clipboard" size={16} /> You receive</p><p>{item.evidence}</p><p className="evcard__k evcard__k--b">Bring to the scoping conversation</p><ul className="bringlist">{item.bring.map((b) => (<li key={b}><Icon name="check" size={15} />{b}</li>))}</ul></article>
          <div className="next__side reveal" style={{ "--i": 1 }}>
            <Btn to={contactTo(interest)}>{item.cta}</Btn>
            {item.notice && <p className="notice"><Icon name="alert" size={16} />{item.notice}</p>}
            <p className="eyebrow">Related</p>
            <ul className="rel">{item.related.map(([to, label, why]) => (<li key={to}><Link to={to}><b>{label}</b><span>{why}</span></Link></li>))}</ul>
          </div>
        </div>
      </div></section>
      <CtaBand title={`Discuss ${item.name}.`} lead="Tell us the business priority. We will discuss what V Pilot would run, what your team would approve and what evidence would show progress." primary={[item.cta, contactTo(interest)]} secondary={["Browse all services", "/services"]} note={item.slug === "pudica-respond" ? "Existing customers with an active incident should use their contracted support channel, not the sales form." : undefined} />
    </>
  );
}
