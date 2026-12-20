import { Icon } from "./Icon";
import { Btn } from "./atoms";
import { ProductChip, ProductLogo } from "./brand";
import { ENTRY_OFFERS, PRODUCTS } from "../data/portfolio";
import { Link, contactTo } from "../lib/router";

/* ==========================================================================
   PORTFOLIO COMPONENTS · four product cards, logo wall, entry offers
   ========================================================================== */
export function PortfolioCards({ detailed = true, paths }) {
  const items = paths || PRODUCTS.map((p) => ({ key: p.key, product: p }));
  return (
    <ul className="pcards">
      {items.map((it, k) => {
        const p = it.product;
        return (
          <li key={p.key} className={`pcard pcard--${p.key} tilt reveal`} data-tilt="4" style={{ "--i": k }}>
            <span className="pcard__n">{String(k + 1).padStart(2, "0")}</span>
            <div className="pcard__logo"><ProductLogo product={p} size={p.key === "pudica" ? 58 : 44} /></div>
            <p className="pcard__role">{p.role}</p>
            <h3>{p.name}</h3>
            <p className="pcard__tag">{p.tagline}</p>
            {detailed && <p className="pcard__copy">{it.copy || p.lead}</p>}
            <ul className="pcard__owns">{p.owns.map((o) => (<li key={o}><Icon name="check" size={14} />{o}</li>))}</ul>
            {it.buys && <p className="pcard__buy"><b>What you are buying</b>{it.buys}</p>}
            <p className="pcard__bound"><b>Boundary</b>{p.boundary}</p>
            <Btn to={p.route} size="sm">Explore {p.short}</Btn>
          </li>
        );
      })}
    </ul>
  );
}
export function LogoWall() {
  return (<div className="logowall">{PRODUCTS.map((p) => (<Link key={p.key} to={p.route} className="logowall__item" aria-label={p.name}><ProductLogo product={p} size={p.key === "pudica" ? 50 : 36} /></Link>))}</div>);
}
export function EntryOffers() {
  return (
    <ul className="entries">{ENTRY_OFFERS.map((e, k) => (
      <li key={e.name} className={`entry entry--${e.product.key} tilt reveal`} data-tilt="4" style={{ "--i": k }}>
        <p className="entry__p"><ProductChip kind={e.product.key} size={26} /></p><h3>{e.name}</h3><p>{e.d}</p>
        <Link className="textlink" to={contactTo(`Entry assessment: ${e.name}`)}>Request this assessment <Icon name="arrow" size={15} /></Link>
      </li>))}</ul>
  );
}
