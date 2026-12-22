import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export function Journey({ flight = false }: { flight?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start end", "center center"],
  });
  const distance = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const reduced = useReducedMotion();
  const path = flight
    ? "M0 73 Q200 88 355 44 T660 41 T1000 29"
    : "M0 68 Q230 10 500 55 T1000 48";
  return (
    <div className="road-trip" ref={track} aria-hidden="true">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path
          d={path}
          stroke="currentColor"
          opacity=".45"
          strokeDasharray="6 9"
          fill="none"
          strokeWidth="2"
        />
        <motion.g
          style={{
            offsetPath: 'path("' + path + '")',
            offsetDistance: reduced ? "100%" : distance,
          }}
        >
          {flight ? (
            <path
              d="M-48 -23L12 -8 -47 7 -33 -6Z M-33 -6L12 -8"
              fill="var(--paper)"
              stroke="var(--red)"
              strokeWidth="3"
            />
          ) : (
            <g stroke="currentColor" fill="var(--paper)" strokeWidth="3">
              <path
                className="beams"
                stroke="none"
                fill="#e8bd64"
                d="M0 -14L50 -26V-1Z"
              />
              <path d="M-82 -11V-24L-64 -25 -51 -38H-27L-13 -23 0 -18V-9H-82ZM-62 -24H-17M-42 -38V-25" />
              <circle cx="-66" cy="-8" r="8" />
              <circle cx="-17" cy="-8" r="8" />
            </g>
          )}
        </motion.g>
      </svg>
    </div>
  );
}
