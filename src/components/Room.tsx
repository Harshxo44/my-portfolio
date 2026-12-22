import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import {
  Camera,
  KeyRound,
  BookOpen,
  LampDesk,
  Headphones,
  Cat,
  NotebookPen,
  Laptop,
  Crown,
  Moon,
  Monitor,
} from "lucide-react";
import { HeroInterfaceVisual } from "./HeroInterfaceVisual";
import { HeroDoodles } from "./doodles/HeroDoodles";
import { frames } from "@/data/frames";
import { CrimsonFighter } from "./doodles/CrimsonFighter";

const objects = [
  ["Window", Moon, 15, 21, "life"],
  ["Books", BookOpen, 80, 23, "resume"],
  ["Camera", Camera, 91, 23, "life"],
  ["Headphones", Headphones, 35, 43, "music"],
  ["Monitor", Monitor, 68, 46, "console"],
  ["Laptop", Laptop, 28, 65, "projects"],
  ["Lamp", LampDesk, 9, 64, "lamp"],
  ["Notebook", NotebookPen, 16, 82, "tutorials"],
  ["Car keys", KeyRound, 58, 82, "drivemind"],
  ["Chess", Crown, 74, 76, "chess"],
  ["Cat", Cat, 91, 72, "cat"],
] as const;

export function Room() {
  const [lit, light] = useState(true);
  const [note, setNote] = useState("Pick something on my desk.");
  const [time, tick] = useState(new Date());
  const room = useRef<HTMLElement>(null);
  const visible = useInView(room);
  useEffect(() => {
    if (!visible) return;
    tick(new Date());
    const timer = setInterval(() => tick(new Date()), 15000);
    return () => clearInterval(timer);
  }, [visible]);
  function visit(id: string) {
    if (id === "lamp") {
      light(!lit);
      setNote(lit ? "Just the glow of the screen." : "Back to the notebook.");
      return;
    }
    if (id === "chess") {
      setNote(
        "Before I move a piece, I try to find the strongest reply. It’s a good way to test code, too.",
      );
      return;
    }
    if (id === "cat") {
      window.dispatchEvent(new Event("wake-cat"));
      setNote("The cat has taken over the keyboard. Again.");
      return;
    }
    if (id === "music")
      document.querySelector<HTMLButtonElement>(".object-headphones")?.click();
    const el = document.getElementById(id);
    el?.scrollIntoView({ block: "center" });
    (el?.querySelector<HTMLElement>("input,button,a") ?? el)?.focus({
      preventScroll: true,
    });
  }
  return (
    <section
      id="room"
      ref={room}
      className={"editorial-section studio " + (visible ? "" : "offscreen")}
    >
      <span className="editorial-index">
        02 / VADODARA ·{" "}
        {time.toLocaleTimeString("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        })}{" "}
        IST
      </span>
      <h2>Inside my head</h2>
      <div className="desk-grid">
        <div>
          <div className={"desk " + (lit ? "lit" : "")}>
            <svg
              viewBox="0 0 600 400"
              aria-hidden="true"
              stroke="#211d24"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              <path fill="#162033" d="M24 30H194V208H24Z" />
              <circle fill="#f8d899" cx="147" cy="69" r="23" />
              <path
                d="M26 204V139H56V156H88V113H135V166H157V127H193V204Z"
                fill="#374560"
              />
              <path
                stroke="#e7bd6d"
                strokeDasharray="6 9"
                d="M34 168H185M36 182H181"
              />
              <path
                className="drizzle"
                stroke="#99bcd5"
                strokeWidth="1"
                strokeDasharray="9 14"
                d="M60 36L31 194M94 36L65 194M135 36L106 194M180 36L151 194"
              />
              <path d="M108 31V209M25 120H193M410 126H590M421 132V147M580 132V147" />
              <path
                fill="#b94f3e"
                d="M417 124V57H433V124ZM435 124L447 54 463 58 451 124Z"
              />
              <image
                href={frames[3].thumb}
                x="221"
                y="26"
                width="66"
                height="82"
                transform="rotate(-8 244 65)"
              />
              <image
                href={frames[0].thumb}
                x="297"
                y="33"
                width="55"
                height="74"
                transform="rotate(6 325 64)"
              />
              <path
                d="M242 25l15 3m56 3 17 4"
                stroke="#ffe8a8"
                strokeWidth="12"
              />
              <path fill="#aa6547" d="M0 278H600V400H0" />
              <path
                fill="#242735"
                d="M319 148H473V264H319ZM389 264V280H355H423"
              />
              <text
                x="337"
                y="219"
                fontFamily="monospace"
                fontSize="10"
                fill="#ffde96"
                stroke="none"
              >
                useState(true)
              </text>
              <path
                stroke="#89c8bf"
                strokeWidth="3"
                d="M335 166h78m-67 12h30m-38 54h78m-59 10h58"
              />
              <path
                fill="#eec975"
                d="M53 278L29 195 70 163 112 186 74 216 65 169 29 195ZM25 282H88"
              />
              <g className="breathing">
                <path
                  fill="#b55740"
                  d="M178 343Q181 226 223 217L273 219Q307 223 316 271L355 288 347 313 294 304 283 343Z"
                />
                <path
                  fill="#cd8d6d"
                  d="M224 185V224Q253 250 266 221V205Q287 208 287 185L296 181 283 143 211 145Z"
                />
                <path
                  fill="#201e27"
                  d="M226 205Q189 200 199 181Q177 173 195 151Q182 129 210 126Q218 102 243 115Q273 97 281 119Q309 122 289 149L270 164 263 153Q254 185 230 179Z"
                />
                <path
                  d="M276 170l7-2M277 193l9-2M214 233L281 307"
                  fill="none"
                />
              </g>
              <path
                fill="#9696ab"
                d="M100 218H219L239 293H118ZM118 293H273V301H119Z"
              />
              <path
                fill="#273141"
                d="M185 400L177 318Q175 298 193 298H285Q299 298 301 316L305 400Z"
              />
              <path stroke="#f9d07b" d="M204 319H276M208 330H281" />
              <path fill="#f2e0b1" d="M390 327L418 286H487L500 327Z" />
              <path d="M405 308H493M426 287L409 326M448 286L446 326M469 286L480 326" />
              <path
                fill="#dbac75"
                d="M517 284Q510 254 535 256L548 235 560 252Q586 249 582 286Q551 310 517 284Z"
              />
            </svg>
            <div className="desk-items">
              {objects.map(([label, Icon, x, y, id]) => (
                <button
                  key={label}
                  style={{ left: x + "%", top: y + "%" }}
                  onClick={() => visit(id)}
                  aria-label={label}
                  aria-pressed={id === "lamp" ? lit : undefined}
                >
                  <Icon />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
          <p role="status">{note}</p>
        </div>
        <div className="sketch-console" id="console">
          <HeroInterfaceVisual />
        </div>
      </div>
      <div id="music">
        <HeroDoodles />
      </div>
      <div className="fire-scene"><CrimsonFighter /></div>
    </section>
  );
}
