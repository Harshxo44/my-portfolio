import { motion, useReducedMotion } from "framer-motion";
import { InkClock } from "./doodles/InkClock";
import "../styles/identity-poster.css";

const posterStack = ["React", "Next.js", "Java", "Spring Boot", "Python", "AI", "ESP32", "OBD-II"];

export function SignaturePosterSection() {
  const reduced = useReducedMotion();
  return (
    <section className="poster-section" aria-labelledby="poster-title">
      <motion.div className="identity-poster"
        onPointerMove={event => {
          if (reduced || event.pointerType !== "mouse") return;
          const card = event.currentTarget;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--poster-x", (event.clientX - rect.left - rect.width/2)*.016 + "px");
          card.style.setProperty("--poster-y", (event.clientY - rect.top - rect.height/2)*.025 + "px");
        }}
        onPointerLeave={({currentTarget}) => {
          currentTarget.style.removeProperty("--poster-x");
          currentTarget.style.removeProperty("--poster-y");
        }}
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: .6 }}
      >
        <div className="poster-topline">
          <span><b>08.1</b> / System identity</span>
          <span>India / 2026</span>
        </div>
        <div className="poster-art">
          <div className="poster-copy">
            <p className="poster-kicker">Computer Science Engineering student</p>
            <h2 id="poster-title">
              <span>Harsh</span>
              <em>Sharma</em>
            </h2>
            <svg className="poster-mark" viewBox="0 0 360 24" fill="none" aria-hidden="true">
              <path d="M4 19Q151-4 354 8Q207 7 64 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            <p className="poster-focus">AI <i/> Web <i/> Automotive systems</p>
          </div>
          <InkClock />
        </div>
        <ul className="poster-stack" aria-label="Technology stack">
          {posterStack.map(item => <li key={item}>{item}</li>)}
        </ul>
      </motion.div>
    </section>
  );
}
