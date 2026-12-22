import { useCallback, useEffect, useState } from "react";
import { ArrowDownRight, Download, Play, SkipForward } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { frames } from "@/data/frames";
import { ImpactWord } from "./doodles/FightImpact";
import { CrimsonFighter } from "./doodles/CrimsonFighter";
import { ShadowDuel } from "./doodles/ShadowDuel";

const portrait = frames.find((f) => f.slug === "portrait")!;
const reduced = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.classList.contains("reduce-motion");
function shouldPlay() {
  try {
    return !reduced() && !location.hash && !sessionStorage.getItem("hs-reel");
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

function Opening({ finish }: { finish: () => void }) {
  useEffect(() => {
    try {
      sessionStorage.setItem("hs-reel", "1");
    } catch {}
    const timer = window.setTimeout(finish, reduced() ? 1300 : 2750);
    const skip = (e: KeyboardEvent) => {
      if (["Escape", "Tab", "Enter", " "].includes(e.key)) finish();
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("scroll", finish, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("scroll", finish);
    };
  }, [finish]);
  return (
    <div className="opening" onClick={finish}>
      <div className="reel" aria-hidden="true">
        {[0, 1, 2].map((row) => (
          <div className="film" key={row}>
            {[...frames, ...frames].map((_, i) => (
              <img
                key={i}
                alt=""
                src={frames[(i + row * 4) % frames.length].thumb}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="titlecard">
        <strong>HARSH SHARMA</strong>
        <div>
          <Runner />
        </div>
        <span>An organised collection of my beautiful chaos.</span>
      </div>
      <button onClick={finish}>
        Skip intro <SkipForward size={16} />
      </button>
    </div>
  );
}

export function HeroSection() {
  const [play, setPlay] = useState(shouldPlay);
  const finish = useCallback(() => setPlay(false), []);
  return (
    <>
      {play && <Opening finish={finish} />}
      <section id="home" className={play ? "cover" : "cover developed"}>
        <div className="cover-meta">
          <span>
            <i /> Open to AI/ML &amp; software roles
          </span>
          <button onClick={() => setPlay(true)}>
            <Play size={13} fill="currentColor" /> Replay intro
          </button>
        </div>
        <h1 aria-label="Harsh Sharma">
          <ImpactWord target="ideas">HARSH</ImpactWord>{" "}
          <ImpactWord target="systems">SHARMA</ImpactWord>
        </h1>
        <div
          className="cutout"
          onPointerMove={(e) => {
            if (!reduced())
              e.currentTarget.style.setProperty(
                "--shift",
                (e.clientX / innerWidth - 0.5) * 16 + "px",
              );
          }}
        >
          <img
            width={960} height={1059} style={{height:"auto"}} src={portrait.full}
            srcSet={portrait.thumb + " 480w, " + portrait.full + " 960w"}
            sizes="(max-width:760px) 75vw, 40vw"
            alt={portrait.alt}
          />
          <svg
            className="crown"
            viewBox="0 0 110 66"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 52L7 14 38 35 54 5 67 32 99 12 89 52Q48 44 18 52ZM21 61Q53 55 84 61" />
          </svg>
          <Runner />
        </div>
        <div className="byline">
          <span>Hey, I’m Harsh.</span>
          <h2>
            AI engineer &amp; <br />
            software developer.
          </h2>
          <p>
            Final-year CSE student at Parul University, class of 2027. I build
            speech tools, AI apps and software for real-world problems.
          </p>
          <a href="#projects">
            View work <ArrowDownRight size={19} />
          </a>
          <a download href={PROFILE.resumePdf}>
            Resume <Download size={16} />
          </a>
        </div>
        <div className="scribbles">
          <a href="#life">
            Life outside
            <br />
            the terminal ↗
          </a>
          <svg
            viewBox="0 0 180 60"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          >
            <path d="M176 2C170 48 78 76 103 26S141 69 8 36M27 22L6 36 20 55" />
          </svg>
          <ShadowDuel />
          <button
            className="restart-duel"
            onClick={() => window.dispatchEvent(new Event("replay-duel"))}
          >
            ↻ Replay duel
          </button>
        </div>
        <div className="cover-foot">
          <a href="#about">01 / Meet me ↓</a>
          <span>Vadodara, IN</span>
          <a href={"mailto:" + PROFILE.email}>Let’s talk ↗</a>
        </div>
      </section>
    </>
  );
}

export function FireScene() {
  return (
    <div className="fire-scene">
      <CrimsonFighter />
    </div>
  );
}
