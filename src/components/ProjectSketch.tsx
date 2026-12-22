import { ProjectLab } from "./ProjectLab";
import { useState } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import type { Project } from "@/data/projects";

export function ProjectSketch({ project }: { project: Project }) {
  const [active, select] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const { id, archFlow } = project;
  return (
    <div
      ref={ref}
      className={"project-sketch " + id + (visible ? "" : " offscreen")}
    >
      <svg
        viewBox="0 0 240 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        {id === "drivemind" && (
          <>
            <circle cx="170" cy="24" r="14" fill="#f4c472" />
            <path d="M0 51L46 27 90 52 132 36 143 47 202 25 240 49M10 120L109 53H131L230 120" />
            <path
              className="lanes"
              d="M120 56V120"
              strokeDasharray="12 8"
              strokeWidth="4"
            />
            <path stroke="#ffb560" d="M30 91h35m106 0h35M28 99h24m139 0h24" />
          </>
        )}
        {id === "swaas" && (
          <>
            <path d="M120 8Q81 57 120 64Q159 57 120 8Z" fill="#75cebe" />
            {[0, 1, 2].map((i) => (
              <ellipse
                className="ripple"
                key={i}
                cx="120"
                cy="78"
                rx={35 + i * 30}
                ry={7 + i * 6}
              />
            ))}
          </>
        )}
        {id === "dubai-studio" &&
          Array.from({ length: 36 }, (_, i) => (
            <path
              className="wave"
              key={i}
              style={{ animationDelay: -i * 0.19 + "s" }}
              d={`M${15 + 6 * i} 60v${Math.sin(i * 4) * 46}`}
            />
          ))}
        {id === "estateops" && (
          <>
            <path d="M25 12H215V107H25ZM25 35H215M25 57H215M25 79H215M90 35V107M150 35V107" />
            <path
              className="trace"
              stroke="#f5c378"
              strokeWidth="4"
              d="M33 91L76 56 116 77 184 45 205 49"
            />
          </>
        )}
        {id === "nexusai" && (
          <>
            <path d="M26 8H101V110H26ZM37 25H90M37 40H90M37 70H84M37 83H75M145 32H225V85H171L147 101Z" />
            <path
              className="trace"
              stroke="#ffbd5b"
              strokeWidth="5"
              d="M37 55H89L131 56 162 56H205"
            />
          </>
        )}
      </svg>
      <div>
        <small>EXPLORE THE ARCHITECTURE</small>
        <div>
          {archFlow.map(({ label }, i) => (
            <button
              key={label}
              aria-pressed={i === active}
              onClick={() => select(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{archFlow[active].sub}</p>
        <ProjectLab project={project} />
      </div>
    </div>
  );
}
