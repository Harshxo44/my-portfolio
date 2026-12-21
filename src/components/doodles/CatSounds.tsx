import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const Sound = createContext({ enabled: false, toggle() {}, meow() {} });
export const useCatSounds = () => useContext(Sound);

export function CatSounds({ children }: { children: ReactNode }) {
  const audio = useRef<AudioContext | null>(null);
  const [enabled, setEnabled] = useState(false);

  function meow() {
    const ctx = audio.current;
    if (!ctx || document.hidden || ctx.state !== "running") return;
    const voice = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    voice.type = "triangle";
    voice.frequency.setValueCurveAtTime([450, 625, 680, 660, 570, 450, 350], now, .51);
    gain.gain.setValueCurveAtTime([0, .024, .052, .045, .025, .011, 0], now, .51);
    voice.connect(gain).connect(ctx.destination);
    voice.start(now);
    voice.stop(now + .52);
  }

  function toggle() {
    if (audio.current) {
      void audio.current.close();
      audio.current = null;
      setEnabled(false);
    } else if (window.AudioContext) {
      audio.current = new AudioContext();
      void audio.current.resume();
      setEnabled(true);
    }
  }

  useEffect(() => {
    const ctx = audio.current;
    if (!enabled || !ctx) return;
    const visibility = () => {
      if (document.hidden) void ctx.suspend();
      else void ctx.resume();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {

      document.removeEventListener("visibilitychange", visibility);
      if (ctx.state !== "closed") void ctx.close();
    };
  }, [enabled]);

  return <Sound.Provider value={{enabled, toggle, meow}}>{children}</Sound.Provider>;
}
