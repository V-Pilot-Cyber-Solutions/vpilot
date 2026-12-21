/* ==========================================================================
   NATIVE ARCHITECTURE VISUALS
   The approved mock diagrams rebuilt as accessible HTML + SVG: crisp at any
   size, real indexable text, keyboard and screen-reader friendly, animated
   with the V Pilot motion system.
     ResponsibilityMap · RemediationMap · PudicaWorkflow · NpdiVsVdi
     NpdiWorkflow · FivePillars · AppSecLifecycle · Visual (by key)
   Every visual: <figure> + caption + "Text equivalent"; colour is never the
   only cue; entrance motion runs once in view and is skipped for reduced
   motion / Pause animations. Styles: styles/visuals.css
   ========================================================================== */
import { useEffect, useRef, useState } from "react";
import { VzArt, VzIcon } from "./VzIcon";
import { APPSEC_LIFECYCLE, AUTHORITY, ENGAGEMENT, FIVE_PILLARS, NPDI_VS_VDI, NPDI_WORKFLOW, PUDICA_WORKFLOW, REMEDIATION, RESPONSIBILITIES, RESPONSIBILITY_NOTE, VISUAL_TEXT } from "../../data/visuals";

function reducedNow() {
  if (typeof window === "undefined") return true;
  const os = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return os || !!document.querySelector(".motion-off");
}
function useVzEntrance() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedNow() || !("IntersectionObserver" in window)) { if (el) el.setAttribute("data-vz-in", ""); return undefined; }
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9 && r.bottom > 0) { el.setAttribute("data-vz-in", ""); return undefined; }
    el.setAttribute("data-vz-armed", "");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.setAttribute("data-vz-in", ""); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
function Frame({ id, text, className = "", status, bare = false, children }) {
  const ref = useVzEntrance();
  const t = VISUAL_TEXT[text];
  return (
    <figure ref={ref} className={`vz ${className}`} aria-labelledby={`${id}-t`}>
      <div className="vz__head">
        <p className="vz__title" id={`${id}-t`}>{t.title}</p>
        {status && <span className={`vz__status vz__status--${status[0]}`}>{status[1]}</span>}
      </div>
      <div className="vz__body">{children}</div>
      {!bare && <figcaption className="vz__cap">{t.caption}</figcaption>}
      {!bare && <details className="vz__text"><summary>Text equivalent</summary><p>{t.long}</p></details>}
    </figure>
  );
}

/* ---------- 1. Four independent operating responsibilities ---------- */
function spotlight(target, name) {
  const root = document.querySelector(target);
  if (!root) return false;
  const h = Array.from(root.querySelectorAll("h2, h3, h4")).find((n) => n.textContent.replace(/\s+/g, " ").trim().startsWith(name.split(" (")[0]));
  if (!h) return false;
  const card = h.closest("li, article") || h.parentElement;
  root.querySelectorAll("[data-vz-spot]").forEach((n) => n.removeAttribute("data-vz-spot"));
  card.setAttribute("data-vz-spot", "");
  card.scrollIntoView({ behavior: reducedNow() ? "auto" : "smooth", block: "center" });
  if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
  setTimeout(() => h.focus({ preventScroll: true }), reducedNow() ? 0 : 450);
  setTimeout(() => card.removeAttribute("data-vz-spot"), 4200);
  return true;
}
/* target: selector of the section holding the existing product cards (Home: "#portfolio").
   Click scrolls to and spotlights that card; if not found, a summary panel opens in place. */
