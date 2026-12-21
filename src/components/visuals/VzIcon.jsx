/* Line icons for the native visuals. 24 x 24, stroke = currentColor, decorative. */
const P = {
  radar: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><path d="M12 12 19 6" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /><path d="M12 6.5v3" /><circle cx="12" cy="11" r=".6" fill="currentColor" /></>,
  vault: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="12" cy="12" r="3.5" /><path d="M12 6.5v2M12 15.5v2M6.5 12h2M15.5 12h2M6 20v1.5M18 20v1.5" /></>,
  flask: <><path d="M9 3h6M10 3v5.5L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 8.5V3" /><path d="M7 15h10" /></>,
  box: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
  users: <><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="4.5" cy="10" r="2" /><circle cx="19.5" cy="10" r="2" /><path d="m15.5 16.5 1.6 1.6 3.2-3.4" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></>,
  shield: <><path d="M12 3 4.5 6v6c0 4.4 3.2 7.8 7.5 9 4.3-1.2 7.5-4.6 7.5-9V6L12 3Z" /><path d="m8.5 12 2.4 2.4 4.6-4.8" /></>,
  laptopPlus: <><rect x="4" y="4.5" width="16" height="11" rx="1.5" /><path d="M2 19h20M12 7.5v5M9.5 10h5" /></>,
  sliders: <><path d="M4 7h16M4 12h16M4 17h16" /><circle cx="9" cy="7" r="2" fill="#fff" /><circle cx="15" cy="12" r="2" fill="#fff" /><circle cx="8" cy="17" r="2" fill="#fff" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5" /></>,
  refresh: <><circle cx="12" cy="12" r="2.6" /><path d="M20 12a8 8 0 0 1-13.7 5.6M4 12A8 8 0 0 1 17.7 6.4" /><path d="M18 3v3.6h-3.6M6 21v-3.6h3.6" /></>,
  doc: <><path d="M6 3h8l4 4v14H6Z" /><path d="M14 3v4h4M9 11h6M9 14.5h4" /><circle cx="16.5" cy="17.5" r="2.6" /><path d="m15.4 17.5.8.8 1.6-1.6" /></>,
  shieldChart: <><path d="M12 3 4.5 6v6c0 4.4 3.2 7.8 7.5 9 4.3-1.2 7.5-4.6 7.5-9V6L12 3Z" /><path d="M9 15v-2.5M12 15v-5M15 15V9" /></>,
  checklist: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m7.5 8 1.2 1.2L11 7M7.5 13l1.2 1.2L11 12M7.5 18l1.2 1.2L11 17M13.5 8.2H17M13.5 13.2H17M13.5 18.2H17" /></>,
  network: <><path d="m12 8 4 2.3v4.4L12 17l-4-2.3v-4.4L12 8Z" /><circle cx="12" cy="3.5" r="1.8" /><circle cx="4" cy="19" r="1.8" /><circle cx="20" cy="19" r="1.8" /><path d="M12 5.3V8M5.5 18l2.5-1.4M18.5 18 16 16.6" /></>,
  chipLock: <><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 2.5V5M15 2.5V5M9 19v2.5M15 19v2.5M2.5 9H5M2.5 15H5M19 9h2.5M19 15h2.5" /><rect x="9.5" y="11" width="5" height="4" rx=".8" /><path d="M10.5 11v-1a1.5 1.5 0 0 1 3 0v1" /></>,
  codeShield: <><rect x="2.5" y="4" width="15" height="12" rx="1.5" /><path d="M2.5 7.5h15M7 10.5l-1.5 1.5L7 13.5M11 10.5l1.5 1.5-1.5 1.5" /><path d="M18 12.5 21.5 14v2.4c0 2-1.5 3.6-3.5 4.1-2-.5-3.5-2.1-3.5-4.1V14l3.5-1.5Z" /></>,
  tree: <><rect x="9" y="3" width="6" height="4" rx="1" /><rect x="3" y="16" width="5" height="4" rx="1" /><rect x="9.5" y="16" width="5" height="4" rx="1" /><rect x="16" y="16" width="5" height="4" rx="1" /><path d="M12 7v5M5.5 16v-4h13v4M12 12v4" /></>,
  codeSearch: <><rect x="2.5" y="4" width="15" height="11" rx="1.5" /><path d="m7 8-2 1.5L7 11M11 8l2 1.5-2 1.5" /><circle cx="17.5" cy="16.5" r="3" /><path d="m19.7 18.7 2 2" /></>,
  codeCycle: <><path d="m9.5 9.5-2.5 2.5 2.5 2.5M14.5 9.5l2.5 2.5-2.5 2.5" /><path d="M4 9a8.5 8.5 0 0 1 14.5-3.5M20 15a8.5 8.5 0 0 1-14.5 3.5" /><path d="M18.5 2v3.6h-3.6M5.5 22v-3.6h3.6" /></>,
  clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2.8h6V4M8 9.5l1.2 1.2 2.3-2.3M8 15l1.2 1.2 2.3-2.3M13.5 10H16M13.5 15.5H16" /></>,
  certificate: <><path d="M5 3h9l4 4v8" /><path d="M14 3v4h4M8 9h6M8 12h4" /><circle cx="15.5" cy="16" r="3.2" /><path d="m13.8 18.8-.8 3.2 2.5-1.2 2.5 1.2-.8-3.2" /></>,
  monitor: <><rect x="2.5" y="4" width="19" height="12" rx="1.5" /><path d="M8 20.5h8M12 16v4.5" /><path d="M12 6.5 9 7.6v2.2c0 1.7 1.3 3 3 3.5 1.7-.5 3-1.8 3-3.5V7.6L12 6.5Z" /></>,
};
export function VzIcon({ name, size = 28, className = "" }) {
  return (<svg className={`vz-ico ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{P[name]}</svg>);
}
/* Column illustrations (from the approved mock: governance book, server stack, devices, code window). */
export function VzArt({ kind }) {
  const c = { width: 112, height: 96, viewBox: "0 0 112 96", "aria-hidden": true, focusable: "false", className: `vz-art vz-art--${kind}` };
  if (kind === "governance") return (<svg {...c}><rect x="26" y="10" width="54" height="74" rx="4" className="vz-art__b" /><rect x="20" y="14" width="8" height="74" rx="2" className="vz-art__g" /><path d="M40 34h26M42 36v20M48 36v20M54 36v20M60 36v20M38 58h30M53 24l15 9H38l15-9Z" className="vz-art__ln" /><circle cx="76" cy="66" r="13" className="vz-art__g" /><path d="m70 66 4.5 4.5L83 62" className="vz-art__tick" /></svg>);
  if (kind === "infrastructure") return (<svg {...c}>{[12, 38, 64].map((y) => (<g key={y}><path d={`M22 ${y + 8} 56 ${y} 90 ${y + 8} 56 ${y + 16}Z`} className="vz-art__top" /><path d={`M22 ${y + 8}v12l34 8V${y + 16}Z`} className="vz-art__l" /><path d={`M90 ${y + 8}v12l-34 8V${y + 16}Z`} className="vz-art__r" /><path d={`M74 ${y + 18}h4M80 ${y + 17}h4`} className="vz-art__led" /></g>))}</svg>);
  if (kind === "endpoint") return (<svg {...c}><rect x="36" y="14" width="56" height="38" rx="3" className="vz-art__b" /><rect x="40" y="18" width="48" height="30" rx="1" className="vz-art__scr" /><path d="M30 56h68l-4 6H34Z" className="vz-art__b" /><rect x="16" y="26" width="22" height="40" rx="4" className="vz-art__b" /><rect x="19" y="31" width="16" height="28" rx="1" className="vz-art__scr" /><path d="M46 66h40l-4 6 4 6H46l4-6Z" className="vz-art__ticket" /><path d="M56 72h20" className="vz-art__ln" /></svg>);
  return (<svg {...c}><rect x="14" y="14" width="76" height="56" rx="4" className="vz-art__b" /><rect x="18" y="26" width="68" height="40" rx="1" className="vz-art__scr" /><circle cx="22" cy="20" r="1.8" className="vz-art__dot" /><circle cx="28" cy="20" r="1.8" className="vz-art__dot" /><circle cx="34" cy="20" r="1.8" className="vz-art__dot" /><path d="m40 40-6 6 6 6M56 40l6 6-6 6M50 38l-4 16" className="vz-art__code" /><path d="M84 52 98 46v12c0 8-6 13-14 16-8-3-14-8-14-16V46l14 6Z" className="vz-art__g" /><path d="m79 59 4 4 7-7" className="vz-art__tick" /></svg>);
}
