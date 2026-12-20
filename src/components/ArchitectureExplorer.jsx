import {useState} from "react";
import {ARCHITECTURES} from "../data/architecture";
import {ProductEmblem} from "./brand";
import {Link} from "../lib/router";
import "../styles/research.css";
export function ArchitectureExplorer({architecture="portfolio",compact=false}) {
 const model=ARCHITECTURES[architecture]||ARCHITECTURES.portfolio;
 const [selected,select]=useState(0); const step=model.steps[selected]||model.steps[0];
 const keyboard=(e,i)=>{let n=null;if(e.key==="ArrowRight"||e.key==="ArrowDown")n=(i+1)%model.steps.length;
 if(e.key==="ArrowLeft"||e.key==="ArrowUp")n=(i+model.steps.length-1)%model.steps.length;
 if(e.key==="Home")n=0;if(e.key==="End")n=model.steps.length-1;
 if(n!==null){e.preventDefault();select(n);e.currentTarget.parentElement.children[n]?.focus();}};
 return <section className={`ax ${compact?"ax--compact":""}`} aria-label={model.label}>
  <div className="ax__head">{model.kind&&<ProductEmblem kind={model.kind} size={39}/>}<div><p className="ax__eyebrow">INTERACTIVE ARCHITECTURE · CONCEPTUAL TARGET</p><h2>{model.title}</h2><p>{model.intro}</p></div></div>
  <div className="ax__scroll" aria-label="Stages in the operating architecture">
   <div className="ax__track" role="tablist" aria-label={`${model.label} stages`}>
    {model.steps.map((st,i)=><button key={st.title} type="button" role="tab" id={`${architecture}-tab-${i}`} aria-selected={i===selected} aria-controls={`${architecture}-panel`} tabIndex={i===selected?0:-1} className={`ax__step ${i===selected?'is-active':''}`} onClick={()=>select(i)} onKeyDown={e=>keyboard(e,i)}><span className="ax__index">{String(i+1).padStart(2,"0")}</span><span className="ax__step-title">{st.title}</span><span className="ax__arrow" aria-hidden="true">→</span></button>)}
   </div>
  </div>
  <div key={`${architecture}-${selected}`} className="ax__detail" role="tabpanel" id={`${architecture}-panel`} aria-labelledby={`${architecture}-tab-${selected}`}>
   <div className="ax__narrative"><p className="ax__eyebrow">STAGE {selected+1} / {model.steps.length}</p><h3>{step.title}</h3><p>{step.detail}</p><p className="ax__owner"><b>Responsible scope:</b> {step.by}</p></div>
   <aside className="ax__evidence"><span>REVIEWABLE EVIDENCE</span><p>{step.evidence}</p>{step.gate&&<p className="ax__gate"><b>Authority boundary:</b> {step.gate}</p>}</aside>
  </div>
  <div className="ax__boundary"><b>Decision and trust boundary</b><p>{model.boundary}</p></div>
  {compact&&<Link to={`/architecture/${architecture}`} className="ax__link">Explore complete architecture →</Link>}
 </section>
}
