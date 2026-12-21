import { useState } from "react";

const pen = {
  fill: "none", stroke: "currentColor", strokeWidth: 1.8,
  strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
} as const;

const satellites = [
  { stage: "CURIOSITY", ink: <path d="M14 31C14 24 5 23 6 14C7 -1 31 -2 33 14C34 22 25 26 25 30L14 31ZM14 34L25 33M16 37Q21 41 24 36M18 30L14 15Q20 23 25 14L22 30"/> },
  { ink: <path d="M4 10Q17 8 36 10L35 32L5 31ZM5 11Q19 26 22 23L35 11M5 30L15 21M35 31L25 21"/> },
  { stage: "EXPERIMENTATION", ink: <path d="M26 23C15 36 -3 19 6 8C17 -5 36 11 26 23ZM23 26Q36 41 38 35L28 22M8 15Q9 23 17 23"/> },
  { ink: <path d="M4 22C3 -4 36 -5 36 22M9 20C9 1 31 0 31 20M12 18Q-4 17 4 32Q6 35 13 34ZM28 18Q45 17 36 32Q35 34 27 34Z"/> },
  { stage: "BUILDING", ink: <path d="M4 29L3 7Q4 4 9 5L34 5Q37 5 36 10L36 28Q35 31 30 30L4 29ZM4 12L36 11M8 8H9M13 8H14M15 17L10 21L15 25M25 17L30 21L25 25M22 15L18 27"/> },
  { ink: <path d="M6 11Q17 11 20 15C29 3 43 20 35 26Q32 30 6 29C-1 28 0 19 5 18C2 7 14 2 20 15M15 23L16 23M14 19Q20 18 20 24M14 15Q25 14 24 24M11 33L9 36M20 33L18 37M29 33L27 36"/> },
];

function Laptop() {
  return <svg {...pen} viewBox="0 0 112 94">
    <path d="M17 62L16 13Q16 7 22 7Q62 5 92 8Q97 8 96 15L94 62ZM22 55L21 13Q53 11 90 14L89 56Q57 54 22 55ZM17 62L5 84L106 86L94 62M5 84L6 89L106 90V86"/>
    <path strokeWidth="1.25" d="M20 66L91 67L97 80L14 79ZM18 70L93 71M16 74L95 75M26 66L21 79M32 66L28 79M38 66L35 79M44 66L42 74M50 66L49 74M56 66V74M62 66L63 74M68 66L70 79M75 66L78 79M82 67L86 80"/>
    <g stroke="var(--hero-orange)" strokeWidth="2.6">
      <path d="M43 26L32 34L43 42M68 26L79 35L68 42M59 22L52 46"/>
      <path className="signal-rays" d="M4 17L10 21M2 29L9 28M102 20L108 14M102 27L110 26"/>
    </g>
  </svg>;
}

export function TechOrbit({ onActivate }: { onActivate: (stage: string) => void }) {
  const [take, replay] = useState(0);
  return <div className="orbital-system">
    <div className="orbit" />
    <div className="orbit orbit-two" />
    <div className="orbit orbit-three" />
    <div className="tech-wheel">
      {satellites.map(({ stage, ink }, i) => {
        const angle = 2 * Math.PI * i / satellites.length - 1.35;
        const icon = <svg {...pen} viewBox="0 0 40 40">{ink}</svg>;
        return <div key={i} className="tech-satellite" style={{
          left: 105 + 103 * Math.cos(angle), top: 105 + 103 * Math.sin(angle),
        }}>
          {stage ? <button type="button" className="orbit-node" aria-label={stage}
            onClick={() => onActivate(stage)}>{icon}</button> : icon}
        </div>;
      })}
    </div>
    <button type="button" aria-label="Shipping" className="sketch sketch-laptop orbit-center"
      onClick={() => { replay(n => n + 1); onActivate("SHIPPING"); }}>
      <span className="ink-depth">
        <span key={take} className={take ? "ink-replay" : ""}><Laptop /></span>
      </span>
    </button>
  </div>;
}
