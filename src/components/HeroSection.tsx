import { useRef, useEffect, useState } from "react";
import {
  ArrowDownRight,
  Camera,
  Cloud,
  Network,
  Zap,
  Download,
  Play,
  SkipForward,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { frames } from "@/data/frames";
import { ImpactWord } from "./doodles/FightImpact";

import { ShadowDuel } from "./doodles/ShadowDuel";

import {
  LivingShadow,
  ShoulderCat,
  silhouette,
  useStage,
} from "./doodles/LivingShadow";
import { Vinyl, useMusic } from "./doodles/ListeningRoom";
const reduced = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.classList.contains("reduce-motion");
function shouldPlay() {
  try {
    return (
      !reduced() && !location.hash && !sessionStorage.getItem("hs-living-1")
    );
  } catch {
    return false;
  }
}

export function Runner() {
  return (
    <svg className="ink-runner" viewBox="0 0 60 65" aria-hidden="true">
      <circle cx="40" cy="11" r="9" fill="currentColor" />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      >
        <path d="M36 21L23 40 38 44 42 61M23 40L13 53 3 45M15 33L24 22 36 21 44 32 55 24" />
        <path stroke="#ce432d" d="M37 20Q25 14 18 16T2 12" />
      </g>
    </svg>
  );
}

const modes = [
  {
    label: "Engineer",
    slug: "portrait",
    icon: Network,
    note: "if (curious) build();",
    outline: silhouette,
  },
  {
    label: "Artist",
    slug: "bike",
    icon: Camera,
    note: "one more frame",
    outline:
      "M94 530L102 467 91 425 99 387Q64 332 49 284Q46 241 80 230L119 201 121 186Q90 171 91 134Q77 119 99 78Q120 36 159 32Q226 10 248 42Q273 66 266 94L276 120 264 125 269 143Q277 161 253 165L228 169 220 188Q290 193 312 221Q386 294 395 356Q391 396 321 389L330 495 347 530Z",
  },
  {
    label: "Human",
    slug: "road",
    icon: Cloud,
    note: "still figuring it out",
    outline:
      "M0 530Q17 437 102 409L123 368 149 354Q110 347 111 274L96 195Q97 149 132 124Q172 68 245 66Q308 55 358 71Q406 79 388 141Q414 174 363 219L391 253 372 258 363 274 370 280 364 291Q381 334 335 335L291 342Q404 382 441 530Z",
  },
  {
    label: "Chaos",
    slug: "hat",
    icon: Zap,
    note: "what could go wrong?",
    outline:
      "M166 530L167 497Q98 500 138 340Q143 294 194 261L202 229 178 198 117 174 159 130 186 121 232 3 266 102Q327 91 347 126Q362 172 277 192L280 220 353 253Q388 307 350 489L355 530Z",
  },
];
function Photograph({ index }: { index: number }) {
  const { slug, outline } = modes[index];
  const photo = frames.find((f) => f.slug === slug)!;
  if (index === 0)
    return (
      <img
        className="real"
        width={960}
        height={1059}
        src={photo.full}
        srcSet={photo.thumb + " 480w, " + photo.full + " 960w"}
        sizes="(max-width:760px) 75vw, 40vw"
        alt={photo.alt}
      />
    );
  // Clip only the background. Uniform scales retain the original proportions.
  const [x, y, w, h] = [
    [0, 0, 0, 0],
    [-277, -370, 900, 1202],
    [-7, -46, 584, 578],
    [-53, -112, 555, 677],
  ][index];
  return (
    <svg
      className="real"
      viewBox="0 0 480 530"
      role="img"
      aria-label={photo.alt}
    >
      <defs>
        <clipPath id="solo-frame">
          <path d={outline} />
        </clipPath>
      </defs>
      <image
        href={photo.full}
        x={x}
        y={y}
        width={w}
        height={h}
        clipPath="url(#solo-frame)"
      />
    </svg>
  );
}

export function HeroSection() {
  const [intro, play] = useState(shouldPlay);
  const [index, select] = useState(0);
  const [action, act] = useState("");
  const stage = useRef<HTMLElement>(null);
  const { playing } = useMusic();
  const mode = modes[index];
  useStage(stage);
  useEffect(() => {
    if (!intro) return;
    try {
      sessionStorage.setItem("hs-living-1", "1");
    } catch {}
    const skip = () => play(false);
    const timer = setTimeout(skip, 2900);
    window.addEventListener("keydown", skip);
    window.addEventListener("scroll", skip, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("scroll", skip);
    };
  }, [intro]);
  useEffect(() => {
    if (!action) return;
    const timer = setTimeout(() => act(""), 1450);
    return () => clearTimeout(timer);
  }, [action]);
  function change(i: number) {
    play(false);
    select(i);
    act(["wave", "peace", "peek", "dodge"][i]);
  }
  function track(e: React.PointerEvent<HTMLButtonElement>) {
    const el = e.currentTarget,
      box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width,
      y = (e.clientY - box.top) / box.height;
    const zone =
      y < 0.39 ? "head" : y > 0.78 ? "code" : x < 0.43 ? "shoulder" : "heart";
    if (el.dataset.zone !== zone) el.dataset.zone = zone;
    if (reduced()) return;
    el.style.setProperty("--eye-x", (x - 0.5) * 8 + "px");
    el.style.setProperty("--eye-y", (y - 0.5) * 10 + "px");
  }
  return (
    <section
      id="home"
      ref={stage}
      className={"cover " + (intro ? "sketching" : "settled")}
      data-mode={mode.slug}
      data-action={action}
      data-music={playing}
    >
      <div className="cover-meta">
        <span>
          <i /> Open to AI/ML &amp; software
          <span className="wide-label"> roles</span>
        </span>
        <Vinyl />
        <button
          className="intro-control"
          aria-label={intro ? "Skip intro" : "Replay intro"}
          onClick={() => {
            if (!intro) select(0);
            play(!intro);
          }}
        >
          {intro ? (
            <>
              <SkipForward size={14} /> Skip
              <span className="wide-label"> intro</span>
            </>
          ) : (
            <>
              <Play size={13} /> Replay
              <span className="wide-label"> intro</span>
            </>
          )}
        </button>
      </div>
      <h1 aria-label="Harsh Sharma">
        <ImpactWord target="ideas">HARSH</ImpactWord>{" "}
        <ImpactWord target="systems">SHARMA</ImpactWord>
        <Runner />
      </h1>
      <button
        className="cutout"
        aria-label={"Switch portrait to " + modes[(index + 1) % 4].label}
        onClick={() => change((index + 1) % 4)}
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={(e) => {
          delete e.currentTarget.dataset.zone;
          e.currentTarget.style.removeProperty("--eye-x");
          e.currentTarget.style.removeProperty("--eye-y");
        }}
      >
        <LivingShadow />
        <span className="flyby" aria-hidden="true">
          ➤
        </span>
        <Photograph key={index} index={index} />
        <svg
          viewBox="0 0 480 530"
          className="sketch-ink"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path
            key={index}
            className="portrait-line"
            pathLength="1"
            d={mode.outline}
          />
          <path className="heart" d="M218 340h25l8-16 9 37 9-28 6 7h24" />
          <path
            className="little-crown"
            pathLength="1"
            d="M190 6L163 -38 205 -23 214 -62 243 -32 271 -60 266 -13Q227 -11 190 6ZM192 14Q222 1 270 -5"
          />
          <path
            className="sparks"
            d="M415 92v35m-16-17h32M435 74v15m-7-7h14M52 399v28m-14-14h28"
          />
        </svg>
        <ShoulderCat />
        <span className="thought" aria-hidden="true">
          <mode.icon />
          {mode.note}
        </span>
        <span className="code-note" aria-hidden="true">
          &lt;/&gt;_
        </span>
        <span className="notes" aria-hidden="true">
          ♫ ♪
        </span>
        {intro && (
          <span className="artist-run">
            <Runner />✎
          </span>
        )}
      </button>
      <div className="byline">
        <span>Hey, I’m Harsh.</span>
        <h2>
          AI Engineer <em>·</em> Software Developer
        </h2>
        <p>
          I build things, question everything, and occasionally disappear into
          my own thoughts.
        </p>
        <a href="#projects">
          View work <ArrowDownRight size={18} />
        </a>
        <a download href={PROFILE.resumePdf}>
          Resume <Download size={16} />
        </a>
      </div>
      <div className="scribbles">
        <a href="#life">
          A little bit of logic.
          <br />A little bit of chaos.
          <br />
          <b>Entirely me.</b>
        </a>
        <ShadowDuel />
        <button
          className="restart-duel"
          aria-label="Replay duel"
          onClick={() => {
            act("dodge");
            window.dispatchEvent(new Event("replay-duel"));
          }}
        >
          ↻ Replay<span className="wide-label"> duel</span>
        </button>
      </div>
      <div className="cover-foot">
        <a href="#about">Meet me ↓</a>
        <div role="group" aria-label="Personality">
          {modes.map((m, i) => (
            <button
              key={m.slug}
              aria-pressed={i === index}
              onClick={() => change(i)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <a href={"mailto:" + PROFILE.email}>Let’s talk ↗</a>
      </div>
      {intro && (
        <svg
          className="little-car"
          aria-hidden="true"
          viewBox="0 0 100 50"
          stroke="currentColor"
          strokeWidth="3"
          fill="#191919"
        >
          <path d="M4 39V19H20L34 5H62L79 20 95 25V39ZM22 20H79M49 6V20" />
          <circle cx="20" cy="39" r="8" />
          <circle cx="76" cy="39" r="8" />
        </svg>
      )}
    </section>
  );
}
