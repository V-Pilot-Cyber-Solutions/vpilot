/* ==========================================================================
   V13 · 5D + FOUR-PRODUCT ARCHITECTURE COMPONENTS
   FiveDWheel ............ interdependence diagram (five essentials, one loop)
   PortfolioArchitecture . leadership → governance → operations → estate
   SaasAccess ............ four SaaS products, one marketplace sign-in
   Styles: styles/premium.css
   ========================================================================== */
import { Icon } from "./Icon";
import { ElementGlyph, Emblem, EmblemStack, ProductEmblem, PRODUCT_NAME } from "./brand";
import { FIVE_D } from "../data/frameworks";
import { useSequence } from "../hooks/index";
import { SAAS_SIGNIN } from "../lib/config";
import { Link } from "../lib/router";

/* Pentagon positions (percent of the square stage), Earth at the top, clockwise. */
const POS = [0, 1, 2, 3, 4].map((k) => { const a = (-90 + k * 72) * (Math.PI / 180); return [50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a)]; });

export function FiveDWheel() {
  const { i, setI, bind } = useSequence(FIVE_D.length, FIVE_D.map(() => 2600));
  const cur = FIVE_D[i];
  return (
    <div className="fdw reveal" {...bind}>
      <div className="fdw__stage" style={{ "--a": i }}>
        <svg className="fdw__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon points={POS.map((p) => p.join(",")).join(" ")} />
          {POS.map(([x, y], k) => (<line key={k} x1="50" y1="50" x2={x} y2={y} className={k === i ? "is-on" : ""} />))}
          <polygon className="fdw__pulse" points={POS.map((p) => p.join(",")).join(" ")} pathLength="100" />
        </svg>
        <div className="fdw__core"><Emblem kind="vpilot" size={54} /><b>One risk loop</b><small>Your leadership decides. Accountable operators act. Evidence returns.</small></div>
        {FIVE_D.map((d, k) => (
          <button key={d.key} type="button" className={`fdw__node fdw__node--${d.key} ${k === i ? "is-on" : ""}`} style={{ left: `${POS[k][0]}%`, top: `${POS[k][1]}%` }} onClick={() => setI(k)} aria-pressed={k === i}>
            <span className="fdw__glyph"><ElementGlyph name={d.key} size={26} /></span>
            <span className="fdw__txt"><b>{d.element}</b><small>{d.dim}</small></span>
            <EmblemStack kinds={d.kinds} size={20} />
          </button>
        ))}
      </div>
      <div className="fdw__detail" aria-live="polite">
        <p className="fdw__k"><ElementGlyph name={cur.key} size={18} />{cur.element} · {cur.nature}</p>
        <h3>{cur.dim}</h3>
        <p>{cur.line}</p>
        <p className="fdw__lead"><EmblemStack kinds={cur.kinds} size={24} /><span>Led by <b>{cur.lead}</b></span></p>
        <p className="fdw__proof"><b>Evidence that it is working</b>{cur.proof}</p>
        <ol className="fdw__dots" aria-label="Dimensions">{FIVE_D.map((d, k) => (<li key={d.key}><button type="button" className={k === i ? "is-on" : ""} aria-label={`${d.element}: ${d.dim}`} aria-pressed={k === i} onClick={() => setI(k)} /></li>))}</ol>
      </div>
    </div>
  );
}

const LAYERS_OPS = [
  { kind: "pudica", role: "Infrastructure CyberOps", dims: ["air", "water"], d: "Integrated Vulnerability Remediation at the core, extended by Compliance Management, Integrated SIEM Monitoring, Autonomous Incident Response and NextGen Resilience Management across cloud and hybrid infrastructure.", to: "/pudica-autonomy" },
  { kind: "nativepilot", role: "Workspace operations", dims: ["space"], d: "Endpoints, identity, Conditional Access and everyday IT for cloud-first and hybrid workforces.", to: "/nativepilot" },
  { kind: "prodsecapps", role: "Application assurance", dims: ["fire"], d: "Threat models, pipeline findings, developer remediation and release evidence.", to: "/prodsecapps" },
];
const DIM = Object.fromEntries(FIVE_D.map((d) => [d.key, d]));
const ESTATE = [["cloud", "Cloud and on-premises infrastructure"], ["laptop", "Devices, identities and workspaces"], ["code", "Applications, APIs and pipelines"]];

export function PortfolioArchitecture() {
  return (
    <div className="parch reveal">
      <div className="parch__tier parch__tier--lead">
        <span className="parch__k">Your leadership</span>
        <p><b>Decides.</b> Policy approval · formal risk acceptance · material production authorisation · application release</p>
      </div>
      <div className="parch__flow" aria-hidden="true"><span className="parch__flow-l">Decisions and authority</span><i /><i /><i /><span className="parch__flow-r">Risk, evidence and escalation</span></div>
      <Link to="/5pilot-governance" className="parch__tier parch__tier--gov">
        <ProductEmblem kind="5pilot" size={46} />
        <span className="parch__body"><span className="parch__k">Governance layer · <ElementGlyph name="earth" size={14} /> Earth · Govern</span><b>{PRODUCT_NAME["5pilot"]}</b><small>Business-level risk criteria, evaluation, treatment and acceptance; ISMS, supplier, privacy and AppSec policy.</small></span>
        <Icon name="arrow" size={18} />
      </Link>
      <div className="parch__flow" aria-hidden="true"><span className="parch__flow-l">Governed treatment</span><i /><i /><i /><span className="parch__flow-r">Signals and verification</span></div>
      <div className="parch__ops">{LAYERS_OPS.map((o) => (
        <Link key={o.kind} to={o.to} className={`parch__op parch__op--${o.kind}`}>
          <span className="parch__ophead"><ProductEmblem kind={o.kind} size={40} /><span><span className="parch__k">{o.role}</span><b>{PRODUCT_NAME[o.kind]}</b></span></span>
          <small>{o.d}</small>
          <span className="parch__dims">{o.dims.map((k) => (<span key={k} className={`parch__dim parch__dim--${k}`}><ElementGlyph name={k} size={14} />{DIM[k].element} · {DIM[k].dim}</span>))}</span>
        </Link>))}
      </div>
      <div className="parch__estate">{ESTATE.map(([ic, t]) => (<span key={t}><Icon name={ic} size={16} />{t}</span>))}<em>Your estate stays yours. Products act only within delegated, tenant-scoped authority.</em></div>
    </div>
  );
}

export function SaasAccess({ compact = false }) {
  return (
    <div className={`saas ${compact ? "saas--compact" : ""}`}>
      <div className="saas__copy"><span className="parch__k">Four SaaS products · one marketplace</span>{!compact && <p>Subscribe, start a trial where approved, and sign in to each product from the V Pilot marketplace.</p>}</div>
      <ul className="saas__list">{["5pilot", "pudica", "nativepilot", "prodsecapps"].map((k) => (
        <li key={k}><a href={SAAS_SIGNIN} target="_blank" rel="noopener noreferrer" aria-label={`Sign in to ${PRODUCT_NAME[k]} (opens the V Pilot marketplace)`}><ProductEmblem kind={k} size={compact ? 22 : 30} /><span>{PRODUCT_NAME[k]}</span><Icon name="external" size={12} /></a></li>))}
      </ul>
    </div>
  );
}
