/* ==========================================================================
   SOLUTION PARTS · CapabilityStatus, StatusLegend, BlueprintFigure (native
   visual + caption + reading order), NumberedPoints, ScenarioTimeline,
   TruthLadder, FaqList, SourceList, SolutionFamilies.
   Styles: styles/solutions.css · Motion: styles/motion-system.css
   ========================================================================== */
import { Icon } from "./Icon";
import { EmblemStack } from "./brand";
import { Visual } from "./visuals/Visuals";
import { FIGURES, STATUS, storyRef } from "../data/solutionStories";
import { VISUAL_TEXT } from "../data/visuals";
import { Link } from "../lib/router";

const GLYPH = { available: "✓", pilot: "◐", conceptual: "◇", simulation: "⟲" };
export function CapabilityStatus({ status = "conceptual" }) {
  const s = STATUS[status];
  return (<span className={`cstat cstat--${status}`} title={s.note}><span className="cstat__g" aria-hidden="true">{GLYPH[status]}</span>{s.label}</span>);
}
export function StatusLegend() {
  return (
    <details className="slegend reveal">
      <summary>What our status labels mean</summary>
      <ul>{Object.keys(STATUS).map((k) => (<li key={k}><CapabilityStatus status={k} /><span>{STATUS[k].note}</span></li>))}</ul>
    </details>
  );
}
export function BlueprintFigure({ name, id }) {
  const f = FIGURES[name];
  return (
    <div className="bpf" role="group" aria-label={VISUAL_TEXT[f.visual].title}>
      <div className="bpf__top"><CapabilityStatus status={f.status} /><span className="bpf__tag">Proposed design, not a screenshot</span></div>
      <Visual name={f.visual} id={`${id}-vz`} bare LinkComponent={Link} />
      <p className="bpf__cap">{f.caption}</p>
      <details className="bpf__text">
        <summary>Text equivalent and reading order</summary>
        <p>{VISUAL_TEXT[f.visual].long}</p>
        <ol>{f.reading.map((r) => (<li key={r}>{r}</li>))}</ol>
      </details>
    </div>
  );
}
export function NumberedPoints({ items }) {
  return (
    <ol className="npts">
      {items.map((p, k) => (<li key={p.t} className="npts__i mo-depth reveal" style={{ "--i": k % 3 }}><span className="npts__n" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span><div><h3>{p.t}</h3><p>{p.d}</p></div></li>))}
    </ol>
  );
}
export function ScenarioTimeline({ stages }) {
  return (
    <ol className="tl mo-rail reveal">
      {stages.map((s, k) => (
        <li key={s.k} className={`tl__i mo-depth reveal${s.gate ? " tl__i--gate" : ""}${s.tag === "Simulation" ? " tl__i--sim" : ""}`} style={{ "--i": k }}>
          <span className={`tl__n${s.gate ? " mo-pulse" : ""}`} aria-hidden="true">{s.k}</span>
          <div className="tl__body">
            <p className="tl__tag">{s.tag === "Simulation" && <span aria-hidden="true">⟲ </span>}{s.tag}</p>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
export function TruthLadder({ items }) {
  return (
    <ol className="lad" aria-label="Simulation, rehearsal, production and verified result">
      {items.map((x, k) => (
        <li key={x.t} className={`lad__i lad__i--${x.mode} mo-depth reveal`} style={{ "--i": k }}>
          <span className="lad__m">{x.mode === "sim" ? "⟲ Simulated" : "● Production"}</span>
          <h3>{x.t}</h3>
          <p>{x.d}</p>
          <p className="lad__no"><b>Limit.</b> {x.no}</p>
        </li>
      ))}
    </ol>
  );
}
export function FaqList({ items }) {
  return (<div className="faq">{items.map(([q, a]) => (<details key={q} className="faq__item reveal"><summary><span>{q}</span><Icon name="chevron" size={18} /></summary><p>{a}</p></details>))}</div>);
}
export function SourceList({ keys }) {
  const refs = keys.map(storyRef).filter(Boolean);
  if (!refs.length) return null;
  return (<p className="srcs reveal"><b>Sources</b>{refs.map(([t, u]) => (<a key={u} href={u} target="_blank" rel="noopener noreferrer">{t}<span className="sr-only"> (opens in a new tab)</span></a>))}</p>);
}
export function SolutionFamilies({ items, compact = false }) {
  return (
    <ol className={`sfam${compact ? " sfam--compact" : ""}`}>
      {items.map((f, k) => (
        <li key={f.key} className="sfam__i mo-depth reveal" style={{ "--i": k }}>
          <EmblemStack kinds={f.kinds} size={compact ? 32 : 38} className="sfam__emb" />
          <div className="sfam__main"><h3><Link to={f.to}>{f.title}</Link></h3><p className="sfam__ask">{f.ask}</p></div>
          <dl className="sfam__meta"><div><dt>Primary product</dt><dd>{f.primary}</dd></div><div><dt>Supporting</dt><dd>{f.supporting}</dd></div></dl>
          <Link className="sfam__go" to={f.to} aria-label={`Explore ${f.title}`}>Explore <Icon name="arrow" size={15} /></Link>
        </li>
      ))}
    </ol>
  );
}
