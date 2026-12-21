import { impact } from "./FightImpact";
import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Control points and tip positions in the same drawing units as the duel.
const lashes = [
  [102, 21, 44, -5, 12, 70],
  [164, -1, 95, -2, 65, 34],
  [140, 25, 177, 81, 109, 121],
  [135, 81, 68, 104, 24, 135],
];

function smooth(value: number) {
  const t = Math.max(0, Math.min(value, 1));
  return t*t*(3-2*t);
}

function rigTendrils(svg: SVGSVGElement) {
  const strands = Array.from(svg.querySelectorAll("[data-strand]"));
  const torso = svg.querySelector("[data-torso]")!;
  const marks = svg.querySelector("[data-marks]")!;
  return (time: number, elapsed: number, still: boolean, hit: number) => {
    const recoil = smooth(elapsed/.23) - smooth((elapsed-.23)/.18);
    const thrust = smooth((elapsed-.23)/.16) - smooth((elapsed-.5)/.62);
    const sway = still ? 0 : Math.sin(time*3)*2;
    const lean = sway + recoil*12 - thrust*13 + hit*34;
    torso.setAttribute("transform", `rotate(${lean} 70 90)`);
    marks.setAttribute("opacity", String(.68 + .32*thrust));
    marks.setAttribute("transform", `translate(${thrust*4} ${-thrust*6})`);

    strands.forEach((strand, i) => {
      const [ax,ay,bx,by,x,y] = lashes[i];
      const phase = elapsed - i*.027;
      const reach = smooth((phase-.23)/.16) - smooth((phase-.5)/.62);
      const wave = still ? 0 : Math.sin(time*3+i*1.7)*9;
      const curl = still ? 1 : smooth((time-i*.09)/.65);
      const targetY = 64 + i*16;
      const blend = (start: number, end: number) => start + (end-start)*reach;
      const cx = blend(bx+wave+recoil*21, 24);
      const cy = blend(by-wave, targetY-12+i*8);
      const tipX = blend(x+wave+recoil*26, -97+Math.abs(i-1.5)*12);
      const tipY = blend(y+wave*.7, targetY);
      const angle = Math.atan2(tipY-cy, tipX-cx)*180/Math.PI;
      strand.setAttribute("transform", `translate(${lean*.45} 0) translate(76 70) scale(${curl}) translate(-76 -70)`);
      strand.children[0].setAttribute("d", `M76 70 C${blend(ax,120)} ${ay+sway} ${cx} ${cy} ${tipX} ${tipY}`);
      strand.children[1].setAttribute("transform", `translate(${tipX} ${tipY}) rotate(${angle})`);
    });
  };
}