export function ResponsibilityMap({ id = "vz-resp", target, renderEmblem, LinkComponent = "a", bare }) {
  const [sel, setSel] = useState(null);
  const [fallback, setFallback] = useState(false);
  const inline = !target || fallback;
  const L = LinkComponent;
  const choose = (r) => { setSel(r.key); if (target && spotlight(target, r.name)) return; setFallback(true); };
  const cur = RESPONSIBILITIES.find((r) => r.key === sel);
  return (
    <Frame id={id} text="responsibilities" className="vz-resp" bare={bare}>
      <div className="vz-resp__auth"><span className="vz-resp__authk">Customer authority</span><ul>{AUTHORITY.map((a) => (<li key={a}>{a}</li>))}</ul></div>
      <ol className="vz-resp__cols">
        {RESPONSIBILITIES.map((r, k) => (
          <li key={r.key} className={`vz-resp__col vz-tone--${r.tone}${sel === r.key ? " is-on" : ""}`} style={{ "--k": k }}>
            <span className="vz-resp__wire vz-resp__wire--top" aria-hidden="true" />
            <button type="button" className="vz-resp__btn" aria-pressed={sel === r.key} aria-controls={inline ? `${id}-panel` : undefined} onClick={() => choose(r)}>
              <span className="vz-resp__art"><VzArt kind={r.art} />{renderEmblem && <span className="vz-resp__emb">{renderEmblem(r.key)}</span>}</span>
              <span className="vz-resp__name">{r.short || r.name}</span>
              <span className="vz-resp__lines">{r.lines.map((l) => (<span key={l}>{l}</span>))}</span>
              <span className="vz-resp__cta">{inline ? "Show what it does" : "Read the narration"}<span aria-hidden="true"> →</span></span>
            </button>
            <span className="vz-resp__wire vz-resp__wire--bottom" aria-hidden="true" />
            <span className="vz-resp__env">{r.env}</span>
          </li>
        ))}
      </ol>
      <p className="vz-resp__note"><span className="vz-dots" aria-hidden="true" />{RESPONSIBILITY_NOTE}</p>
      <p className="vz-resp__eng"><b>Available engagement</b>{ENGAGEMENT.map((e) => (<span key={e}>{e}</span>))}</p>
      {inline && (
        <div id={`${id}-panel`} className={`vz-resp__panel${cur ? " is-open" : ""}`} aria-live="polite">
          {cur ? (<>
            <p className="vz-resp__pk">{cur.role}</p>
            <h3>{cur.headline}</h3>
            <ul>{cur.points.map((p) => (<li key={p}><VzIcon name="shield" size={16} />{p}</li>))}</ul>
            <L className="vz-resp__go" to={cur.to} href={cur.to}>Explore {cur.short || cur.name} <span aria-hidden="true">→</span></L>
          </>) : (<p className="vz-resp__hint">Select a responsibility to see what it covers.</p>)}
        </div>
      )}
    </Frame>
  );
}

