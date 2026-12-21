import { useRef, useState } from "react";
import { useInView } from "framer-motion";

// Each ribbon has a shaded return behind the dial and a numbered face in front.
const bands = [
  { angle: 49, hours: ["XII", "XI", "X", "IX", "VIII", "VII"] },
  { angle: -46, hours: ["VI", "V", "IV", "III", "II", "I"] },
];
const front = "M24 232C21 347 454 369 456 235";
const back = "M24 232C22 118 453 102 456 235";

export function InkClock() {
  const ref = useRef<HTMLButtonElement>(null);
  const visible = useInView(ref);
  const [paused, setPaused] = useState(false);
  return (
    <button ref={ref} type="button" className="ink-clock"
      aria-label="Pause the illustrated clock" aria-pressed={paused}
      data-still={!visible || paused} onClick={() => setPaused(value => !value)}>
      <svg viewBox="0 0 480 480" fill="none" stroke="#142f54" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <defs>
          <radialGradient id="clock-glass" cx=".42" cy=".43" r=".58">
            <stop stopColor="#fff4d9"/>
            <stop offset=".53" stopColor="#e2e7e9"/>
            <stop offset=".84" stopColor="#91c4e4"/>
            <stop offset=".96" stopColor="#4283bb"/>
            <stop offset="1" stopColor="#1c4777"/>
          </radialGradient>
          <linearGradient id="clock-ribbon">
            <stop stopColor="#497cb8"/>
            <stop offset=".22" stopColor="#a8dce5"/>
            <stop offset=".56" stopColor="#ede6c7"/>
            <stop offset=".85" stopColor="#78bde1"/>
            <stop offset="1" stopColor="#245383"/>
          </linearGradient>
          <pattern id="clock-grid" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M0 18V0H18" stroke="#274c80" opacity=".45" strokeWidth="1.4"/>
          </pattern>
          <pattern id="clock-hatch" width="6" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
            <path d="M1 0L0 9M4 3v5" stroke="#e5f3ee" opacity=".35"/>
          </pattern>
        </defs>
        <g stroke="var(--poster-blue)" strokeWidth="1.4">
          <circle cx="240" cy="240" r="201" strokeDasharray="1 9" opacity=".52"/>
          <path d="M24 241H457M240 27V452" strokeDasharray="6 7" opacity=".5"/>
          <path d="M231 40h18m-9-9v18M232 441h16m-8-8v16M31 241h18m-9-9v18M432 241h16m-8-8v16"/>
        </g>
        <g className="clock-rings">
          {bands.map(({angle}) => <g key={angle} transform={`rotate(${angle} 240 240)`}>
            <path d={back} strokeWidth="43"/>
            <path d={back} strokeWidth="36" stroke="#295d95"/>
            <path d={back} strokeWidth="34" stroke="url(#clock-hatch)"/>
          </g>)}
        </g>
        <circle cx="240" cy="240" r="145" fill="url(#clock-glass)" strokeWidth="4"/>
        <circle cx="240" cy="240" r="142" fill="url(#clock-grid)" strokeWidth="1.6"/>
        <path d="M100 277C71 149 201 51 314 113M385 224Q397 329 298 375" strokeWidth="2"/>
        <g className="clock-dial">
          {Array.from({length:60}, (_,i) => <path key={i} transform={`rotate(${i*6} 240 240)`}
            d={i%5 ? "M240 105v5" : "M240 103v13"} strokeWidth={i%5 ? 1.3 : 3}/>)}
        </g>
        <g className="clock-hand" stroke="#c54d2d" strokeWidth="2">
          <path d="M240 268V124l-4 10 4-3 4 3-4-10"/>
          <circle cx="240" cy="271" r="3"/>
        </g>
        <g className="clock-figure" stroke="#151f37" strokeWidth="4">
          <path d="M240 211L238 251 233 285 237 309M239 252L245 285 242 313M239 215Q214 244 192 236M240 216Q264 244 288 235"/>
          <path fill="#151f37" d="M239 250L234 216 244 216ZM234 280L237 311 232 308ZM244 280L246 311 241 314Z"/>
          <circle cx="239" cy="203" r="7" fill="#151f37"/>
          <path className="clock-scarf" d="M246 212Q225 207 211 196T181 192Q198 180 217 193T246 212" fill="#cf502e" stroke="#af4229" strokeWidth="1.2"/>
        </g>
        <g className="clock-rings">
          {bands.map(({angle,hours}, index) => <g key={angle} transform={`rotate(${angle} 240 240)`}>
            <path d={front} strokeWidth="43"/>
            <path d={front} strokeWidth="36" stroke="url(#clock-ribbon)"/>
            <path d={front} strokeWidth="31" stroke="url(#clock-hatch)" opacity=".32"/>
            <path d="M9 236C14 368 470 376 470 232" strokeWidth="1.5"/>
            <path id={`clock-arc-${index}`} d="M24 239C21 356 454 378 456 242" stroke="none"/>
            <text fill="#182e47" stroke="none" fontFamily="Georgia,serif" fontSize="24" fontWeight="bold" textAnchor="middle">
              {hours.map((hour,i) => <textPath key={hour} href={`#clock-arc-${index}`} startOffset={`${9+i*16.4}%`}>{hour}</textPath>)}
            </text>
          </g>)}
        </g>
        <g className="clock-stars" fill="var(--poster-orange)" stroke="none">
          <path d="M73 50l5 20 16 4-16 5-5 21-5-21-16-5 16-4ZM402 357l4 15 13 5-13 3-4 18-4-18-14-3 14-5Z"/>
          <circle cx="384" cy="51" r="4"/><circle cx="63" cy="341" r="4"/>
        </g>
      </svg>
    </button>
  );
}
