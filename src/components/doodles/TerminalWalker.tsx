import "../../styles/terminal-walker.css";

export function TerminalWalker() {
  return (
    <div className="walker-track" aria-hidden="true">
      <div className="walker-stride">
        <svg viewBox="0 0 84 150" fill="#24232a" stroke="#24232a" strokeWidth="3.6"
          strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="41" cy="149" rx="19" ry="1.5" opacity=".55" stroke="none"/>
          <path className="walker-foot" d="M34 125L32 147L42 147L43 125Z"/>
          <path className="walker-foot walker-foot-front" d="M42 125L43 147L54 147L50 125Z"/>
          <g className="walker-bob">
            <path d="M34 91L48 90Q47 110 54 136L43 134L32 138Z"/>
            <path d="M37 95L42 99L47 95V104L42 101L37 104Z" fill="#f9eed7" strokeWidth="1"/>
            <g className="walker-head">
              <path d="M67 50C63 36 41 30 25 39C6 50 8 75 21 85Q35 98 55 89Q76 79 67 50Z" fill="#fff4dc" strokeWidth="4.6"/>
              <path className="walker-eye" d="M31 63q-1-4 3-3t1 6q-4 1-4-3Z"/>
              <path d="M35 75C43 77 45 68 50 73C57 66 58 76 65 74Q61 81 51 77Q42 82 35 75Z" strokeWidth="1.7"/>
              <path d="M73 63Q80 76 70 87" fill="none" strokeWidth="1.6" strokeDasharray="1 3"/>
              <path d="M59 57C59 45 76 47 75 59C74 71 58 70 59 57Z" fill="#f7e9ce"/>
              <path d="M63 58l5-5" stroke="white" strokeWidth="2.5"/>
              <g className="walker-hat">
                <path d="M15 30C15 18 23 6 36 5Q55 3 58 27Z"/>
                <path d="M16 24L57 21L58 27L16 30Z" fill="#41414a" stroke="none"/>
                <path d="M7 31Q39 28 66 27" fill="none" strokeWidth="6"/>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
