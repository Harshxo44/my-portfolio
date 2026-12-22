import { useEffect } from "react";
import { SkipForward } from "lucide-react";
import { frames } from "@/data/frames";
import { Runner } from "./HeroSection";
export function PhotoReel({ finish }: { finish: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(finish, 2750);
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
            {frames.map((_, i) => (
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
        Close reel <SkipForward size={16} />
      </button>
    </div>
  );
}
