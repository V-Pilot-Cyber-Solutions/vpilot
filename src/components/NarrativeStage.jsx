import "../styles/narrative.css";
import { forwardRef } from "react";
import { asset } from "../lib/config";

/* ==========================================================================
   NARRATIVE STAGE · one continuous background for every page
   Fixed layers: photograph, aurora light (tone follows the active scene),
   perspective grid floor that travels with scroll progress, orbit rings,
   star field and vignette. Purely decorative (aria-hidden).
   ========================================================================== */
export const NarrativeStage = forwardRef(function NarrativeStage(_, ref) {
  return (
    <div ref={ref} className="nstage" data-tone="cyan" aria-hidden="true" style={{ "--stage-photo": `url("${asset("hero-soc.jpg")}")` }}>
      <div className="nstage__base" />
      <div className="nstage__photo" />
      <div className="nstage__aurora nstage__aurora--a" />
      <div className="nstage__aurora nstage__aurora--b" />
      <div className="nstage__aurora nstage__aurora--c" />
      <div className="nstage__stars" />
      <div className="nstage__orbits"><i /><i /><i /></div>
      <div className="nstage__floor"><div className="nstage__grid" /></div>
      <div className="nstage__beam" />
      <div className="nstage__vignette" />
    </div>
  );
});

/* Scene rail: a keyboard-accessible index of the scenes on the current page. */
export function SceneRail({ scenes, active, reduced }) {
  if (scenes.length < 3) return null;
  const go = (k) => {
    const el = document.querySelector(`main [data-scene="${k}"]`);
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };
  const n = String(active + 1).padStart(2, "0");
  return (
    <nav className="nrail" aria-label="Page scenes">
      <p className="nrail__count" aria-hidden="true"><b>{n}</b><span>/ {String(scenes.length).padStart(2, "0")}</span></p>
      <ol>
        {scenes.map((s, k) => (
          <li key={k} className={k === active ? "is-on" : k < active ? "is-past" : ""} data-tone={s.tone}>
            <button type="button" onClick={() => go(k)} aria-current={k === active ? "step" : undefined} aria-label={`Scene ${k + 1}: ${s.label}`}>
              <i aria-hidden="true" /><span>{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="nrail__bar" aria-hidden="true"><i /></p>
    </nav>
  );
}
