const suits = ["♠","♥","♣","♦"];

export function Card({ index }: { index: number }) {
  return <g stroke="#381e1a" strokeWidth="1.5">
    <rect x="-7" y="-10" width="14" height="20" rx="1" fill="#ed902c"/>
    <path d="M-5 6V-8H4" stroke="#ffe398" fill="none"/>
    <text x="0" y="4" textAnchor="middle" fontFamily="Georgia,serif" fontSize="13"
      stroke="none" fill={index%2 ? "#982318" : "#221718"}>{suits[index%4]}</text>
  </g>;
}

export function Cards({ front }: { front: boolean }) {
  return <g className="card-ring" data-layer={front ? "front" : "back"}>
    {Array.from({length:14}, (_,i) => <g key={i}><Card index={i}/></g>)}
  </g>;
}

export function Dealer() {
  return <g className="dealer" stroke="#251d25" strokeWidth="1.8">
    <path fill="#979595" d="M-6 3L-14-21Q-24-38-10-39L10-36 15-27 4 4Z"/>
    <path fill="#e3ded0" d="M-12-45Q-11-59 3-58Q18-55 13-42Q8-30-4-33Q-14-36-12-45Z"/>
    <path fill="#1c2832" d="M-10-44Q-4-55 1-43Q8-53 12-44L8-46Q3-41 2-40L-3-45Z"/>
    <path fill="#368396" d="M-8-41Q2-36 10-43Q4-29-8-41Z"/>
    <path d="M-10-27L7-13M-8-21L4-12" opacity=".6"/>
  </g>;
}

export function BoneSpirit() {
  return <g className="bone-spirit" stroke="#4a271f" fill="#f4d49a" strokeWidth="2.2">
    <path d="M-9-66Q-32-36-28-10Q-28 5-7 12L-18 17Q-51 11-35-31L-18-71Z"/>
    {[-40,-30,-20,-10].map((y,i) =>
      <path key={y} d={`M${-34-i} ${y}l-6-3 2 6 8 4 4-5Z`} fill="#b4653e"/>)}
    <path d="M-33 3Q-29 21 11 8Q-25 33-42 11L-52 10Q-38 4-33 3Z"/>
    <g className="bone-reach">
      <path d="M-29-84Q-34-96-40-83L-62-47Q-62-38-55-42L-34-76ZM-61-40L-52-8 -45-6 -52-43Z"/>
      <path d="M-51-11L-59 0 -58 16 -54 2 -51 19 -49 21 -48 2 -42 17 -41 11 -43-1 -35 6 -39-6Z"/>
    </g>
    <path d="M-30-87L-3-72 21-86 16-76 1-66 -5-43 -12-48 -8-66Z"/>
    {[0,1,2,3].map(i =>
      <path key={i} transform={`translate(${-i*2} ${i*9}) scale(${1-i*.06})`}
        d="M-32-80Q-21-61-5-72Q12-62 16-77Q15-54-4-66Q-29-52-32-80Z"/>)}
    <path d="M19-82L26-83 43-56 39-49 33-52Z M40-49L46-52 48-20 42-17Z"/>
    <path d="M42-22L52-18 60-3 59 6 53-8 56 10 52 16 50-2 46 13 44 16 44-4 35 3 40-9Z"/>
    <g className="bone-skull">
      <path d="M-14-94Q-26-115-7-126Q14-139 29-119L32-108 26-100 32-94 25-82 19-87 13-81 5-87 -1-82 -4-94Z"/>
      <path fill="#a75b3b" stroke="none" d="M-15-106Q-10-127 13-126L-5-117 -3-107 -10-111 -10-101Z"/>
      <path fill="#231826" d="M0-108L16-101 10-96 1-99ZM25-101L29-109 29-101ZM18-93L20-99 23-92Z"/>
      <path d="M3-91L23-87M7-91l-1 5m6-4-1 5m6-4-1 4" fill="none"/>
      <path className="bone-flare" fill="#ec3264" stroke="#9a1148" d="M8-102Q17-110 33-109Q49-109 55-133Q59-113 43-108L62-114Q45-100 26-104Z"/>
    </g>
  </g>;
}

// Split the orbit at the figure so cards pass behind his shoulders and in front of his hands.
export function rigRivals(stage: Element) {
  const rings = Array.from(stage.querySelectorAll(".card-ring"), ring => Array.from(ring.children));
  const spirit = stage.querySelector(".bone-spirit")!;
  const reach = stage.querySelector(".bone-reach")!;
  return (t: number, x: number, y: number, angle: number, cards: boolean) => {
    if (cards) {
      rings.forEach((ring, layer) => ring.forEach((node,i) => {
        const phase = t*3.4 + i*2*Math.PI/ring.length;
        const depth = Math.sin(phase);
        const visible = (depth > 0) === (layer === 1);
        node.setAttribute("visibility", visible ? "visible" : "hidden");
        if (!visible) return;
        const cx = x+Math.cos(phase)*67;
        const cy = y-40+depth*32-Math.cos(phase)*11;
        node.setAttribute("transform", `translate(${cx} ${cy}) rotate(${Math.cos(phase)*19}) scale(${.82+.2*depth})`);
      }));
    } else {
      spirit.setAttribute("transform", `translate(${x-4} ${Math.max(78,y-9)+3*Math.sin(t*5)}) rotate(${angle*.06}) scale(.8)`);
      reach.setAttribute("transform", `rotate(${angle*.34} -34 -80)`);
    }
  };
}
