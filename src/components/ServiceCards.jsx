import { Icon } from "./Icon";
import { Btn, SectionHead } from "./atoms";
import { ProductLogo } from "./brand";
import { CARD_ORDER, GROUPS, GROUP_ANCHOR, GROUP_INTRO, GROUP_KIND, GROUP_ROUTE, byGroup, bySlug } from "../data/services";
import { productBy } from "../data/portfolio";
import { Link } from "../lib/router";

/* ==========================================================================
   Service catalogue components
   ========================================================================== */
export const briefLink = (s) => `/services/${s}`;
export function ServiceCard({ s, i = 0 }) {
  return (
    <li className={`card card--${s.group} tilt reveal`} data-tilt="5" style={{ "--i": i % 3 }}>
      <p className="card__group"><Icon name={s.icon} size={16} />{s.eyebrow}{s.code && <span className="card__code">{s.code}</span>}</p>
      <h3>{s.name}</h3>
      <p className="card__scope">{s.blurb}</p>
      <p className="card__ev"><b>Example evidence</b>{s.evidence}</p>
      <Link className="card__cta" to={briefLink(s.slug)}>Explore this service <Icon name="arrow" size={16} /></Link>
    </li>
  );
}
export function IndependencePanel() {
  return (
    <aside className="indep reveal" style={{ "--i": 2 }} aria-label="Independence statement">
      <p className="indep__k"><Icon name="shield" size={16} /> Independence</p>
      <h3>V Pilot supports readiness, control operation, evidence and corrective action.</h3>
      <p>Certification, attestation and formal audit conclusions remain with independent bodies. 5Pilot coordinates evidence and priorities; it does not award certification, take on a formal DPO's independent judgement or accept risk on your behalf. Customer leadership retains risk acceptance.</p>
    </aside>
  );
}
export function GroupSection({ g, band, extra, cta }) {
  const items = CARD_ORDER[g] ? CARD_ORDER[g].map(bySlug) : byGroup(g);
  const [title, lead] = GROUP_INTRO[g];
  const product = GROUP_KIND[g] ? productBy(GROUP_KIND[g]) : null;
  return (
    <section id={GROUP_ANCHOR[g]} className={`band ${band || ""}`} aria-labelledby={`${g}-title`} data-tone={{ govern: "gold", pudica: "green", native: "blue", apps: "violet", specialist: "teal" }[g]}>
      <div className="wrap">
        <div className="grouphead">
          <SectionHead eyebrow={GROUPS[g]} title={title} id={`${g}-title`} lead={lead} />
          {product && <Link className="grouphead__logo reveal" to={GROUP_ROUTE[g]} aria-label={`${product.name} overview`}><ProductLogo product={product} size={product.key === "pudica" ? 56 : 40} /><span>Product overview <Icon name="arrow" size={14} /></span></Link>}
        </div>
        <ul className={`cards ${items.length === 2 || items.length === 4 ? "cards--2" : ""}`}>{items.map((s, i) => (<ServiceCard key={s.slug} s={s} i={i} />))}</ul>
        {extra}
        {cta && <div className="sect-cta reveal"><Btn to={cta[1]}>{cta[0]}</Btn></div>}
      </div>
    </section>
  );
}
