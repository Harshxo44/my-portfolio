import { impact } from "./FightImpact";
import { BoneSpirit, Card, Cards, Dealer, rigRivals } from "./RunnerRivals";
export function Blade({ ice }: { ice: boolean }) {
  return <g className={ice ? "ice-blade" : "fire-blade"}>
    <g className="runner-flame" stroke="none">
      <path fill={ice ? "#008bce" : "#cf301c"}
        d="M5 0Q8-6 13-5L11-9Q18-5 21-9L19-12Q27-7 34-12L31-8Q39-9 43-14L41-8Q51-10 55-6L52-4 65 0Q54-1 48 5L53 8Q43 7 37 11L39 7Q31 11 25 9L28 6Q20 10 15 6L17 4Q9 6 5 0Z"/>
      <path fill={ice ? "#59defd" : "#ffa600"}
        d="M5 0L19-5 17-3 31-7 29-4 51-3 47 0 54 1 32 4 33 6 17 3 19 5Z"/>
    </g>
    <path stroke="#14151a" strokeWidth="1.6" fill="#fff2c8" d="M5-2L45-1 50 0 42 2 5 2Z"/>
    <path stroke="#14151a" strokeWidth="3.6" d="M-5 0H6M5-5V5"/>
  </g>;
}



// Seconds, hip position, lean, weapon rotation, off-hand rotation, rear/front foot.
// The opponent uses the same coordinates reflected across the center of the stage.
type Pose = [number, number, number, number, number, number, number, number];
const runner: Pose[] = [
  [0, 52,85,0,-34,214,43,61],
  [.45,55,91,7,-46,164,31,79],
  [.78,46,99,1,-118,137,25,79],
  [.96,82,88,14,-3,185,44,108],
  [1.04,82,88,14,-3,185,44,108],
  [1.24,68,95,2,-54,44,44,108],
  [1.45,53,88,-7,-80,20,30,82],
  [1.59,62,88,14,-3,-28,30,88],
  [1.66,62,88,14,-3,-28,30,88],
  [1.88,35,80,-9,14,94,14,63],
  [2.04,39,101,9,32,151,16,70],
  [2.32,72,57,9,-113,189,48,90],
  [2.48,99,88,14,-3,157,62,120],
  [2.54,99,88,14,-3,157,62,120],
  [2.75,94,99,14,36,154,62,120],
  [3.04,66,92,-4,-105,102,40,94],
  [3.22,82,88,14,-3,-12,40,108],
  [3.39,82,88,14,-3,-12,40,108],
  [3.66,47,76,-8,-61,153,22,65],
  [3.85,51,101,6,13,124,26,77],
  [4.22,52,85,0,-34,214,43,61],
];
const rival: Pose[] = [
  [0,-35,48,7,-90,120,-51,-17],
  [.47,62,98,7,-27,114,32,86],
  [.81,69,89,4,-67,64,32,86],
  [.96,82,88,14,-3,24,41,109],
  [1.04,82,88,14,-3,24,41,109],
  [1.27,63,97,-5,-107,141,41,109],
  [1.59,102,88,14,-3,156,66,124],
  [1.66,102,88,14,-3,156,66,124],
  [1.94,101,97,11,33,82,66,124],
  [2.25,79,90,4,-39,-21,54,105],
  [2.48,65,88,14,-3,12,38,88],
  [2.54,65,88,14,-3,12,38,88],
  [2.74,36,79,-10,-83,152,19,62],
  [3.01,47,98,6,-115,93,16,76],
  [3.22,82,88,14,-3,-12,42,105],
  [3.39,82,88,14,-3,-12,42,105],
  [3.7,18,52,-17,-139,115,-6,45],
  [4.22,-97,80,-15,-220,177,-120,-70],
];

