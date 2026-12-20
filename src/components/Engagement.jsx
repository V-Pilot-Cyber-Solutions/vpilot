import { Icon } from "./Icon";
import { Tile } from "./brand";
import { ENGAGEMENT } from "../data/services";

/* Engagement + misc */
export function EngagementCards() {
  return (<ul className="eng eng--5">{ENGAGEMENT.map((x, i) => (<li key={x.name} className="eng__card tilt reveal" data-tilt="6" style={{ "--i": i }}><Tile icon={x.icon} emblem={x.emblem} /><span className="eng__n">{String(i + 1).padStart(2, "0")}</span><h3>{x.name}</h3><p>{x.text}</p></li>))}</ul>);
}
export function DeliveryOptions() {
  return (
    <div className="delivery reveal">
      <p><b>Managed support can begin before any workflow is ready for policy-governed automation.</b></p>
      <p><b>Name every responsibility.</b> The agreement identifies which team performs each activity, who approves it, who handles exceptions and what proves completion.</p>
      <p><b>Commercially distinct modes.</b> Software self-service does not imply an assigned SPOC. Co-managed engagements divide responsibilities in a signed RACI. Fully managed engagements delegate defined recurring operations with a named SPOC. Advisory, onboarding and implementation are scoped separately.</p>
    </div>
  );
}
export function DeliveryChoices() {
  return (
    <ul className="cards cards--2 dchoices">
      <li className="card tilt reveal" data-tilt="4"><p className="card__group"><Icon name="cloud" size={16} />SaaS self-service</p><h3>Your team operates the product.</h3><p className="card__scope">Licensed, supported capabilities with standard product support. <b>Your team operates the tools and governs business decisions.</b> Onboarding help can be added as a separately scoped engagement.</p><p className="card__ev"><b>Not included</b>An assigned SPOC or operation by V Pilot.</p></li>
      <li className="card tilt reveal" data-tilt="4" style={{ "--i": 1 }}><p className="card__group"><Icon name="gear" size={16} />Co-managed or fully managed</p><h3>Delegate defined work. Keep control of material decisions.</h3><p className="card__scope">V Pilot performs the activities assigned to it under a named SPOC, verifies the results and escalates decisions outside its authority. <b>Co-managed</b> divides work in a signed RACI. <b>Fully managed</b> delegates agreed workflows within contracted hours and authority.</p><p className="card__ev"><b>You retain</b>Policy approval, material production authorisation, risk acceptance and release decisions.</p></li>
    </ul>
  );
}
export function FourQuestions() {
  const qs = [["What am I buying?", "A product subscription, a named service or an engagement, with its scope in writing."], ["Who runs it?", "Your team, V Pilot or both, by named responsibility."], ["What do I still approve?", "Policy, material changes, formal risk acceptance and releases."], ["What evidence will I receive?", "Records that show what was verified, what remains open and what decision is due."]];
  return (<ul className="fourq">{qs.map(([q, a], k) => (<li key={q} className="fourq__card tilt reveal" data-tilt="4" style={{ "--i": k }}><span className="fourq__n">{k + 1}</span><b>{q}</b><span>{a}</span></li>))}</ul>);
}
