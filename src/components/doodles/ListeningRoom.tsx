import { useEffect, useRef, useState } from "react";

export function ListeningRoom() {
  const context = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  function stop() {
    const ctx = context.current;
    context.current = null;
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
    setPlaying(true);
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
      tone.connect(gain).connect(ctx.destination);
      if (i === 15)
        tone.onended = () => {
          if (context.current === ctx) stop();
        };
      tone.start(start);
      tone.stop(start + 2.5);
    });
  }
  return (
    <button className="listen" onClick={toggle} aria-pressed={playing}>
      {playing ? "■ Stop" : "▶ Play"} · Streetlights / synth sketch
    </button>
  );
}