function FlameFighter() {
  return <g transform="translate(-128 0)">
    <path d="M-59 154l20-10 8 5 8-9 19 12 16-5 10-8 8 6 13-6 7 13M-49 158l83-4m-63 7 34-3" strokeWidth="1.6"/>
    <g data-aura="" stroke="#c42124" fill="#e63221" strokeWidth="2">
      <path fillOpacity=".09" d="M-43 149Q-61 133-48 106L-50 118Q-33 98-44 75L-47 88Q-53 60-35 45L-35 54Q-20 36-24 22L-19 28Q-5 19 3-6L7 8 15-11Q19 13 12 22L21 16Q17 31 35 39L34 28Q52 47 43 72L51 61Q54 84 40 98L43 87Q27 109 42 119L45 108Q53 130 32 148L24 130 20 143Q4 109 16 91L3 102 -3 84Q-14 98-9 112L-17 105Q-33 121-28 145L-36 130Z"/>
      <path d="M-47 134Q-50 108-38 104L-40 112 -28 97 -35 123 -36 114ZM-39 69L-32 45 -29 55 -17 32 -24 59 -26 53ZM-12 32L5 7 1 20 12 10 7 33 4 23 -8 43ZM28 64L33 42 39 50 42 44 39 71 35 55ZM30 132L31 102 38 116 42 111 37 136 36 126Z"/>
      <path strokeWidth="1.1" d="M-42 137l7-28m-8-23 5-30m5 21 4-26m1 14 6-22m5 10 4-18m3 8 3-15m22 8-3 14m10-17-3 21m9-12-4 25m15 15 5-28m-9 38 4-24m-12 51-4 18"/>
    </g>
    <g strokeWidth="5" stroke="#1f1716">
      <path data-legs=""/>
      <path data-back-arm=""/>
      <g data-fire-body="">
        <path d="M0 0Q-9-17-4-36L5-36 2-6Z" fill="#21191a"/>
        <circle cx="6" cy="-43" r="9" fill="#21191a"/>
        <path d="M8-41l4-6" stroke="#ff312c" strokeWidth="2.5"/>
      </g>
      <path data-fist-arm=""/>
    </g>
    {[0,1].map(i => <g key={i} data-fist="">
      <path fill="#ed3421" stroke="#be1616" d="M-2 8Q-15 6-10-15L-7-7Q-3-19-6-30Q5-19 4-11L8-15Q17 5-2 8Z"/>
      <path fill="#ffb435" stroke="none" d="M-6 2L-4-12 -1-7 2-16 6 3Z"/>
      <circle r="4" fill="#24191b"/>
    </g>)}
    <g data-blast="" stroke="#bc1e18" fill="#ff5223">
      <path d="M0 0Q25-20 58-13L45-19Q87-17 110-8L99-14Q124-9 136 0 109 16 79 13L91 9Q55 17 35 10L53 8Z"/>
      <path fill="#ffdc60" stroke="none" d="M4 0L67-6 53-2 109-6 128 0 68 7 76 3Z"/>
    </g>
  </g>;
}

function rigFire(svg: SVGSVGElement) {
  const aura = svg.querySelector("[data-aura]")!;
  const body = svg.querySelector("[data-fire-body]")!;
  const legs = svg.querySelector("[data-legs]")!;
  const back = svg.querySelector("[data-back-arm]")!;
  const arm = svg.querySelector("[data-fist-arm]")!;
  const fists = svg.querySelectorAll("[data-fist]");
  const blast = svg.querySelector("[data-blast]")!;
  const sparks = svg.querySelector("[data-sparks]")!;
  const tendrils = rigTendrils(svg);
  return (time: number, t: number, still: boolean) => {
    const pulse = (start: number, rise: number, hold: number, fall: number) =>
      smooth((t-start)/rise) - smooth((t-start-rise-hold)/fall);
    const guard = pulse(.16,.23,.19,.54);
    const windup = pulse(1.17,.57,0,.17);
    const strike = pulse(1.74,.17,.28,.52);
    const bolt = pulse(1.85,.19,.1,.24);
    const recoil = pulse(2.03,.12,.1,.55);
    const idle = still ? 0 : Math.sin(time*4);
    const x = 13*strike - 8*guard - 9*windup;
    const y = 99 + 8*windup + idle*1.5;
    const lean = 17*strike - 10*windup - 6*guard;
    const shoulder = x+lean;
    const handX = 16 + 20*guard + 49*strike - 22*windup;
    const handY = y+8 - 39*guard - 37*strike - 14*windup;
    const rearX = x-20-13*strike;
    const rearY = y+14-26*guard-10*windup;
    legs.setAttribute("d", `M-25 151l-8-4L-14 123 ${x} ${y}L${16+10*strike} 119 12 146l10 3`);
    body.setAttribute("transform", `translate(${x} ${y}) rotate(${lean*1.5})`);
    back.setAttribute("d", `M${shoulder} ${y-35}L${rearX} ${y-10}L${rearX} ${rearY}`);
    arm.setAttribute("d", `M${shoulder} ${y-35}L${handX-11} ${handY-17+guard*35+strike*18}L${handX} ${handY}`);
    fists[0].setAttribute("transform", `translate(${rearX} ${rearY}) rotate(-12)`);
    fists[1].setAttribute("transform", `translate(${handX} ${handY}) rotate(${-strike*84})`);
    blast.setAttribute("transform", `translate(${handX} ${handY}) scale(${bolt} ${Math.sqrt(bolt)})`);
    const flicker = still ? 0 : Math.sin(time*19);
    aura.setAttribute("transform", `translate(${x} 150) skewX(${flicker*3+strike*12}) scale(${1+.28*windup} ${1+flicker*.045+windup*.16}) translate(0 -150)`);
    const age = t >= 2.03 ? t-2.03 : t-.46;
    sparks.setAttribute("opacity", String(age < 0 ? 0 : Math.max(0,1-age*3)));
    sparks.setAttribute("transform", `translate(${t >= 2.03 ? 67 : -91} 73) scale(${.35+Math.max(0,age)*4})`);
    tendrils(time, t, still, recoil);
  };
}