// The dealer winds up before throwing a volley of cards.
const dealerTrack: Pose[] = [
  [0,-38,69,0,-75,0,-74,-11],
  [.34,44,99,5,-69,0,19,77],
  [.69,52,90,-9,-107,0,19,77],
  [.96,82,88,14,-3,0,41,109],
  [1.04,82,88,14,-3,0,41,109],
  [1.2,79,99,6,38,0,41,109],
  [1.43,86,60,3,-80,0,51,110],
  [1.59,102,88,14,-3,0,66,124],
  [1.66,102,88,14,-3,0,66,124],
  [1.98,102,103,12,52,0,66,124],
  [2.3,73,94,-6,-54,0,51,103],
  [2.48,65,88,14,-3,0,38,88],
  [2.54,65,88,14,-3,0,38,88],
  [2.77,38,86,-12,-62,0,14,68],
  [2.94,46,104,-6,-109,0,14,68],
  [3.22,82,88,14,-3,0,42,105],
  [3.39,82,88,14,-3,0,42,105],
  [3.72,12,60,-15,81,0,-12,41],
  [4.22,-96,105,-14,134,0,-120,-70],
];

function fighterRig(group: SVGGElement, poses: Pose[]) {
  const [legs, boots, body, arms, front, back, arc] = Array.from(group.querySelectorAll(":scope > .actor > *"));
  const extras = group.classList.contains("edge-rival") ? rigRivals(group) : null;
  return (time: number, throwing: boolean) => {
    const track = throwing ? dealerTrack : poses;
    const i = track.findIndex(p => p[0] > time);
    const a = track[i-1], b = track[i];
    const t = (time-a[0])/(b[0]-a[0]);
    const [, x, y, lean, angle, off, rear, lead] = a.map((n,j) => n+(b[j]-n)*t*t*(3-2*t));
    extras?.(time,x,y,angle,throwing);
    const floor = Math.min(123, y+41);
    const knee = (x+rear)/2+6;
    const shoulder = y-28;
    const grip = x+lean+20;
    const gy = y-20;
    const rad = angle*Math.PI/180;
    const hx = throwing ? grip-19*Math.cos(rad) : x-10;
    const hy = throwing ? gy-19*Math.sin(rad) : y-9;
    legs.setAttribute("d", `M${rear} ${floor}L${knee} ${floor-15}L${x} ${y}L${lead+2} ${y+10}L${lead} ${floor}`);
    boots.setAttribute("d", `M${rear-5} ${floor}L${knee} ${floor-16}L${rear+7} ${floor}ZM${lead-4} ${floor}L${lead+2} ${y+9}l7 ${floor-y-9}Z`);
    body.setAttribute("transform", `translate(${x} ${y}) rotate(${Math.atan2(lean,28)*180/Math.PI})`);
    arms.setAttribute("d", `M${hx} ${hy}L${x+lean-10} ${shoulder+10}L${x+lean} ${shoulder}l9 11L${grip} ${gy}`);
    front.setAttribute("transform", `translate(${grip} ${gy}) rotate(${angle}) scale(.82)`);
    back.setAttribute("transform", `translate(${hx} ${hy}) rotate(${off}) scale(.78)`);
    arc.setAttribute("transform", `translate(${grip} ${gy}) rotate(${angle})`);
    arc.setAttribute("opacity", String(b[4]-a[4] > 52 ? .72*Math.sin(t*Math.PI) : 0));
  };
}

export function createFight(svg: SVGSVGElement) {
  const stage = svg.querySelector(".edge-fight")!;
  const hero = fighterRig(stage.querySelector(".edge-hero")!, runner);
  const enemy = fighterRig(stage.querySelector(".edge-rival")!, rival);
  const burst = stage.querySelector(".edge-impact")!;
  const turn = svg.querySelector(".runner-recoil")!;
  const eyes = stage.querySelector(".phantom-eyes")!;
  let previousTime = 0;
  const hits = [[.96,156], [1.59,136], [2.48,173], [3.22,156]];
  return (time: number, bottom: boolean, right: boolean) => {
    const t = Math.min(4.219, time);
    const enter = Math.min(1, t/.28, (4.22-t)/.27);
    turn.setAttribute("transform", `translate(${46*enter} 0) rotate(${-90*enter} 52 85)`);
    turn.setAttribute("opacity", String(1-enter));
    stage.setAttribute("opacity", String(enter));
    eyes.setAttribute("opacity", String(right || bottom ? 0 : Math.max(0, 1-t/1.3)));
    hero(t, false);
    enemy(t, bottom);
    const [hit, x] = hits.filter(([moment]) => t >= moment).pop() ?? [-1,0];
    const age = t-hit;
    if (previousTime < hit && age >= 0 && age < .12) {
      impact(svg, bottom ? "contact" : right ? "systems" : "ideas", hit === 3.22);
    }
    previousTime = t;
    burst.setAttribute("opacity", String(Math.max(0,1-age*4)));
    burst.setAttribute("transform", `translate(${x} 66) scale(${.35+age*5}) rotate(${age*100})`);
  };
}

