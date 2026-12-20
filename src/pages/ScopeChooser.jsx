/* PAGE: Legacy scope chooser (/services/it-infrastructure-security-operations)
   Styles: styles/cards.css */
import { CtaBand } from "../components/CtaBand";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { Tile } from "../components/brand";
import { Link, contactTo } from "../lib/router";

export function ScopeChooser() {
  const opts = [
    ["shieldcheck", "PUDICA Autonomy", "Infrastructure CyberOps: configuration assurance, detection, response, validated remediation and recovery.", "/pudica-autonomy", "Explore PUDICA Autonomy"],
    ["laptop", "NPDI", "Endpoint, identity and ITSM operations for employee workspaces, including Intune administration.", "/nativepilot", "Explore NPDI"],
    ["mail", "Contact V Pilot", "Tell us what you were looking for and we will point you to the right scope.", contactTo("Executive briefing"), "Contact V Pilot"],
  ];
  return (
    <>
      <PageHero art="contours" compact crumbs={[["Services", "/services"], ["Choose a scope"]]} eyebrow="This page has moved" title="Which scope fits the work you need?" lead="This page covered a broader offer that is now split between two products, so each buying decision has its own owner, approvals and evidence." />
      <section className="band" aria-labelledby="chs-title"><div className="wrap"><h2 id="chs-title" className="sr-only">Choose a scope</h2>
        <ul className="sol sol--three">{opts.map(([ic, t, d, to, cta], k) => (<li key={t} className="sol__card tilt reveal" data-tilt="5" style={{ "--i": k }}><Tile icon={ic} /><h3>{t}</h3><p>{d}</p><Link className="textlink" to={to}>{cta} <Icon name="arrow" size={15} /></Link></li>))}</ul></div></section>
      <CtaBand />
    </>
  );
}
