import {
  createContext,
  useContext,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

const Music = createContext({
  playing: false,
  repeat: false,
  setRepeat: (_v: boolean) => {},
  volume: 0.5,
  toggle: async () => {},
  adjust: (_v: number) => {},
});
export const useMusic = () => useContext(Music);
export function MusicProvider({ children }: { children: ReactNode }) {
  const [volume, setVolume] = useState(() => {
    try {
      const stored = Number(localStorage.getItem("hs-volume") ?? 0.5);
      return Number.isFinite(stored) ? Math.min(1, Math.max(0, stored)) : 0.5;
    } catch {
      return 0.5;
    }
  });
  const [repeat, remember] = useState(() => {
    try {
      return localStorage.getItem("hs-repeat") === "true";
    } catch {
      return false;
    }
  });
  const looping = useRef(repeat);
  function setRepeat(value: boolean) {
    looping.current = value;
    remember(value);
    try {
      localStorage.setItem("hs-repeat", String(value));
    } catch {}
  }
  const master = useRef<GainNode | null>(null);
  function adjust(v: number) {
    setVolume(v);
    if (master.current)
      master.current.gain.setTargetAtTime(
        v,
        master.current.context.currentTime,
        0.03,
      );
    try {
      localStorage.setItem("hs-volume", String(v));
    } catch {}
  }
  const context = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  function stop() {
    const ctx = context.current;
    context.current = null;
    master.current = null;
    if (ctx) void ctx.close();
    setPlaying(false);
  }
  useEffect(() => {
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      void context.current?.close();
    };
  }, []);
  async function toggle() {
    if (context.current) {
      stop();
      return;
    }
    const ctx = new AudioContext();
    context.current = ctx;
    await ctx.resume();
    if (context.current !== ctx) return;
    const output = ctx.createGain();
    master.current = output;
    output.gain.value = volume;
    output.connect(ctx.destination);
    setPlaying(true);
    function playPhrase() {
      // A short, original arpeggio. Schedule envelopes on the audio clock.
      [
        146.83, 220, 293.66, 329.63, 440, 329.63, 246.94, 196, 130.81, 196,
        261.63, 329.63, 392, 293.66, 220, 146.83,
      ].forEach((frequency, i) => {
        const start = ctx.currentTime + i * 0.42;
        const tone = ctx.createOscillator(),
          gain = ctx.createGain();
        tone.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.055, start + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.4);
        tone.connect(gain).connect(output);
        if (i === 15)
          tone.onended = () => {
            if (context.current === ctx) {
              if (looping.current) playPhrase();
              else stop();
            }
          };
        tone.start(start);
        tone.stop(start + 2.5);
      });
    }
    playPhrase();
  }
  return (
    <Music.Provider
      value={{ volume, playing, toggle, adjust, repeat, setRepeat }}
    >
      {children}
    </Music.Provider>
  );
}
export function ListeningRoom() {
  const { playing, toggle, volume, adjust, repeat, setRepeat } = useMusic();
  return (
    <>
      <button className="listen" onClick={toggle} aria-pressed={playing}>
        {playing ? "■ Stop" : "▶ Play"} · Streetlights / synth sketch
      </button>
      <button aria-pressed={repeat} onClick={() => setRepeat(!repeat)}>
        Repeat {repeat ? "on" : "off"}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step=".05"
        value={volume}
        aria-label="Listening room volume"
        onChange={(e) => adjust(+e.target.value)}
      />
    </>
  );
}

export function Vinyl() {
  const { playing, volume, toggle, adjust } = useMusic();
  return (
    <div className="vinyl">
      <button
        aria-label={playing ? "Stop Streetlights" : "Play Streetlights"}
        aria-pressed={playing}
        onClick={toggle}
      >
        <i />
        <span>{playing ? "Stop" : "Play"} Streetlights</span>
      </button>
      <input
        aria-label="Music volume"
        type="range"
        min="0"
        max="1"
        step=".05"
        value={volume}
        onChange={(e) => adjust(+e.target.value)}
      />
    </div>
  );
}
