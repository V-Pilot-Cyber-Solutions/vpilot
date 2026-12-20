/* ==========================================================================
   V14.1 ARCHITECTURE BLUEPRINTS
   Native, theme-matched architecture storytelling (no raster diagrams):
   - PortfolioBlueprint: customer authority → 5Pilot → three operational
     products, with optional tenant-scoped evidence references.
   - PudicaBlueprint: evidence-to-verified-outcome flow with isolated SecLab,
     customer authorisation gate, non-AI executor and feedback loop.
   Both are keyboard operable, announce changes via aria-live and render
   statically when prefers-reduced-motion is set (styles/blueprints.css).
   Diagrams describe proposed operating architecture, not verified deployments.
   ========================================================================== */
import { useState } from "react";
import "../styles/blueprints.css";
import { ProductEmblem } from "./brand";
import { Link } from "../lib/router";

const OPS = [
  { kind: "pudica", name: "PUDICA Autonomy", role: "Infrastructure CyberOps", does: "Integrated vulnerability remediation at the core, across configuration, perimeter and application layers. Extended by compliance, SIEM, response and resilience.", source: "Infrastructure assets", to: "/pudica-autonomy" },
  { kind: "nativepilot", name: "NativePilot Desktop Infrastructure (NPDI)", role: "Endpoint management & ITSM", does: "Enrolment, compliance, Conditional Access, software, patching and IT support.", source: "Managed endpoint estate", to: "/nativepilot" },
  { kind: "prodsecapps", name: "ProdSecApps", role: "Application security assurance", does: "Threat models, CI/CD evidence, normalised findings, retests and release evidence.", source: "Applications & pipelines", to: "/prodsecapps" },
];

export function PortfolioBlueprint({ id = "blueprint" }) {
  const [focus, setFocus] = useState(null);
  return (
    <section id={id} className="band bp" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="bp-head reveal">
          <p className="bp-kicker">Portfolio architecture</p>
          <h2 id={`${id}-title`}>Four specialised products. One accountable operating model.</h2>
          <p className="bp-lede">Each product owns a distinct technical responsibility and can be bought on its own. Where you authorise it, products share evidence references. They never share decision rights.</p>
        </header>
        <div className="bp-stage reveal" data-focus={focus || undefined}>
          <div className="bp-authority">
            <span className="bp-tag bp-tag--gold">Customer decision authorities</span>
            <ul aria-label="Decisions your organisation keeps"><li>Policies</li><li>Residual risk</li><li>Material production changes</li><li>Application releases</li></ul>
          </div>
          <div className="bp-wire bp-wire--gold" aria-hidden="true"><span>approval boundaries</span></div>
          <Link to="/5pilot-governance" className="bp-gov" onMouseEnter={() => setFocus("5pilot")} onMouseLeave={() => setFocus(null)} onFocus={() => setFocus("5pilot")} onBlur={() => setFocus(null)}>
            <ProductEmblem kind="5pilot" size={40} />
            <span className="bp-gov__txt"><b>5Pilot Governance</b><small>Five governance disciplines · risk, controls, exceptions, evidence and owned decisions</small></span>
          </Link>
          <div className="bp-wire bp-wire--evidence" aria-hidden="true"><i /><i /><i /><span>optional tenant-scoped evidence references</span></div>
          <div className="bp-ops">
            {OPS.map((p, i) => (
              <Link key={p.kind} to={p.to} className={`bp-op bp-op--${p.kind}`} style={{ "--i": i }} onMouseEnter={() => setFocus(p.kind)} onMouseLeave={() => setFocus(null)} onFocus={() => setFocus(p.kind)} onBlur={() => setFocus(null)}>
                <span className="bp-op__top"><ProductEmblem kind={p.kind} size={36} /><span><b>{p.name}</b><small>{p.role}</small></span></span>
                <span className="bp-op__does">{p.does}</span>
                <span className="bp-op__src">Source of truth · {p.source}</span>
              </Link>
            ))}
          </div>
          <p className="bp-foot">Independently selectable <span aria-hidden="true">·</span> Source ownership retained <span aria-hidden="true">·</span> No automatic risk acceptance</p>
        </div>
        <p className="bp-note">Illustrative operating architecture. Integrations apply only where connectors are supported and you have authorised them.</p>
      </div>
    </section>
  );
}

