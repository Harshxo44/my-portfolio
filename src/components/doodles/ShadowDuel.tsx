import { impact } from "./FightImpact";
import { useEffect, useRef, useState } from "react";


// Time, hip x/y, shoulder lean, grip x/y, weapon angle, rear/front foot x, lift.
// Both actors use the same local coordinates, reflected across the clash point.
const spear = [
  [0,64,78,8,90,66,-24,33,86,0],
  [1,68,81,10,94,68,-19,33,86,0],
  [1.42,55,85,-3,62,68,-10,33,86,0],
  [1.68,87,80,18,115,60,0,37,110,0],
  [1.76,87,80,18,115,60,0,37,110,0],
  [2.1,72,79,3,85,65,-36,37,110,0],
  [2.62,60,90,0,80,66,-52,31,90,0],
  [2.94,71,86,6,98,69,-68,31,90,0],
  [3.04,71,86,6,98,69,-68,31,90,0],
  [3.45,50,86,-7,67,65,-40,18,77,0],
  [4.3,50,87,4,67,82,9,18,77,0],
  [4.75,82,74,17,110,53,-12,43,105,13],
  [4.97,96,81,14,122,60,0,53,120,0],
  [5.08,96,81,14,122,60,0,53,120,0],
  [5.55,61,71,-8,76,58,-49,34,85,10],
  [5.85,60,88,10,84,78,-16,33,86,0],
  [6.3,64,78,8,90,66,-24,33,86,0],
];
const scythe = [
  [0,64,78,8,90,66,-43,33,86,0],
  [1.25,70,82,7,94,66,-32,33,86,0],
  [1.68,82,83,5,110,60,0,33,105,0],
  [1.76,82,83,5,110,60,0,33,105,0],
  [2.12,62,87,-6,68,55,-74,33,105,0],
  [2.55,92,73,4,103,51,-97,60,114,15],
  [2.94,128,81,15,167,58,0,82,148,0],
  [3.04,128,81,15,167,58,0,82,148,0],
  [3.4,126,89,13,154,82,22,82,148,0],
  [4.15,88,80,2,110,64,-34,55,115,0],
  [4.65,74,86,-5,81,51,-80,55,115,0],
  [4.97,85,81,11,110,60,0,55,115,0],
  [5.08,85,81,11,110,60,0,55,115,0],
  [5.55,55,74,-8,68,59,-56,29,82,8],
  [5.85,59,87,8,84,74,-28,29,82,0],
  [6.3,64,78,8,90,66,-43,33,86,0],
];

function rig(actor: SVGGElement, frames: number[][]) {
  const [legs, boots, body, arms, weapon, shadow] = Array.from(actor.children);
  return (time: number) => {
    const i = frames.findIndex(frame => frame[0] > time);
    const a = frames[i-1], b = frames[i];
    const u = (time-a[0])/(b[0]-a[0]);
    const [,x,y,lean,gx,gy,angle,rear,front,lift] =
      a.map((n,j) => n + (b[j]-n)*u*u*(3-2*u));
    const floor = 113-lift;
    const shoulder = x+lean, top = y-27;
    const knee = front+4, back = (x+rear)/2+5;
    legs.setAttribute("d", `M${rear} ${floor} L${back} ${floor-16} L${x} ${y} L${knee} ${y+9} L${front} ${floor}`);
    boots.setAttribute("d", `M${rear-6} ${floor+2}L${back} ${floor-19}l3 4L${rear+8} ${floor+2}Z M${knee} ${y+8}L${front-6} ${floor+2}h17l-7-5Z`);
    body.setAttribute("transform", `translate(${x} ${y}) rotate(${Math.atan2(lean,27)*180/Math.PI})`);
    const rad = angle*Math.PI/180;
    const hx = gx-21*Math.cos(rad), hy = gy-21*Math.sin(rad);
    arms.setAttribute("d", `M${gx} ${gy}L${(gx+shoulder)/2} ${top+10}L${shoulder} ${top}L${shoulder-10} ${top+17}L${hx} ${hy}`);
    weapon.setAttribute("transform", `translate(${gx} ${gy}) rotate(${angle})`);
    shadow.setAttribute("cx", String(x));
    shadow.setAttribute("opacity", String(.26-lift*.012));
  };
}

