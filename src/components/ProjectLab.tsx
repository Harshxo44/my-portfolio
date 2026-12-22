import { useState } from "react";
import type { Project } from "@/data/projects";

const sources = [
  [
    "How are PDFs stored?",
    "Text PDFs stay in local storage. The app retrieves matching passages.",
  ],
  [
    "Can I use it offline?",
    "Local knowledge uses keyword search over a bundled Q&A dataset without model credentials.",
  ],
  [
    "Which models can I connect?",
    "OpenAI and Gemini are optional providers for generated answers.",
  ],
];

export function ProjectLab({ project }: { project: Project }) {
  const [question, ask] = useState(0);
  const [ph, measure] = useState(7);
  const [language, change] = useState(0);
  const [entries, record] = useState<number[]>([]);
  if (project.id === "nexusai")
    return (
      <div className="lab">
        <label>
          Explore the README · curated Q&amp;A
          <select value={question} onChange={(e) => ask(+e.target.value)}>
            {sources.map(([q], i) => (
              <option key={q} value={i}>
                {q}
              </option>
            ))}
          </select>
        </label>
        <p>
          {sources[question][1]}{" "}
          <a href={project.github + "#readme"} target="_blank" rel="noreferrer">
            [README ↗]
          </a>
        </p>
      </div>
    );
  if (project.id === "swaas")
    return (
      <div className="lab">
        <label>
          Sketch a sample series · pH {ph.toFixed(1)}
          <input
            type="range"
            min="0"
            max="14"
            step=".1"
            value={ph}
            onChange={(e) => measure(+e.target.value)}
          />
        </label>
        <button onClick={() => record((prev) => [...prev.slice(-9), ph])}>
          Plot reading
        </button>
        <div className="readings">
          {entries.map((v, i) => (
            <span key={i} style={{ height: 20 + v * 4 }}>
              {v}
            </span>
          ))}
        </div>
      </div>
    );
  if (project.id === "dubai-studio")
    return (
      <div className="lab">
        <p>Subtitle study · sample text</p>
        {["English", "हिन्दी", "ગુજરાતી"].map((lang, i) => (
          <button
            key={lang}
            aria-pressed={language === i}
            onClick={() => change(i)}
          >
            {lang}
          </button>
        ))}
        <p lang={["en", "hi", "gu"][language]}>
          {["Hey, I’m Harsh.", "नमस्ते, मैं हर्ष हूँ।", "નમસ્તે, હું હર્ષ છું."][language]}
        </p>
      </div>
    );
  return null;
}