const PUDICA_STAGES = [
  { k: "SenseScan", t: "Authorised actual configuration", d: "Read-only acquisition of the configuration the systems actually run, across the six layers, within the scope you authorise." },
  { k: "Applicability", t: "Vulnerability + compliance impact", d: "Each vulnerability is matched to the affected asset and assessed for exposure, relevant threats and its compliance-state impact against the approved benchmark, so remediation goes where risk is real." },
  { k: "GoldenVault", t: "Versioned configuration state", d: "Configuration-as-Code baselines (CaBC) preserve known-good state for comparison and rollback. GoldenVault is not business-data backup." },
  { k: "SecLab", t: "Isolated defensive validation", d: "Eligible treatments are tested in isolation for compatibility, detection coverage and rollback. AI may assist here. It has no production credentials.", lab: true },
  { k: "Authorisation", t: "Customer approval · ACR/ARC · ARP", d: "A passing test is not permission. Your designated approver authorises a version-bound change against agreed risk and eligibility rules.", gate: true },
  { k: "Execution", t: "Non-AI authorised executor", d: "Only the approved, version-bound change runs, through a deterministic executor with its own scoped credentials." },
  { k: "Verification", t: "Independent closure evidence", d: "The resulting state is re-measured. The item closes only when evidence confirms it. Otherwise it stays open with an owner." },
];
const LOOP = ["Integrated SIEM Monitoring", "Autonomous Incident Response", "NextGen Resilience Management", "Reassessment"];

export function PudicaBlueprint({ id = "pudica-flow" }) {
  const [a, setA] = useState(0);
  const onKey = (e) => {
    const n = PUDICA_STAGES.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); setA((v) => (v + 1) % n); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); setA((v) => (v - 1 + n) % n); }
  };
  const s = PUDICA_STAGES[a];
  return (
    <section id={id} className="band bp bp--pudica" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="bp-head reveal">
          <p className="bp-kicker">PUDICA Autonomy · evidence to verified outcome</p>
          <h2 id={`${id}-title`}>Threat-informed. Validated in isolation. Executed only with your authority.</h2>
          <p className="bp-lede">Seven stages connect actual exposure to verified closure. Select a stage to see what happens and who controls it.</p>
        </header>
        <div className="bp-flow reveal" role="tablist" aria-label="PUDICA stages" onKeyDown={onKey}>
          {PUDICA_STAGES.map((x, i) => (
            <button key={x.k} type="button" role="tab" aria-selected={a === i} tabIndex={a === i ? 0 : -1} className={`bp-step${x.lab ? " bp-step--lab" : ""}${x.gate ? " bp-step--gate" : ""}${i < a ? " is-past" : ""}`} style={{ "--i": i }} onClick={() => setA(i)}>
              <span className="bp-step__n">{String(i + 1).padStart(2, "0")}</span>
              <b>{x.k}</b><small>{x.t}</small>
            </button>
          ))}
        </div>
        <div className="bp-detail" aria-live="polite">
          <p className="bp-detail__k">{String(a + 1).padStart(2, "0")} · {s.k}{s.lab ? " · isolated" : ""}{s.gate ? " · decision boundary" : ""}</p>
          <p>{s.d}</p>
        </div>
        <div className="bp-loop reveal" aria-label="Continuous feedback loop">
          <span className="bp-loop__lbl">Continuous loop</span>
          <ol>{LOOP.map((t) => <li key={t}>{t}</li>)}</ol>
        </div>
        <p className="bp-note">Proposed operating architecture. Automation eligibility, connectors and supported platforms are confirmed per engagement.</p>
      </div>
    </section>
  );
}

/* ==========================================================================
   REMEDIATION CORE · PUDICA's centre of gravity
   Three remediation domains converge on Integrated Vulnerability Remediation;
   four services extend the core. Selecting any node explains its role.
   ========================================================================== */
const DOMAINS = [
  { k: "compliance-state", n: "01", t: "Compliance-state configuration impact", d: "Every vulnerability and every proposed fix is checked against the approved benchmark. A patch must not create new drift, and a hardening change must not reopen exposure.", tags: ["Benchmark position", "Drift prevention", "Exception expiry"] },
  { k: "infra", n: "02", t: "Infrastructure configuration remediation", d: "Validated treatment across the six layers: L1 OS kernel & authentication, L2 services & middleware, L3 database, L4 perimeter, L5 application runtime and L6 standalone software. Includes firewall, remote-access and exposure fixes.", tags: ["L1–L6", "Perimeter", "Rollback proven"] },
  { k: "app", n: "03", t: "Application-layer remediation", d: "Findings rooted in code, dependencies or runtime configuration join the same exposure record. ProdSecApps coordinates, developers fix code, PUDICA treats runtime configuration where contracted, and your release owner decides.", tags: ["ProdSecApps", "Developer-owned code", "Release authority"] },
];
const EXT = [
  { k: "cm", t: "Compliance Management", d: "Keeps the baseline current and supplies the configuration state that remediation is measured against.", to: "/services/pudica-compliance" },
  { k: "siem", t: "Integrated SIEM Monitoring", d: "Watches open and deferred exposures, and confirms detection while a fix is pending.", to: "/services/pudica-siem" },
  { k: "ir", t: "Autonomous Incident Response", d: "The urgent remediation path: when exploitation is suspected, approved playbooks contain the threat first, then remediate.", to: "/services/pudica-respond" },
  { k: "res", t: "NextGen Resilience Management", d: "Proves that every remediated service can be rolled back and restored against agreed objectives.", to: "/services/pudica-recover" },
];

