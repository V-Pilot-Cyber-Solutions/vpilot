import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icon";
import { FW } from "../data/frameworks";
import { useInView, useReducedMotion, useTabVisible } from "../hooks/index";
import { asset } from "../lib/config";

/* Supplied brand artwork. PUDICA uses the supplied botanical pentagon; 5Pilot and NPDI use the supplied marks. */
const EMBLEM_FILE = { vpilot: "vpilot-emblem.png", pudica: "pudica-pentagon.png", "5pilot": "5pilot-mark.png", nativepilot: "nativepilot-mark.png" };
const EMBLEM_RATIO = { vpilot: 0.868, pudica: 1.043, "5pilot": 1.048, nativepilot: 0.853 };
const PLATED = new Set(["5pilot", "nativepilot"]);
export function Emblem({ kind = "vpilot", size = 28, className = "" }) {
  if (kind === "prodsecapps") return <FrameworkMark kind="apps" size={Math.round(size * 1.9)} className={className} />;
  return <img className={`emb emb--${kind} ${className}`} src={asset(EMBLEM_FILE[kind] || EMBLEM_FILE.vpilot)} alt="" width={Math.round(size * (EMBLEM_RATIO[kind] || 1))} height={size} aria-hidden="true" decoding="async" />;
}
/* Product logo on a light brand plate, so navy artwork stays legible on the dark narrative stage. */
export function ProductLogo({ product, size = 46, className = "", wordmark = true }) {
  if (!product) return null;
  if (product.key === "prodsecapps") return (<span className={`plogo plogo--prodsecapps ${className}`} role="img" aria-label="ProdSecApps"><FrameworkMark kind="apps" size={Math.round(size * 1.9)} />{wordmark && <b className="plogo__word">ProdSec<span>Apps</span></b>}</span>);
  if (product.key === "pudica") return (<span className={`plogo plogo--pudica ${className}`} style={{ "--ph": `${size}px` }} role="img" aria-label={product.name}><img src={asset(product.mark)} alt="" height={size} decoding="async" loading="lazy" />{wordmark && <b className="plogo__word plogo__word--pudica">PUDICA<small>Autonomy</small></b>}</span>);
  const file = wordmark ? product.logo : product.mark;
  return (<span className={`plogo plogo--${product.key} ${wordmark ? "plogo--lockup" : ""} ${className}`} style={{ "--ph": `${size}px` }}><img src={asset(file)} alt={product.name} height={size} decoding="async" loading="lazy" /></span>);
}
/* ProdSecApps: infinity-loop lifecycle mark (the retired ProdSecOps theme has been removed). */
const LOOP = "M180,90 C215,35 300,35 300,90 C300,145 215,145 180,90 C145,35 60,35 60,90 C60,145 145,145 180,90 Z";
const LOOP_NODES = [[253, 49], [300, 90], [253, 131], [107, 49], [60, 90], [107, 131]];
const LOOP_LABELS = [[253, 30, "middle"], [318, 94, "start"], [253, 156, "middle"], [107, 30, "middle"], [42, 94, "end"], [107, 156, "middle"]];
export function FrameworkMark({ kind = "apps", size = 240, labels = false, className = "", title }) {
  const t = FW[kind] || FW.apps;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef(null);
  const inView = useInView(ref);
  const tab = useTabVisible();
  const reduced = useReducedMotion();
  const on = inView && tab && !reduced;
  useEffect(() => { const s = ref.current; if (!s || !s.pauseAnimations) return; if (on) s.unpauseAnimations(); else s.pauseAnimations(); }, [on]);
  const vb = labels ? "-34 0 428 196" : "40 24 280 124";
  const ratio = labels ? 196 / 428 : 124 / 280;
  return (
    <svg ref={ref} className={`fmark fmark--${kind} ${labels ? "fmark--lab" : ""} ${className}`} data-motion={on ? "on" : "off"} viewBox={vb} width={size} height={Math.round(size * ratio)} role="img" aria-label={title || `${t.short} lifecycle mark`}>
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={t.m1} /><stop offset="1" stopColor={t.m2} /></linearGradient>
        <filter id={`f${uid}`} x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="3.2" /></filter>
        <path id={`p${uid}`} d={LOOP} />
      </defs>
      <g>
        <path d={LOOP} fill="none" stroke={t.m1} strokeWidth="12" opacity=".35" filter={`url(#f${uid})`} />
        {[5, 4, 3, 2, 1].map((n) => (<path key={n} d={LOOP} fill="none" stroke={t.m1} strokeWidth="9" strokeLinejoin="round" opacity={0.18 + (5 - n) * 0.1} transform={`translate(${n * 1.6} ${n * 2})`} style={{ filter: "brightness(.55)" }} />))}
        <path d={LOOP} fill="none" stroke={`url(#g${uid})`} strokeWidth="9" strokeLinejoin="round" />
        <path d={LOOP} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" transform="translate(-.6 -1.6)" />
        <path className="fmark__flow" d={LOOP} pathLength="100" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="9 91" />
        {LOOP_NODES.map(([x, y], k) => (<g key={k} className="fmark__node" style={{ "--k": k }}><circle cx={x} cy={y} r="6.5" fill="#fff" opacity=".95" /><circle cx={x} cy={y} r="3.6" fill={`url(#g${uid})`} /></g>))}
        {[0, 1].map((o) => (<circle key={o} r="3.6" fill="#fff" opacity=".95"><animateMotion dur={`${7 + o * 3}s`} begin={`${-o * 3.5}s`} repeatCount="indefinite"><mpath href={`#p${uid}`} /></animateMotion></circle>))}
      </g>
      {labels && LOOP_LABELS.map(([x, y, a], k) => (<text key={k} className="fmark__word" x={x} y={y} textAnchor={a} style={{ "--k": k }}>{t.words[k]}</text>))}
      {labels && <text className="fmark__name" x="180" y="190" textAnchor="middle" fill={t.m1}>{t.name}</text>}
    </svg>
  );
}
export function Tile({ icon, emblem, mark, size = 26, sm, dark }) {
  if (emblem === "prodsecapps") { mark = "apps"; emblem = undefined; }
  if (mark === "5d") return (<span className={`ico-badge ico-badge--5d ${sm ? "ico-badge--sm" : ""} ${dark ? "ico-badge--dark" : ""}`}><FiveDMark size={sm ? 30 : 42} /></span>);
  const kind = emblem ? "emb" : mark ? "mark" : "";
  return (
    <span className={`ico-badge ${sm ? "ico-badge--sm" : ""} ${dark ? "ico-badge--dark" : ""} ${kind ? `ico-badge--${kind}` : ""}`}>
      {emblem ? <Emblem kind={emblem} size={sm ? 28 : 38} /> : mark ? <FrameworkMark kind={mark} size={sm ? 40 : 54} /> : <Icon name={icon} size={size} />}
    </span>
  );
}
/* 3D emblem: stacked layers give thickness; it sways in perspective, rings orbit, and it leans to the pointer. */
export function Emblem3D({ kind = "vpilot", size = 280, label, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, "60px");
  const tab = useTabVisible();
  const reduced = useReducedMotion();
  const on = inView && tab && !reduced;
  const src = asset(EMBLEM_FILE[kind]);
  return (
    <div ref={ref} className={`e3d e3d--${kind} ${className}`} data-motion={on ? "on" : "off"} data-tilt="10" style={{ "--s": `${size}px` }} role="img" aria-label={label || ({ pudica: "PUDICA emblem", "5pilot": "5Pilot emblem", nativepilot: "NPDI emblem" }[kind] || "V Pilot emblem")}>
      <span className="e3d__floor" aria-hidden="true" /><span className="e3d__glow" aria-hidden="true" />
      <div className="e3d__lean" aria-hidden="true">
        <div className="e3d__stage">
          <span className="e3d__ring e3d__ring--a" /><span className="e3d__ring e3d__ring--b" />
          {PLATED.has(kind) && <span className="e3d__plate" />}
          {[6, 5, 4, 3, 2, 1].map((n) => (<img key={n} className="e3d__layer" src={src} alt="" style={{ "--z": `${-n * 5}px`, "--b": 0.35 + (6 - n) * 0.06 }} decoding="async" />))}
          <img className="e3d__face" src={src} alt="" decoding="async" />
          <span className="e3d__orb e3d__orb--a" /><span className="e3d__orb e3d__orb--b" />
        </div>
      </div>
    </div>
  );
}
export function BrandLogo({ reduced, width, height, loading, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return (<span className="wordmark" role="img" aria-label="V Pilot Cyber Solutions LLP"><b>V Pilot</b><small>Cyber Solutions LLP</small></span>);
  return <img className={className} src={reduced ? asset("vpilot-logo-static.png") : asset("vpilot-logo-animated.svg")} alt="V Pilot Cyber Solutions LLP" width={width} height={height} loading={loading} decoding="async" onError={() => setFailed(true)} />;
}

/* ==========================================================================
   V13 · PRODUCT EMBLEM SYSTEM + 5-DIMENSIONAL SECURITY OPERATIONS MARKS
   Product references use the approved product emblems, never generic icons.
   ========================================================================== */
export const PRODUCT_NAME = { "5pilot": "5Pilot Governance", pudica: "PUDICA Autonomy", nativepilot: "NPDI", prodsecapps: "ProdSecApps" };
const NAME_TO_KIND = { "5Pilot Governance": "5pilot", "5Pilot": "5pilot", "PUDICA Autonomy": "pudica", PUDICA: "pudica", NPDI: "nativepilot", ProdSecApps: "prodsecapps" };
export const kindOfName = (name) => NAME_TO_KIND[name];
/* A product emblem on a small light plate, so every product reads the same on light and dark scenes. */
export function ProductEmblem({ kind, size = 26, className = "", title }) {
  if (!PRODUCT_NAME[kind]) return null;
  return (<span className={`pemb pemb--${kind} ${className}`} style={{ "--pe": `${size}px` }} title={title || PRODUCT_NAME[kind]} role="img" aria-label={title || PRODUCT_NAME[kind]}>{kind === "prodsecapps" ? <FrameworkMark kind="apps" size={Math.round(size * 1.5)} /> : <Emblem kind={kind} size={Math.round(size * 0.78)} />}</span>);
}
/* Several emblems, overlapped like a credential stack. */
export function EmblemStack({ kinds = [], size = 26, className = "" }) {
  if (!kinds.length) return null;
  return (<span className={`pstack ${className}`} aria-label={kinds.map((k) => PRODUCT_NAME[k]).join(", ")} role="img">{kinds.map((k, i) => (<ProductEmblem key={k} kind={k} size={size} className="pstack__item" title={PRODUCT_NAME[k]} />))}</span>);
}
/* Emblem + product name, used wherever copy names a product. */
export function ProductChip({ kind, size = 22, className = "", children }) {
  if (!PRODUCT_NAME[kind]) return null;
  return (<span className={`pchip pchip--${kind} ${className}`}><ProductEmblem kind={kind} size={size} /><span>{children || PRODUCT_NAME[kind]}</span></span>);
}

/* Five natural essentials (5D). Custom line glyphs, coloured per element. */
export const ELEMENT_TONE = { earth: "#c08a35", air: "#3fd3e6", water: "#2f8cf0", space: "#8a7bff", fire: "#ff7a3d" };
const ELEMENT_PATHS = {
  earth: (<><path d="M2.5 19.5h19" /><path d="M4 19.5 9.5 10l3 4.6 2.2-3.1L20 19.5" /><path d="M12 2.8v4.4M10 5.4l2 2 2-2" /></>),
  air: (<><path d="M3 8.5h10.5a2.6 2.6 0 1 0-2.6-2.6" /><path d="M3 12.5h15a2.8 2.8 0 1 1-2.8 2.8" /><path d="M3 16.5h7" /></>),
  water: (<><path d="M12 3.2s-6.2 7-6.2 11.2a6.2 6.2 0 0 0 12.4 0C18.2 10.2 12 3.2 12 3.2Z" /><path d="M8.7 14.6c1.1 1 2.2 1 3.3 0s2.2-1 3.3 0" /></>),
  space: (<><circle cx="12" cy="12" r="3.2" /><ellipse cx="12" cy="12" rx="9.3" ry="3.9" transform="rotate(-24 12 12)" /><path d="M18.6 3.6v2.6M17.3 4.9h2.6" /></>),
  fire: (<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />),
};
export function ElementGlyph({ name, size = 24, className = "" }) {
  return (<svg className={`eglyph eglyph--${name} ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{ color: ELEMENT_TONE[name] }}>{ELEMENT_PATHS[name]}</svg>);
}
/* The 5D mark: five essentials on a pentagon, joined by one continuous ring of light. */
const PENTA = [0, 1, 2, 3, 4].map((k) => { const a = (-90 + k * 72) * (Math.PI / 180); return [50 + 36 * Math.cos(a), 50 + 36 * Math.sin(a)]; });
const PENTA_D = `M${PENTA.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" L")} Z`;
export const FIVE_D_ORDER = ["earth", "air", "water", "space", "fire"];
export function FiveDMark({ size = 120, labels = false, className = "", title = "5-Dimensional Security Operations mark" }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className={`fived ${labels ? "fived--lab" : ""} ${className}`} viewBox={labels ? "-16 -10 132 124" : "0 0 100 100"} width={size} height={size} role="img" aria-label={title}>
      <defs>
        <linearGradient id={`fd${uid}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c08a35" /><stop offset=".3" stopColor="#3fd3e6" /><stop offset=".55" stopColor="#2f8cf0" /><stop offset=".78" stopColor="#8a7bff" /><stop offset="1" stopColor="#ff7a3d" /></linearGradient>
        <path id={`fp${uid}`} d={PENTA_D} />
      </defs>
      <circle className="fived__halo" cx="50" cy="50" r="46" fill="none" stroke={`url(#fd${uid})`} strokeOpacity=".28" strokeWidth=".8" strokeDasharray="2 3" />
      <path d={PENTA_D} fill="none" stroke={`url(#fd${uid})`} strokeWidth="2.4" strokeLinejoin="round" opacity=".95" />
      {PENTA.map(([x, y], k) => PENTA.slice(k + 2, k === 0 ? 4 : 5).map(([x2, y2], j) => (<line key={`${k}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={`url(#fd${uid})`} strokeOpacity=".22" strokeWidth=".8" />)))}
      <path className="fived__flow" d={PENTA_D} pathLength="100" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 94" />
      {PENTA.map(([x, y], k) => (<g key={k} className="fived__node" style={{ "--k": k }}><circle cx={x} cy={y} r="8.6" fill="#fff" stroke={ELEMENT_TONE[FIVE_D_ORDER[k]]} strokeWidth="1.6" /><g transform={`translate(${x - 6} ${y - 6}) scale(.5)`} fill="none" stroke={ELEMENT_TONE[FIVE_D_ORDER[k]]} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{ELEMENT_PATHS[FIVE_D_ORDER[k]]}</g></g>))}
      <text x="50" y="55.5" textAnchor="middle" className="fived__core">5D</text>
      {labels && PENTA.map(([x, y], k) => { const dx = x - 50, dy = y - 50; return (<text key={`l${k}`} className="fived__word" x={50 + dx * 1.42} y={50 + dy * 1.42 + 2.2} textAnchor={Math.abs(dx) < 4 ? "middle" : dx > 0 ? "start" : "end"}>{["Earth", "Air", "Water", "Space", "Fire"][k]}</text>); })}
    </svg>
  );
}
