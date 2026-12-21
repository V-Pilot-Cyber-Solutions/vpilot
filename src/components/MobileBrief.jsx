/* MOBILE BRIEF · concise introduction under 720 px, rendered as an <aside> after the hero
   (not a scroll scene). The long hero lead moves into "Read the full overview". */
import { Btn } from "./atoms";
import { Icon } from "./Icon";
import { MOBILE_BRIEFS } from "../data/mobileBriefs";
import { Link } from "../lib/router";

export function MobileBrief({ id, full }) {
  const b = MOBILE_BRIEFS[id];
  if (!b) return null;
  return (
    <aside className="mbrief" aria-label={`${b.name}: summary`}>
      <p className="mbrief__k">{b.eyebrow}</p>
      <p className="mbrief__lead">{b.lead}</p>
      <p>{b.body}</p>
      <ul className="mbrief__out" aria-label="Key outcomes">{b.outcomes.map((o) => (<li key={o}><Icon name="check" size={15} />{o}</li>))}</ul>
      {b.note && <p className="mbrief__note">{b.note}</p>}
      <div className="mbrief__cta"><Btn to={b.cta[1]} variant="cyan">{b.cta[0]}</Btn></div>
      <details className="mbrief__more">
        <summary>{b.expand.label}</summary>
        <ul>{b.expand.items.map(([t, d, to]) => (<li key={t}><b>{t}</b> {d} {to && <Link to={to}>Go to section</Link>}</li>))}</ul>
        {b.expand.foot && <p>{b.expand.foot}</p>}
      </details>
      {full && (<details className="mbrief__more"><summary>Read the full overview</summary><div className="mbrief__fulltext">{full}</div></details>)}
    </aside>
  );
}