function Fighter({ mirrored = false }) {
  return <g transform={mirrored ? "translate(310 0) scale(-1 1)" : undefined}>
    <path fill="none" strokeWidth="7"/>
    <path/>
    <g>
      <path d="M-5 3L-8-29Q-3-34 6-30L4-12 8 2Z"/>
      <circle cy="-39" r="10"/>
      <path fill={mirrored ? "#274d87" : "#cd502d"} stroke="none" d="M-9-34L8-32 5-28-7-29Q-22-19-35-28Q-23-25-9-34"/>
    </g>
    <path fill="none" strokeWidth="5"/>
    <g>
      <path strokeWidth="4" d="M-42 0H39"/>
      {mirrored ? <path d="M34 6Q32-24 3-35Q47-31 45 4L39 1Z"/> :
        <path d="M24-6L46 0 24 6 28 0Z M-39 0l4 5-13-5 13-5Z"/>}
    </g>
    <ellipse cy="116" rx="39" ry="2" stroke="none"/>
  </g>;
}

export function ShadowDuel() {
  const scene = useRef<SVGSVGElement>(null);
  const [visible,show]=useState(false);
  useEffect(()=>{const io=new IntersectionObserver(([e])=>show(e.isIntersecting));io.observe(scene.current!);return ()=>io.disconnect()},[]);
  const [paused, setPaused] = useState(false);
  const clock = useRef(0);
  const manualReplay = useRef(false);
  useEffect(() => {
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const [left, right, burst] = Array.from(scene.current!.children) as SVGGElement[];
    const attack = rig(left, spear), counter = rig(right, scythe);
    let rest=0, frame = 0, previous = 0, previousTime = 0;
    function draw(now: number) {
      const still = document.hidden || reduced.matches || document.documentElement.classList.contains("reduce-motion");
      if (previous && !still) clock.current += Math.min(now-previous, 50)/1000;
      previous = now;
      if (clock.current >= 6.3) {
        clock.current=0;
        previous=0;
        previousTime=0;
        rest=window.setTimeout(restart, 14000);
        return;
      }
      const t = still ? 0 : clock.current;
      attack(t);
      counter(t);
      const hit = t >= 4.97 ? 4.97 : t >= 2.94 ? 2.94 : 1.68;
      if (previous && visible && !paused && !still && previousTime < hit && t >= hit && t-hit < .1) {
        if(hit===4.97 && manualReplay.current) { impact(scene.current!, "ideas", true); manualReplay.current=false; }
      }
      previousTime = t;
      const age = (t-hit)/.32;
      burst.setAttribute("opacity", String(age < 0 ? 0 : Math.max(0,1-age)));
      burst.setAttribute("transform", `translate(${hit === 2.94 ? 103 : 155} 59) scale(${.6+age})`);
      if (visible && !paused && !still) frame = requestAnimationFrame(draw);
    }
    const restart = () => { clearTimeout(rest); cancelAnimationFrame(frame); previous = 0; draw(0); };
    const replay = () => {manualReplay.current=true; clock.current = 0; setPaused(false); restart()};
    reduced.addEventListener("change", restart);
    document.addEventListener("visibilitychange",restart);
    window.addEventListener("replay-duel", replay);
    const observer = new MutationObserver(restart);
    observer.observe(document.documentElement, {attributes:true, attributeFilter:["class"]});
    restart();
    return () => { clearTimeout(rest);reduced.removeEventListener("change",restart);document.removeEventListener("visibilitychange",restart); window.removeEventListener("replay-duel", replay); observer.disconnect(); cancelAnimationFrame(frame); };
  }, [paused, visible]);

  return <div className="shadow-stage">
    <button type="button" className="shadow-duel" aria-label="Pause shadow duel" aria-pressed={paused}
    onClick={() => setPaused(value => !value)}>
    <svg ref={scene} viewBox="0 0 310 121" aria-hidden="true" stroke="#171717" fill="#171717" strokeLinejoin="round" strokeLinecap="round">
      <Fighter/><Fighter mirrored/>
      <g stroke="#c64a21" strokeWidth="3" fill="none">
        <path d="M-4-8l-11-21M4-9l9-28M9-4l21-11M6 7l15 18M-6 8l-12 16M-10-2l-20-7"/>
        <circle r="12" strokeWidth="1"/>
      </g>
    </svg>
    </button>
  </div>;
}
