import { useRef, useEffect, useState } from "react";
import {
  ArrowDownRight,
  Network,
  Download,
  Play,
  SkipForward,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { frames } from "@/data/frames";
import { ImpactWord } from "./doodles/FightImpact";
import { ShadowDuel } from "./doodles/ShadowDuel";
import { ShoulderCat, silhouette, useStage } from "./doodles/PortraitDetails";
import { Vinyl, useMusic } from "./doodles/ListeningRoom";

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

const portrait = frames.find(({ slug }) => slug === "mirror")!;
const portraitViewBox = "34 250 834 921";

function Photograph() {
  return (
    <svg
      className="real"
      viewBox={portraitViewBox}
      role="img"
      aria-label={portrait.alt}
    >
      <defs>
        <clipPath id="portrait-edge">
          <path d={silhouette} clipRule="evenodd" />
        </clipPath>
      </defs>
      <image
        href={portrait.full}
        width="960"
        height="1280"
        clipPath="url(#portrait-edge)"
      />
    </svg>
  );
}

export function HeroSection() {
  const [intro, play] = useState(false);
  const [action, act] = useState("");
  const stage = useRef<HTMLElement>(null);
  const { playing } = useMusic();
  useStage(stage);
  useEffect(() => {
    if (!intro) return;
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
  function track(e: React.PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget,
      box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width,
      y = (e.clientY - box.top) / box.height;
    const zone =
      y < 0.39 ? "head" : y > 0.78 ? "code" : x < 0.43 ? "shoulder" : "heart";
    if (el.dataset.zone !== zone) el.dataset.zone = zone;
  }
  return (
    <section
      id="home"
      ref={stage}
      className={"cover " + (intro ? "sketching" : "settled")}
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
          onClick={() => play(!intro)}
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
      <div
        className="cutout"
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={(e) => {
          delete e.currentTarget.dataset.zone;
        }}
      >
        <span className="flyby" aria-hidden="true">
          ➤
        </span>
        <Photograph />
        <svg
          viewBox="0 0 480 530"
          className="sketch-ink"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <svg viewBox={portraitViewBox}>
            <path
              className="portrait-line"
              pathLength="1"
              d={silhouette}
              strokeWidth="5"
            />
          </svg>
          <path className="heart" d="M199 215h25l8-16 9 37 9-28 6 7h24" />
          <path
            className="little-crown"
            pathLength="1"
            transform="translate(-12 20)"
            d="M190 6L163 -38 205 -23 214 -62 243 -32 271 -60 266 -13Q227 -11 190 6ZM192 14Q222 1 270 -5"
          />
          <path
            className="sparks"
            d="M415 92v35m-16-17h32M435 74v15m-7-7h14M52 399v28m-14-14h28"
          />
        </svg>
        <ShoulderCat />
        <span className="thought" aria-hidden="true">
          <Network />
          if (curious) build();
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
      </div>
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