export function CrimsonFighter() {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const clock = useRef(0);
  const start = useRef(1.65);
  useEffect(() => {
    const pose = rigFire(ref.current!);
    let frame = 0, previous = 0, previousTime = 0;
    function draw(now: number) {
      const still = !!reduced || document.documentElement.classList.contains("reduce-motion");
      if (previous && !still) clock.current += Math.min(now-previous,50)/1000;
      previous = now;
      const t = still ? 4 : (clock.current-start.current+5.8)%5.8;
      pose(clock.current, t, still);
      const hit = t >= 2.03 ? 2.03 : .46;
      if (visible && !still && previousTime < hit && t >= hit && t-hit < .1) {
        impact(ref.current!, "systems", hit === 2.03);
      }
      previousTime = t;
      if (visible && !still) frame = requestAnimationFrame(draw);
    }
    const restart = () => { cancelAnimationFrame(frame); previous = 0; draw(0); };
    const observer = new MutationObserver(restart);
    observer.observe(document.documentElement, { attributes:true, attributeFilter:["class"] });
    restart();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [visible, reduced]);

  return <button type="button" className="crimson-fighter" aria-label="Replay the fire and tendril duel"
    onClick={() => { start.current = clock.current; }}>
      <svg ref={ref} viewBox="-190 -24 360 192" aria-hidden="true" stroke="#171418" strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <FlameFighter/>
        {lashes.map((_, i) => <g key={i} data-strand="">
          <path/>
          <g stroke="#a6142c" strokeWidth=".9" fill="#b41932">
            <path d="M0 0L-19-7 -16-4 -30-3 -43 0 -28 2 -19 6 -21 3Z"/>
            <path d="M-32-4L-9-3M-24 6L-4 2M-42 2L-19 2"/>
            <path d="M-23-1L-10 0" stroke="#e06965"/>
          </g>
        </g>)}
        <path d="M71 85Q65 117 62 137L54 144M70 85L87 147 95 155"/>
        <path strokeWidth=".9" d="M61 141l-10 8m8-3-9 7m36-5 9 10m-7-5 4 5"/>
        <g data-torso="">
          <path d="M70 91L73 60Q65 83 55 69L52 66M74 61Q83 71 79 84M74 72l4-3m-5 8 4-3"/>
          <path fill="#171418" d="M73 58C78 46 59 44 60 56Q61 66 73 58ZM50 65l4 4 1-3-3-2ZM78 81l2 4 1-6Z"/>
          <path d="M65 57l4-5" stroke="#ef3348"/>
        </g>
        <g data-marks="" fill="#ac142b" strokeWidth="1.7">
          <path d="M132 15L150 8 146 23 135 29 136 24 142 20 142 17 134 20ZM152 14l4-9m0 8 4-7"/>
        </g>
        <g data-sparks="" stroke="#d3351d" strokeWidth="2.4">
          <path fill="#ffdc60" d="M-24-17L-4-6 3-25 6-6 24-15 10 0 27 9 6 5 0 22 -4 6 -26 15 -11 1Z"/>
          <path d="M-28-22l-9-8M25 22l9 5M11-23l5-11"/>
        </g>
      </svg>
  </button>;
}
