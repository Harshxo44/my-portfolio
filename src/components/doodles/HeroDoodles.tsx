import { ListeningRoom } from "./ListeningRoom";
import { useCatSounds } from "./CatSounds";
import { useState } from 'react';
export function HeroDoodles() {
const { enabled, toggle } = useCatSounds();
const [selected,setSelected]=useState('');const [seen,setSeen]=useState<string[]>([]);const [dismissed,setDismissed]=useState(false);
const labels:Record<string,string>={car:'Velora project',headphones:'Listening room',ai:'Neural network',coding:'Focus terminal',exploration:'Explore somewhere new'};
const activate=(id:string)=>{setSelected(id);setSeen(s=>s.includes(id)?s:[...s,id]);if(id==='coding')document.getElementById('hero-command')?.focus();if(id==='exploration'){const ids=['about','projects','skills','resume'];const el=document.getElementById(ids[Math.floor(Math.random()*ids.length)]);el?.scrollIntoView({behavior:'auto'});if(el){el.tabIndex=-1;el.focus({preventScroll:true});}}};
return <div className="universe-objects"><div className="object-tray">
<button className={'universe-object object-car '+(selected==='car'?'active':'')} aria-pressed={selected==='car'} onClick={()=>activate('car')} aria-label={labels.car}><svg viewBox="0 0 160 100" className="doodle-svg doodle-wide" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 68h118c6 0 9-4 7-8l-8-16c-2-4-5-6-10-6H62l-14-15H34c-4 0-7 3-8 7l-5 24c-1 7 2 14 9 14Z" />
          <path d="M58 38h60l-12-14H72Z" />
          <circle cx="48" cy="69" r="12" />
          <circle cx="118" cy="69" r="12" />
          <path d="M34 55h10M128 55h8M73 78h28" />
          <path d="M18 83c18 5 34 6 48 3M110 85c13 2 25 1 38-4" strokeDasharray="4 6" />
        </svg><span>{labels.car}</span></button><button className={'universe-object object-headphones '+(selected==='headphones'?'active':'')} aria-pressed={selected==='headphones'} onClick={()=>activate('headphones')} aria-label={labels.headphones}><svg viewBox="0 0 120 120" className="doodle-svg" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 68V55a40 40 0 0 1 80 0v13" />
          <path d="M20 68c-5 0-9 4-9 9v13c0 5 4 9 9 9h9V68Z" />
          <path d="M100 68c5 0 9 4 9 9v13c0 5-4 9-9 9h-9V68Z" />
          <path d="M29 99c5 8 13 12 23 12M91 99c-5 8-13 12-23 12" strokeDasharray="3 5" />
          <text x="35" y="44" fill="currentColor" stroke="none" fontSize="9" fontFamily="Courier New, monospace">MEOW</text>
        </svg><span>{labels.headphones}</span></button><button className={'universe-object object-ai '+(selected==='ai'?'active':'')} aria-pressed={selected==='ai'} onClick={()=>activate('ai')} aria-label={labels.ai}><svg viewBox="0 0 120 120" className="doodle-svg" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Handdrawn neural nodes */}
          <circle cx="35" cy="40" r="10" strokeDasharray="100" />
          <circle cx="85" cy="35" r="12" />
          <circle cx="60" cy="85" r="11" />
          <circle cx="25" cy="90" r="7" />
          <circle cx="95" cy="85" r="7" />
          {/* Connecting lines */}
          <path d="M 44 43 L 74 37" />
          <path d="M 39 49 L 54 76" />
          <path d="M 78 44 L 66 75" />
          <path d="M 32 90 L 50 87" />
          <path d="M 71 85 L 88 85" />
          {/* Handwritten annotation */}
          <text x="32" y="22" fill="currentColor" stroke="none" fontSize="9" fontFamily="Comic Sans MS, cursive" letterSpacing="0.05em">AI / ML</text>
        </svg><span>{labels.ai}</span></button><button className={'universe-object object-coding '+(selected==='coding'?'active':'')} aria-pressed={selected==='coding'} onClick={()=>activate('coding')} aria-label={labels.coding}><svg viewBox="0 0 130 110" className="doodle-svg" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Handdrawn terminal window */}
          <rect x="10" y="15" width="110" height="80" rx="6" />
          <line x1="10" y1="35" x2="120" y2="35" />
          <circle cx="25" cy="25" r="3" fill="currentColor" />
          <circle cx="36" cy="25" r="3" fill="currentColor" />
          <circle cx="47" cy="25" r="3" fill="currentColor" />
          {/* Code lines */}
          <path d="M 22 50 L 34 58 L 22 66" />
          <line x1="42" y1="66" x2="75" y2="66" />
          <line x1="22" y1="80" x2="95" y2="80" strokeDasharray="3 3" />
          <text x="75" y="27" fill="currentColor" stroke="none" fontSize="8" fontFamily="Courier New, monospace">sh.run()</text>
        </svg><span>{labels.coding}</span></button><button className={'universe-object object-exploration '+(selected==='exploration'?'active':'')} aria-pressed={selected==='exploration'} onClick={()=>activate('exploration')} aria-label={labels.exploration}><svg viewBox="0 0 110 110" className="doodle-svg" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="55" cy="55" r="40" />
          {/* Compass dial marks */}
          <line x1="55" y1="18" x2="55" y2="24" />
          <line x1="55" y1="86" x2="55" y2="92" />
          <line x1="18" y1="55" x2="24" y2="55" />
          <line x1="86" y1="55" x2="92" y2="55" />
          {/* Compass needle */}
          <polygon points="55,25 63,55 55,85 47,55" />
          <circle cx="55" cy="55" r="4" fill="currentColor" />
          <text x="49" y="14" fill="currentColor" stroke="none" fontSize="10" fontWeight="bold" fontFamily="Courier New, monospace">N</text>
        </svg><span>{labels.exploration}</span></button></div><div className="object-inspector" aria-live="polite">
{!selected&&<p>Choose an object. Follow a curiosity.</p>}
{selected==='car'&&<><h3>Velora / connected vehicle intelligence</h3><p>A prototype with a Spring Boot backend, Android BLE integration and deterministic AI orchestration for vehicle diagnostics.</p><a href="https://github.com/Harshxo44/Velora" target="_blank" rel="noreferrer">Explore the project ↗</a></>}
{selected==='headphones'&&<><ListeningRoom/><h3>Cat meows / {enabled ? "on" : "off"}</h3><button type="button" onClick={toggle}>{enabled ? "Mute" : "Enable"} meows</button></>}
{selected==='ai'&&<><h3>Signal activated / AI &amp; ML</h3><p>Python, NLP, TF-IDF, Random Forest, Logistic Regression, speech recognition and text-to-speech.</p></>}
{selected==='coding'&&<p>Terminal ready. Type help.</p>}{selected==='exploration'&&<p>A new destination selected.</p>}
</div>{seen.length>=3&&!dismissed&&<div role="status" className="discovery-achievement">Achievement unlocked: Three curiosities discovered.<button onClick={()=>setDismissed(true)} aria-label="Dismiss discovery achievement">Dismiss ×</button></div>}</div>;
}
