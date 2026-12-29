import { answers, runCommand } from "@/lib/terminal";
import { TechOrbit } from "./doodles/Sketch";
import { useEffect, useState, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const boot = [
  "> initializing personal.system",
  "> loading creative modules",
  "> connecting ideas...",
  "> system online ✓",
];
export function HeroInterfaceVisual() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [commands, setCommands] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const [stage, setStage] = useState("CURIOSITY");
  const stages: Record<string, string> = {
    CURIOSITY: "Ask questions. Notice a problem worth solving.",
    EXPERIMENTATION: "Try an idea and learn from the result.",
    BUILDING: "Connect the pieces into a useful system.",
    SHIPPING: "Share the work, gather feedback, improve.",
  };
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) =>
      root.current?.classList.toggle("is-paused", !e.isIntersecting),
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  useEffect(() => {
    if (reduced) {
      setStep(4);
      return;
    }
    const timer = setInterval(
      () =>
        setStep((s) => {
          if (s >= 3) clearInterval(timer);
          return Math.min(4, s + 1);
        }),
      500,
    );
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <aside
      ref={root}
      className="workstation"
      aria-label="Interactive developer workstation"
    >
      <div className="workstation-bar">
        <span>PERSONAL.SYSTEM / 01</span>
        <span className="online-dot">
          ● {step === 4 ? "ONLINE" : "INITIALIZING"}
        </span>
      </div>
      <div
        className="orbital-stage"
        onPointerMove={(e) => {
          if (reduced || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--orbit-x",
            `${(e.clientX - r.left - r.width / 2) * 0.025}px`,
          );
          e.currentTarget.style.setProperty(
            "--orbit-y",
            `${(e.clientY - r.top - r.height / 2) * 0.025}px`,
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.setProperty("--orbit-x", "0px");
          e.currentTarget.style.setProperty("--orbit-y", "0px");
        }}
      >
        <TechOrbit onActivate={setStage} />
        <span className="orbit-caption">IDEAS ↔ SYSTEMS / SIGNAL ACTIVE</span>
      </div>
      <p className="stage-description" role="status">
        {stage} / {stages[stage]}
      </p>
      <div className="boot-lines" aria-label="System initialization">
        {boot.map((line, i) => (
          <p key={line} style={{ visibility: i < step ? "visible" : "hidden" }}>
            {line}
          </p>
        ))}
      </div>
      <div
        className="workstation-history"
        role="log"
        aria-label="Terminal responses"
      >
        {history.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
      <form
        className="workstation-input"
        onSubmit={(e) => {
          e.preventDefault();
          const cmd = input.trim().toLowerCase();
          if (!cmd) return;
          setCommands((c) => [...c, input]);
          setCursor(-1);
          const reply = runCommand(cmd);
          setHistory((h) =>
            cmd === "clear" ? [] : [...h.slice(-12), `> ${input}`, reply],
          );
          setInput("");
        }}
      >
        <label htmlFor="hero-command">harsh ~ $</label>
        <input maxLength={256}
          id="hero-command"
          disabled={step < 4}
          placeholder={step < 4 ? "Booting…" : "Type help to explore"}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              const n =
                e.key === "ArrowUp"
                  ? cursor < 0
                    ? commands.length - 1
                    : Math.max(0, cursor - 1)
                  : cursor < 0
                    ? -1
                    : cursor + 1 >= commands.length
                      ? -1
                      : cursor + 1;
              setCursor(n);
              setInput(n < 0 ? "" : commands[n] || "");
            }
            if (e.key === "Tab" && input) {
              const matches = [...Object.keys(answers), "clear"].filter((c) =>
                c.startsWith(input.toLowerCase()),
              );
              if (matches.length === 1) {
                e.preventDefault();
                setInput(matches[0]);
              }
            }
          }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          disabled={step < 4}
          type="submit"
          aria-label="Run hero terminal command"
        >
          ↵
        </button>
      </form>
      <a className="workstation-discover" href="#projects">
        EXPLORE THE WORK ↓
      </a>
    </aside>
  );
}
