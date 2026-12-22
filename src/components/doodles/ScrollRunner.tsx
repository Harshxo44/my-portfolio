import { createRoute } from "./runnerRoute";
import { useEffect, useRef } from "react";

import { Blade, EdgeFight, createFight } from "./EdgeFight";

const sides = [-1, 1] as const;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// The local x axis runs along the page edge. Feet meet the edge at y = 38.
function createPose(svg: SVGSVGElement) {
  const body = svg.querySelector(".runner-body")!;
  const spine = svg.querySelector(".runner-spine")!;
  const head = svg.querySelector(".runner-head")!;
  const limbs = Array.from(svg.querySelectorAll(".runner-limb"), group => {
    const [leg, boot, arm, blade] = Array.from(group.children);
    return { leg, boot, arm, blade, flame: blade.firstElementChild! };
  });

  return (phase: number, speed: number, direction: number, angle = 90) => {
    const drop = speed * (1.6 * Math.cos(2 * phase) - 1);
    const lean = speed * 13;
    body.setAttribute("transform", `translate(52 85) rotate(${angle}) scale(${direction} 1)`);
    spine.setAttribute("d", `M0 ${drop}Q${lean*.34} -13 ${lean} -29`);
    head.setAttribute("transform", `translate(${lean+speed*3} ${-35+drop*.4})`);

    sides.forEach((side, i) => {
      const { leg, boot, arm, blade, flame } = limbs[i];
      const swing = Math.sin(phase)*side;
      const lift = Math.max(0, Math.cos(phase)*side);
      const footX = mix(side*9, 25*swing-6, speed);
      const footY = 38 - speed*(lift*21 + 5*swing*swing);
      // Bend the knee from the hip-to-ankle distance, keeping the shins rigid.
      const dy = footY-drop;
      const length = Math.hypot(footX, dy);
      const bend = speed*Math.sqrt(Math.max(0, 21**2 - (length/2)**2));
      const kneeX = footX/2 + bend*dy/length;
      const kneeY = drop+dy/2 - bend*footX/length;
      leg.setAttribute("d", `M0 ${drop}L${kneeX} ${kneeY}L${footX} ${footY}`);
      boot.setAttribute("d", `M${kneeX} ${kneeY}L${footX-3} ${footY}h${6+speed*3}Z`);

      const elbowX = mix(side*10, lean-7-10*swing, speed);
      const elbowY = mix(-21, -16-5*swing*swing, speed);
      const handX = mix(side*20, elbowX+10-6*swing, speed);
      const handY = mix(-18, elbowY-10*swing+side*6, speed);
      arm.setAttribute("d", `M${lean} -29L${elbowX} ${elbowY}L${handX} ${handY}`);
      const angle = mix(side < 0 ? 214 : -34, side < 0 ? 207+swing*6 : -203+swing*7, speed);
      blade.setAttribute("transform", `translate(${handX} ${handY}) rotate(${angle}) scale(.8)`);
      flame.setAttribute("transform", `scale(${1+speed*(.23+.09*Math.sin(phase*4+i))} ${1+speed*.22*Math.cos(phase*5+i)})`);
    });
  };
}

// Build the bolt in runner coordinates so the last segment meets the locked blades.
function lightning(height: number) {
  const steps = Math.max(6, Math.ceil(height/32));
  let bolt = "M71 85", branches = "";
  for (let i = 1; i <= steps; i++) {
    const y = 85 - height*i/steps;
    const x = 71 + Math.min(i, 5)*12 + (Math.random()-.5)*46;
    bolt += ` L${x} ${y+9} l${i%2 ? 14 : -14} -9`;
    if (i%4 === 2) branches += ` M${x} ${y+9} l23 9 -3 10 27 13`;
  }
  return { bolt, branches };
}

