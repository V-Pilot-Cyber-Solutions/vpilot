import { useEffect, useState } from "react";

/* ==========================================================================
   NARRATIVE SCENE ENGINE
   Every top-level <section> inside <main> becomes a "scene" that sits on one
   continuous, fixed background (NarrativeStage). While the visitor scrolls,
   only the content moves: each scene receives two CSS variables:
     --in  0 → 1  as the scene rises into view (depth, tilt and blur resolve)
     --out 0 → 1  as the scene leaves the top of the viewport (it recedes)
   The active scene's tone is written to the stage so its light changes colour
   behind the same background. Natural section heights are never clamped.
   Disabled for prefers-reduced-motion: scenes render fully, the stage is still.
   ========================================================================== */
const TONES = ["cyan", "blue", "teal", "violet", "gold"];
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
function labelOf(el, k) {
  const id = el.getAttribute("aria-labelledby");
  const ref = id && document.getElementById(id);
  const h = ref || el.querySelector("h1, h2");
  const t = (h ? h.textContent : "").replace(/\s+/g, " ").trim();
  return t ? (t.length > 58 ? `${t.slice(0, 56)}…` : t) : `Section ${k + 1}`;
}
export function useNarrative(rootRef, stageRef, enabled, routeKey) {
  const [scenes, setScenes] = useState([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    let els = [];
    let raf = 0;
    let last = -1;
    const collect = () => {
      const main = root.querySelector("main");
      if (!main) return;
      els = Array.from(main.children).filter((n) => n.tagName === "SECTION");
      const pageTone = main.getAttribute("data-page-tone");
      els.forEach((el, k) => {
        el.setAttribute("data-scene", String(k));
        if (!el.hasAttribute("data-tone")) el.setAttribute("data-tone", pageTone && k % 3 !== 2 ? pageTone : TONES[k % TONES.length]);
        if (!enabled) { el.style.removeProperty("--in"); el.style.removeProperty("--out"); el.removeAttribute("data-near"); }
      });
      setScenes(els.map((el, k) => ({ id: el.id || "", label: labelOf(el, k), tone: el.getAttribute("data-tone") })));
    };
    const frame = () => {
      raf = 0;
      const vh = window.innerHeight || 800;
      const focus = vh * 0.42;
      let cur = 0;
      els.forEach((el, k) => {
        const r = el.getBoundingClientRect();
        if (r.top <= focus) cur = k;
        if (!enabled) return;
        const near = !(r.bottom < -vh * 0.5 || r.top > vh * 1.5);
        if (near !== el.hasAttribute("data-near")) el.toggleAttribute("data-near", near);
        if (!near) return;
        const pin = clamp((vh - r.top) / (vh * 0.62));
        const pout = clamp((vh * 0.28 - r.bottom) / (vh * 0.42));
        const pi = pin.toFixed(3);
        const po = pout.toFixed(3);
        if (el.style.getPropertyValue("--in") !== pi) el.style.setProperty("--in", pi);
        if (el.style.getPropertyValue("--out") !== po) el.style.setProperty("--out", po);
      });
      if (cur !== last) {
        last = cur;
        setActive(cur);
        const stage = stageRef.current;
        if (stage && els[cur]) stage.setAttribute("data-tone", els[cur].getAttribute("data-tone") || "cyan");
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(frame); };
    collect();
    frame();
    const t1 = setTimeout(() => { collect(); frame(); }, 250);
    const mo = new MutationObserver(() => { collect(); schedule(); });
    const main = root.querySelector("main");
    if (main) mo.observe(main, { childList: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { clearTimeout(t1); cancelAnimationFrame(raf); mo.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, [rootRef, stageRef, enabled, routeKey]);
  return { scenes, active };
}
