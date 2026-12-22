import { useEffect, type RefObject } from "react";

// All joints and the portrait share the same 480 × 530 artboard.
export const silhouette =
  "M0 530V333Q8 280 67 255L105 234 140 217Q105 217 120 163L111 144 147 128Q123 82 180 68Q208 3 282 14Q310 2 346 35Q390 32 390 98L375 94 366 133 354 146 365 181Q368 186 350 187L346 199 349 205 342 209Q344 240 320 244L307 251 347 265Q420 291 403 427Q456 430 478 530";

export function useStage(stage: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = stage.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      active = false,
      frame = 0,
      timer = 0,
      last = Date.now(),
      step = 0;
    function idle() {
      const seconds = (Date.now() - last) / 1000;
      el.dataset.pose =
        seconds > 45
          ? "sleep"
          : seconds > 32
            ? "yawn"
            : seconds > 22
              ? "watch"
              : ["look", "peace", "peek", "wave"][step++ % 4];
      if (seconds > 45) return;
      timer = window.setTimeout(() => {
        el.dataset.pose = "rest";
        timer = window.setTimeout(idle, 3800 + Math.random() * 3400);
      }, 1800);
    }
    function awaken() {
      if (!active) return;
      last = Date.now();
      if (["watch", "yawn", "sleep"].includes(el.dataset.pose || "")) {
        el.dataset.pose = "rest";
        clearTimeout(timer);
        timer = window.setTimeout(idle, 6000);
      }
    }
    function update() {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -rect.top / rect.height));
      el.style.setProperty("--lag", Math.sin(p * Math.PI) * 13 + "%");
      el.toggleAttribute("data-reaching", p > 0.08 && p < 0.68);
    }
    function scroll() {
      if (active && !frame) frame = requestAnimationFrame(update);
    }
    function sync() {
      active =
        visible &&
        !document.hidden &&
        !motion.matches &&
        !document.documentElement.classList.contains("reduce-motion");
      el.toggleAttribute("data-paused", !active);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      el.dataset.pose = "rest";
      if (active) {
        last = Date.now();
        scroll();
        timer = window.setTimeout(idle, 6500);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    const prefs = new MutationObserver(sync);
    prefs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", scroll, { passive: true });
    el.addEventListener("pointermove", awaken);
    el.addEventListener("keydown", awaken);
    return () => {
      observer.disconnect();
      prefs.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", scroll);
      el.removeEventListener("pointermove", awaken);
      el.removeEventListener("keydown", awaken);
    };
  }, [stage]);
}

export function LivingShadow() {
  return (
    <svg
      className="alter"
      viewBox="0 0 480 530"
      aria-hidden="true"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="#101013"
      stroke="#eadfc8"
      strokeWidth="2.4"
    >
      <g className="rig">
        <path d="M38 532Q10 363 54 266Q80 212 153 210L236 247 332 532" />
        <path d="M87 234L78 153 140 148 180 229" />
        <g className="far-arm">
          <path d="M165 226Q232 197 266 248L253 276 177 264" />
          <g className="reach">
            <path d="M245 247L277 159Q293 143 304 160L279 275Q254 291 244 270" />
            <path d="M277 167Q253 137 267 133L275 139 274 111Q284 103 287 131L296 108Q313 101 301 135Q328 119 306 161Z" />
          </g>
        </g>
        <g className="shade-head">
          <path d="M23 123Q17 55 89 46Q157 37 162 111Q180 173 125 197Q59 214 28 159Z" />
          <path
            className="locks"
            d="M23 148Q-9 135 6 111Q-13 84 12 72Q-1 40 33 40Q44 8 74 24Q98 -6 118 23Q158 8 157 44Q196 46 175 80Q186 105 156 113L146 88Q129 104 107 89Q86 117 65 94L46 134 34 115Z"
          />
          <path
            d="M15 77Q17 48 45 57M75 32Q82 20 96 33M146 49Q167 53 157 67"
            fill="none"
            opacity=".55"
          />
          <g className="brows" fill="none" strokeWidth="4">
            <path d="M66 117Q78 108 90 114M115 110Q128 99 140 109" />
          </g>
          <g className="eyes" fill="#fff3d7" stroke="none">
            <ellipse cx="82" cy="139" rx="14" ry="18" />
            <ellipse cx="129" cy="132" rx="13" ry="17" />
            <g className="pupils" fill="#100f11">
              <circle cx="86" cy="140" r="6" />
              <circle cx="133" cy="133" r="6" />
            </g>
          </g>
          <path
            className="smirk"
            d="M103 170Q118 175 128 161"
            fill="none"
            strokeWidth="3"
          />
          <ellipse className="yawn" cx="112" cy="169" rx="8" ry="11" />
          <g className="earphones" stroke="#edb65c" strokeWidth="6">
            <path fill="none" d="M12 125C-19 -15 163 -33 173 109" />
            <rect x="3" y="105" width="26" height="49" rx="12" />
            <rect x="156" y="92" width="24" height="46" rx="10" />
          </g>
        </g>
        <g className="arm">
          <path d="M80 234Q62 220 47 253L24 309Q19 329 37 335Q57 345 67 317L90 272" />
          <g className="forearm">
            <path d="M61 310L3 237 -19 254 23 330Q40 350 60 322" />
            <g className="palm">
              <path
                className="fingers"
                d="M-20 257Q-44 254 -51 219Q-47 207 -37 223L-42 196Q-36 186 -29 201L-22 217 -23 187Q-15 174 -10 193L-8 216Q0 185 7 201L4 228Q25 208 21 228Q18 248 1 253Z"
              />
              <path
                className="victory"
                d="M-19 257Q-43 244 -33 224L-45 190Q-39 173 -28 191L-15 217 -7 180Q3 168 6 187L1 222Q25 237 2 255Z"
              />
            </g>
            <g className="watch">
              <circle cx="3" cy="263" r="12" fill="#e8bd64" />
              <path stroke="#171719" d="M3 254V263L9 266" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

export function ShoulderCat() {
  return (
    <svg
      className="shoulder-cat"
      viewBox="0 0 100 86"
      aria-hidden="true"
      fill="#f4e5c8"
      stroke="#282123"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M47 51Q69 34 85 57Q104 55 93 36Q119 62 81 75L42 73Z" />
      <path d="M16 45L12 15 29 26Q40 22 51 25L65 12 64 44Q75 77 39 73Q2 75 16 45Z" />
      <path fill="#d18b62" d="M17 27L23 31 18 34ZM59 25L55 31 59 32Z" />
      <path
        d="M20 50q6 5 12 0m13 0q5 5 12 0M35 55l4 3 4-3M11 53L2 50M13 57L3 61"
        fill="none"
      />
      <g className="kitty-eyes" fill="#261f21">
        <circle cx="26" cy="49" r="3" />
        <circle cx="51" cy="49" r="3" />
      </g>
      <ellipse cx="29" cy="71" rx="10" ry="7" />
      <ellipse cx="53" cy="71" rx="10" ry="7" />
    </svg>
  );
}