function Legend() {
  return (
    <ul className="vz-legend" aria-label="Legend">
      <li><span className="vz-legend__k vz-legend__k--gate" aria-hidden="true" />Gold = approval</li>
      <li><span className="vz-legend__k vz-legend__k--dot" aria-hidden="true" />Dotted = scope-limited evidence</li>
      <li><span className="vz-legend__k vz-legend__k--sim" aria-hidden="true" />Dashed = simulation boundary</li>
    </ul>
  );
}
/* ---------- 2. PUDICA remediation map ---------- */
export function RemediationMap({ id = "vz-rem", bare }) {
  return (
    <Frame id={id} text="remediation" className="vz-rem" status={["sim", "Simulation stages marked"]} bare={bare}>
      <div className="vz-rem__top">
        <ul className="vz-rem__dom" aria-label="Treatment domains">{REMEDIATION.domains.map((d, k) => (<li key={d} className="vz-box vz-i" style={{ "--k": k }}>{d}</li>))}</ul>
        <span className="vz-rem__arrow" aria-hidden="true" />
        <p className="vz-rem__core vz-i" style={{ "--k": 3 }}><span className="vz-rem__ck">Core service</span>{REMEDIATION.core}</p>
        <span className="vz-rem__arrow vz-rem__arrow--dot" aria-hidden="true" />
        <ul className="vz-rem__svc" aria-label="Extending services">{REMEDIATION.services.map(([t, d], k) => (<li key={t} className="vz-box vz-box--dot vz-i" style={{ "--k": 4 + k }}><b>{t}</b><span>{d}</span></li>))}</ul>
      </div>
      <ol className="vz-pipe" aria-label="Remediation lifecycle">
        {REMEDIATION.pipeline.map((p, k) => (
          <li key={p.t} className={`vz-pipe__s vz-pipe__s--${p.kind} vz-i`} style={{ "--k": 8 + k }}>
            <b>{p.t}</b><span>{p.d}</span>
            {p.kind === "sim" && <em className="vz-tag vz-tag--sim">Simulated</em>}
            {p.kind === "gate" && <em className="vz-tag vz-tag--gate">Your approval</em>}
          </li>
        ))}
      </ol>
      <Legend />
    </Frame>
  );
}
/* ---------- 3. PUDICA target workflow ---------- */
function WfStep({ s }) {
  return (
    <li className={`vz-wf__s vz-i${s.kind ? ` vz-wf__s--${s.kind}` : ""}`} style={{ "--k": s.n - 1 }}>
      <span className="vz-wf__n" aria-hidden="true">{s.n}</span>
      <VzIcon name={s.icon} size={30} />
      <b>{s.t}</b><span>{s.d}</span>
      {s.kind === "sim" && <em className="vz-tag vz-tag--sim">Isolated</em>}
      {s.kind === "gate" && <em className="vz-tag vz-tag--gate">Your approval</em>}
    </li>
  );
}
export function PudicaWorkflow({ id = "vz-pwf", bare }) {
  return (
    <Frame id={id} text="workflow" className="vz-wf" status={["target", PUDICA_WORKFLOW.claim]} bare={bare}>
      <ol className="vz-wf__grid">
        {PUDICA_WORKFLOW.steps.slice(0, 6).map((s) => (<WfStep key={s.n} s={s} />))}
        <li className="vz-wf__prod">
          <p className="vz-wf__prodk">Production <span><VzIcon name="lock" size={14} />{PUDICA_WORKFLOW.productionNote}</span></p>
          <ol>{PUDICA_WORKFLOW.steps.slice(6).map((s) => (<WfStep key={s.n} s={s} />))}</ol>
        </li>
      </ol>
      <div className="vz-loop"><ol aria-label="Operating cycle">{PUDICA_WORKFLOW.loop.map((l) => (<li key={l}>{l}</li>))}</ol><span className="vz-loop__back" aria-hidden="true" /></div>
    </Frame>
  );
}
/* ---------- 4. NPDI vs VDI ---------- */
export function NpdiVsVdi({ id = "vz-vdi", bare }) {
  const v = NPDI_VS_VDI;
  return (
    <Frame id={id} text="npdiVdi" className="vz-vdi" status={["concept", "Conceptual design"]} bare={bare}>
      <div className="vz-vdi__grid">
        <section className="vz-vdi__side" aria-label="NPDI native endpoint model">
          <p className="vz-vdi__k">NPDI native endpoint model</p>
          <div className="vz-vdi__cloud vz-i" style={{ "--k": 0 }}>
            <p className="vz-vdi__tenant"><VzIcon name="shield" size={16} />{v.tenant}</p>
            <ul>{v.services.map(([a, b], k) => (<li key={a} className={`vz-vdi__svc vz-vdi__svc--${k}`}><b>{a}</b><span>{b}</span></li>))}</ul>
          </div>
          <div className="vz-vdi__flows vz-i" style={{ "--k": 1 }}>
            <p className="vz-vdi__flow"><span className="vz-flow-v vz-flow-v--up" aria-hidden="true" /><span aria-hidden="true">↑ </span>{v.up}</p>
            <p className="vz-vdi__flow"><span className="vz-flow-v" aria-hidden="true" /><span aria-hidden="true">↓ </span>{v.down}</p>
          </div>
          <p className="vz-vdi__ep vz-i" style={{ "--k": 2 }}><VzIcon name="laptopPlus" size={30} />{v.endpoint}</p>
          <p className="vz-vdi__priv vz-i" style={{ "--k": 3 }}>{v.privacy}</p>
        </section>
        <section className="vz-vdi__side vz-vdi__side--vdi" aria-label="Hosted VDI model">
          <p className="vz-vdi__k">Hosted VDI model</p>
          <div className="vz-vdi__host vz-i" style={{ "--k": 1 }}><span className="vz-vdi__racks" aria-hidden="true"><i /><i /><i /></span><b>{v.vdiHost}</b><em>{v.vdiNote}</em></div>
          <span className="vz-vdi__remote vz-flow-v" aria-hidden="true" />
          <p className="vz-vdi__thin vz-i" style={{ "--k": 2 }}><VzIcon name="monitor" size={26} />Device connects remotely</p>
          <p className="vz-vdi__choose vz-i" style={{ "--k": 3 }}>{v.choose}</p>
        </section>
      </div>
    </Frame>
  );
}
/* ---------- 5. NPDI workflow ---------- */
export function NpdiWorkflow({ id = "vz-nwf", bare }) {
  return (
    <Frame id={id} text="npdiFlow" className="vz-chain" bare={bare}>
      <ol className="vz-chain__row">{NPDI_WORKFLOW.map((s, k) => (<li key={s.t} className="vz-chain__s vz-i" style={{ "--k": k }}><VzIcon name={s.icon} size={40} /><b>{s.t}</b><span>{s.d}</span></li>))}</ol>
    </Frame>
  );
}
/* ---------- 6. 5Pilot five pillars ---------- */
export function FivePillars({ id = "vz-5p", bare }) {
  return (
    <Frame id={id} text="pillars" className="vz-pil" bare={bare}>
      <div className="vz-pil__roof" aria-hidden="true" />
      <ol className="vz-pil__row">
        {FIVE_PILLARS.pillars.map((p, k) => (
          <li key={p.t} className="vz-pil__p vz-i" style={{ "--k": k }} title={p.full}>
            <span className="vz-pil__cap" aria-hidden="true" />
            <span className="vz-pil__shaft"><VzIcon name={p.icon} size={44} /><b>{p.t}</b></span>
            <span className="vz-pil__base" aria-hidden="true" />
          </li>
        ))}
      </ol>
      <p className="vz-pil__band vz-i" style={{ "--k": 5 }}>{FIVE_PILLARS.band}</p>
    </Frame>
  );
}
/* ---------- 7. ProdSecApps lifecycle ---------- */
export function AppSecLifecycle({ id = "vz-app", bare }) {
  const L = APPSEC_LIFECYCLE;
  return (
    <Frame id={id} text="appsec" className="vz-app" bare={bare}>
      <ul className="vz-app__phases" aria-label="Phases">{L.phases.map((p, k) => (<li key={p} className={`vz-ph--${k}`}>{p}</li>))}</ul>
      <ol className="vz-app__loop">
        {L.steps.map((s) => (
          <li key={s.n} className={`vz-app__s vz-ph--${s.phase} vz-i`} style={{ "--k": s.n - 1 }}>
            <span className="vz-app__n" aria-hidden="true">{s.n}</span>
            <VzIcon name={s.icon} size={34} />
            <b>{s.t}</b><span>{s.d}</span>
            <em className="vz-app__ph">{L.phases[s.phase]}</em>
          </li>
        ))}
      </ol>
      <p className="vz-app__foot">{L.footer}</p>
    </Frame>
  );
}
/* Render a visual by its VISUAL_TEXT key (used by solution pages). */
const BY_KEY = { responsibilities: ResponsibilityMap, remediation: RemediationMap, workflow: PudicaWorkflow, npdiVdi: NpdiVsVdi, npdiFlow: NpdiWorkflow, pillars: FivePillars, appsec: AppSecLifecycle };
export function Visual({ name, ...rest }) { const C = BY_KEY[name]; return C ? <C {...rest} /> : null; }