export function RemediationCore({ id = "remediation-core" }) {
  const all = [...DOMAINS.map((x) => ({ ...x, kind: "domain" })), { k: "core", kind: "core", t: "Integrated Vulnerability Remediation", d: "One governed workflow from finding to verified closure: match the vulnerability to the asset, weigh exposure, threat and compliance impact, validate the treatment in isolation, obtain your authorisation, execute through a separate non-AI runner and retest the original weakness." }, ...EXT.map((x) => ({ ...x, kind: "ext" }))];
  const [sel, setSel] = useState("core");
  const cur = all.find((x) => x.k === sel) || all[0];
  const node = (x, cls) => (
    <button key={x.k} type="button" className={`rc-node ${cls}${sel === x.k ? " is-on" : ""}`} aria-pressed={sel === x.k} onClick={() => setSel(x.k)} onMouseEnter={() => setSel(x.k)} onFocus={() => setSel(x.k)}>
      {x.n && <span className="rc-node__n">{x.n}</span>}<b>{x.t}</b>
    </button>
  );
  return (
    <section id={id} className="band bp rc" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="bp-head reveal">
          <p className="bp-kicker">The PUDICA core</p>
          <h2 id={`${id}-title`}>Integrated vulnerability remediation, at the centre of everything PUDICA does.</h2>
          <p className="bp-lede">Most programmes find vulnerabilities in one tool, check compliance in another and fix applications somewhere else. PUDICA brings the three remediation domains into one evidenced workflow. Every other PUDICA service exists to feed, protect or prove that core.</p>
        </header>
        <div className="rc-stage reveal">
          <div className="rc-col rc-col--in" aria-label="Remediation domains">{DOMAINS.map((x) => node(x, "rc-node--domain"))}</div>
          <div className="rc-mid">
            <svg className="rc-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {[18, 50, 82].map((y) => <path key={`l${y}`} d={`M0 ${y} C 30 ${y}, 30 50, 50 50`} className="rc-line rc-line--in" />)}
              {[12, 38, 62, 88].map((y) => <path key={`r${y}`} d={`M50 50 C 70 50, 70 ${y}, 100 ${y}`} className="rc-line rc-line--out" />)}
            </svg>
            <button type="button" className={`rc-core${sel === "core" ? " is-on" : ""}`} aria-pressed={sel === "core"} onClick={() => setSel("core")} onMouseEnter={() => setSel("core")} onFocus={() => setSel("core")}>
              <span className="rc-core__ring" aria-hidden="true" /><span className="rc-core__ring rc-core__ring--2" aria-hidden="true" />
              <ProductEmblem kind="pudica" size={46} />
              <span className="rc-core__k">Core service</span>
              <b>Integrated Vulnerability Remediation</b>
              <small>Finding → validated → authorised → verified</small>
            </button>
          </div>
          <div className="rc-col rc-col--out" aria-label="Services that extend the core">{EXT.map((x) => node(x, "rc-node--ext"))}</div>
        </div>
        <div className="bp-detail rc-detail" aria-live="polite">
          <p className="bp-detail__k">{cur.kind === "core" ? "Core" : cur.kind === "domain" ? `Remediation domain ${cur.n}` : "Extends the core"} · {cur.t}</p>
          <p>{cur.d}</p>
          {cur.tags && <ul className="rc-tags">{cur.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
          {cur.to && <Link className="rc-more" to={cur.to}>Explore {cur.t} →</Link>}
          {cur.kind === "core" && <Link className="rc-more" to="/services/pudica-remediate">Explore Integrated Vulnerability Remediation →</Link>}
        </div>
        <p className="bp-note">A deferred fix is never counted as remediated. Exceptions stay open with an owner, compensating controls and an expiry date.</p>
      </div>
    </section>
  );
}