export function ScrollRunner() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current!;
    const pose = createPose(svg);
    const fight = createFight(svg);
    const route = createRoute();
    let width = 0;
    function measure() {
      width = Math.max(1, document.documentElement.clientWidth - svg.getBoundingClientRect().width);
    }
    measure();
    const resize = new ResizeObserver(() => { measure(); wake(); });
    resize.observe(svg);
    resize.observe(document.documentElement);
    const turn = svg.querySelector(".runner-recoil")!;
    const stage = svg.querySelector(".edge-fight")!;
    const bolts = svg.querySelectorAll<SVGPathElement>(".bolt-channel");
    const forks = svg.querySelector(".bolt-forks")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = window.scrollY, lastTime = 0, frame = 0;
    let phase = 0, speed = 0, direction = 1;
    let topArmed = false, bottomArmed = true;
    let encounter: { bottom: boolean; start: number } | null = null;

    function stopFight() {
      encounter = null;
      svg.classList.remove("runner-hit", "runner-battle", "runner-bottom", "runner-summon", "runner-reaper");
      turn.removeAttribute("transform");
      turn.removeAttribute("opacity");
      stage.setAttribute("opacity", "0");
    }

    function finishFight(right: boolean) {
      const advance = encounter?.bottom !== right;
      stopFight();
      if (advance) {
        route.leaveCorner();
        if (!right) bottomArmed = true;
      }
      return advance;
    }

    function tick(now: number) {
      frame = 0;
      const dt = Math.min(50, now-lastTime || 16);
      lastTime = now;
      const y = Math.max(0, window.scrollY);
      const delta = y-lastY;
      lastY = y;
      if (delta) direction = Math.sign(delta);
      const range = Math.max(1, document.documentElement.scrollHeight-window.innerHeight);
      const atTop = y <= 1;
      const atBottom = range-y <= 1;
      const progress = atTop ? 0 : atBottom ? 1 : y/range;
      const travel = Math.max(0, window.innerHeight-302);
      const path = route.step(progress, width, travel, dt);
      let advance = false;
      const target = path.crossing ? 1 : Math.min(1, Math.abs(delta)/dt*1.7);
      speed = mix(speed, target, 1-Math.exp(-dt/(target > speed ? 45 : 145)));
      phase += Math.min(.033*dt, Math.abs(delta)*.042 + speed*dt*(path.crossing ? .026 : .013));
      const top = 144 + path.y;
      svg.style.transform = `translate3d(${path.x}px,${top}px,0) scaleX(${path.right ? -1 : 1})`;
      // Re-arm only after leaving the edge, ignoring overscroll.
      if (y > 64) topArmed = true;
      if (range-y > 64) bottomArmed = true;
      if (encounter && !(encounter.bottom ? atBottom : atTop)) advance = finishFight(path.right);
      if (!advance && !encounter && ((atTop && topArmed) || (atBottom && bottomArmed)) &&
          path.arrived) {
        topArmed = bottomArmed = false;
        encounter = { bottom: atBottom, start: now };
        svg.classList.add("runner-battle");
        svg.classList.toggle("runner-bottom", atBottom && path.right);
        svg.classList.toggle("runner-reaper", atBottom && !path.right);
        svg.classList.toggle("runner-summon", atTop && path.right);
      }
      if (encounter) {
        const elapsed = (now-encounter.start)/1000;
        fight(elapsed, encounter.bottom, path.right);
        // The bolt takes 150 ms to travel down to the fourth clash.
        if (elapsed >= 3.07 && elapsed < 3.4 && !svg.classList.contains("runner-hit")) {
          const scale = svg.getBoundingClientRect().width / 106;
          const { bolt, branches } = lightning(85 + top/scale);
          bolts.forEach(path => path.setAttribute("d", bolt));
          forks.setAttribute("d", branches);
          svg.classList.add("runner-hit");
        }
        if (elapsed >= 4.22) advance = finishFight(path.right);
      }
      svg.dataset.running = String(speed > .05 || !!encounter);
      pose(phase, encounter ? 0 : speed, path.crossing || encounter ? 1 : direction, path.angle);
      if (advance || encounter || speed > .003 || path.moving) frame = requestAnimationFrame(tick);
      else {
        pose(0, 0, direction);
        lastTime = 0;
      }
    }
    function wake() {
      if (reduced.matches || document.documentElement.classList.contains("reduce-motion")) {
        cancelAnimationFrame(frame);
        frame = 0;
        stopFight();
        topArmed = bottomArmed = false;

        lastY = window.scrollY;
      } else if (!frame) frame = requestAnimationFrame(tick);
    }
    const observer = new MutationObserver(wake);
    observer.observe(document.documentElement, { attributes:true, attributeFilter:["class"] });
    reduced.addEventListener("change", wake);
    window.addEventListener("scroll", wake, { passive:true });
    window.addEventListener("resize", wake);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  return <svg ref={ref} className="scroll-runner" viewBox="0 0 106 160" aria-hidden="true"
    stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinejoin="round" strokeLinecap="round">
    <g className="runner-recoil">
      <g className="runner-body">
        <path opacity=".36" strokeWidth="1" d="M-29 39L27 38M-20 40L14 41"/>
        <path className="runner-spine"/>
        <circle className="runner-head" r="6.4" fill="var(--paper)"/>
        {sides.map(side => <g className="runner-limb" key={side}>
          <path/><path fill="currentColor"/><path/>
          <Blade ice={side < 0}/>
        </g>)}
      </g>
    </g>
    <g transform="translate(98 85) scale(1.35) translate(-52 -85)">
      <EdgeFight />
      <g className="runner-lightning" transform="translate(85 -19)" stroke="#da1748">
        <g className="bolt-flash">
          <path className="bolt-channel" pathLength="1" strokeWidth="15" opacity=".23"/>
          <path className="bolt-channel" pathLength="1" strokeWidth="7"/>
          <path className="bolt-channel" pathLength="1" stroke="#fff6ec" strokeWidth="3.5"/>
        </g>
        <g className="bolt-discharge">
          <path className="bolt-forks" strokeWidth="1.8"/>
          <path d="M71 85L44 107 50 119 22 128 25 147 -5 173M46 115L31 113 7 136" strokeWidth="6"/>
          <path d="M71 85L44 107 50 119 22 128 25 147 -5 173" stroke="#fff4eb"/>
        </g>
        <g className="bolt-sparks" stroke="#ff4861">
          <circle cx="71" cy="85" r="12" fill="#fff" stroke="#ffb4b3"/>
          <path d="M49 81l-28-9m39-5-16-21m44 31 36-10m-29 26 20 12m-44 1 1 24m10-28 6 9"/>
        </g>
      </g>
    </g>
  </svg>;
}