function RivalWeapon() {
  return <>
    <g className="violet-sword" stroke="#8d43c4" strokeWidth="1.8">
      <path fill="#45205f" d="M5 0Q9-15 19-18Q13-10 20-8Q29-6 34-17Q32-7 46-8L56-3 45 2 22 5Z"/>
      <path fill="#161022" d="M-7-2H34L54-6 46 2 4 4H-7ZM4-8H8V8H4Z"/>
    </g>
    <g className="blood-scythe" stroke="#290d24" fill="#e51c47" strokeWidth="2">
      <path strokeWidth="5" d="M-46 0H46"/>
      <path d="M42 0Q78-33 41-99Q54-45 23-7Z"/>
      <path stroke="#ff9a98" fill="none" d="M38-7Q61-29 46-76"/>
      <path d="M24-7L44-11 52 3 34 12ZM47-8L65-11 51-2 65 2 48 6 56 13 39 9Z"/>
      <circle cx="39" r="4" fill="#210f20"/>
    </g>
    <g className="deal-attack">
      {[8,26,46].map((x,i) => <g key={x} transform={`translate(${x} 0) rotate(${i*24-30})`}><Card index={i}/></g>)}
    </g>
    <g className="bone-claw" fill="#f4d49a" stroke="#623925" strokeWidth="2">
      <path d="M-3-4L23-6 31-3 44-10 53-6 43-6 35 0 48-1 55 4 37 3 44 9 52 11 42 13 28 6 19 3 -3 4Z"/>
    </g>
  </>;
}

function Combatant({ enemy = false }) {
  return <g className={enemy ? "edge-rival" : "edge-hero"} transform={enemy ? "translate(312 0) scale(-1 1)" : undefined}>
    {enemy && <><Cards front={false}/><BoneSpirit/></>}
    <g className="actor">
    <path fill="none" strokeWidth="4"/>
    <path fill="currentColor"/>
    <g>
      {enemy && <path className="edge-aura" stroke="none" fill="#813ac2" opacity=".75"
        d="M-9 3Q-29-11-18-44Q-17-26-11-35Q-19-55-4-70Q-8-47 1-53L9-66Q5-42 16-49Q24-32 9-21L15-30Q21-4 6 6Z"/>}
      <path d="M-3 2L-6-29 7-29 3 1Z" fill="currentColor"/>
      <circle cy="-36" r="8" fill={enemy ? "#170e21" : "var(--paper)"}/>
      {enemy && <Dealer/>}
      {enemy && <path className="phantom-face" stroke="#ff2c62" strokeWidth="3" d="M-2-37l2 1m5-1-1 1"/>}
    </g>
    <path strokeWidth="3.7"/>
    <g>{enemy ? <RivalWeapon/> : <Blade ice={false}/>}</g>
    <g className="edge-secondary">{enemy ? <RivalWeapon/> : <Blade ice/>}</g>
    <path stroke="none" fill={enemy ? "#be57ed" : "#ff7827"} d="M-15-42Q53-50 46 5Q36-41-15-42Z"/>
    </g>
    {enemy && <Cards front/>}
  </g>;
}

export function EdgeFight() {
  return <g className="edge-fight" opacity="0">
    <path d="M8 125Q143 122 302 125M72 129L246 127" opacity=".38" strokeWidth="1.4"/>
    <g className="phantom-eyes" opacity=".9" transform="translate(222 16)" stroke="#562381" fill="#c070ff">
      <path d="M-3 3Q-6-13-35-24Q-27 1-3 3ZM3 3Q6-13 35-24Q27 1 3 3Z"/>
      <path d="M-17-11v6M17-11v6" stroke="#230838" strokeWidth="4"/>
    </g>
    <Combatant/>
    <Combatant enemy/>
    <g className="edge-impact" stroke="#f57336">
      <path fill="#fff4bd" d="M-5-6L-31-23 -8-3 -22 5 -5 3 6 25 4 4 33 16 7 0 21-27 2-7 -4-22Z"/>
      <circle r="23" strokeWidth="1.2"/>
    </g>
  </g>;
}
