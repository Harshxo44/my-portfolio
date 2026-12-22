import { PhotoReel } from "./PhotoReel";
import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { frames } from "@/data/frames";
import { PROFILE } from "@/data/profile";
import { Runner } from "./HeroSection";

export function Life() {
  const [reel, show] = useState(false);
  const close = useCallback(() => show(false), []);
  const [index, select] = useState(0);
  const [moved, move] = useState(-1);
  const lightbox = useRef<HTMLDialogElement>(null);
  const dragging = useRef(false);
  const reduced = useReducedMotion();
  const change = (delta: number) =>
    select((i) => (i + delta + frames.length) % frames.length);
  const current = frames[index];
  return (
    <section id="life" className="editorial-section memories">
      <span className="editorial-index">06 / CAMERA ROLL</span>
      <h2>Life outside the terminal.</h2>
      <p>Some moments made it to Instagram. Some just made me who I am.</p>
      <button className="play-reel" onClick={() => show(true)}>
        ▷ Play photo reel
      </button>
      {reel && <PhotoReel finish={close} />}
      <div className="prints">
        {frames.map((frame, i) => (
          <motion.button
            key={frame.slug}
            drag={
              !reduced &&
              !document.documentElement.classList.contains("reduce-motion")
            }
            dragConstraints={{ left: -35, right: 35, top: -25, bottom: 25 }}
            dragSnapToOrigin
            dragElastic={0.25}
            onDragStart={() => {
              dragging.current = true;
              move(i);
            }}
            onDragEnd={() => {
              setTimeout(() => {
                dragging.current = false;
                move(-1);
              }, 120);
            }}
            onClick={() => {
              if (!dragging.current) {
                select(i);
                lightbox.current?.showModal();
              }
            }}
            style={{ rotate: [-4, 2, -2, 4][i % 4] }}
            whileDrag={{ scale: 1.05, zIndex: 5 }}
          >
            <img
              draggable={false}
              loading="lazy"
              src={frame.thumb}
              alt={frame.alt}
            />
            <span>{frame.caption}</span>
            {(i === 4 || moved === i) && <Runner />}
          </motion.button>
        ))}
      </div>
      <a href={PROFILE.instagram} target="_blank" rel="noreferrer">
        @noxaell ↗
      </a>
      <dialog
        ref={lightbox}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") change(1);
          if (e.key === "ArrowLeft") change(-1);
        }}
      >
        <img loading="lazy" src={current.full} alt={current.alt} />
        <div>
          <button aria-label="Previous frame" onClick={() => change(-1)}>
            <ChevronLeft />
          </button>
          {current.caption}
          <button aria-label="Next frame" onClick={() => change(1)}>
            <ChevronRight />
          </button>
          <button
            aria-label="Close photo"
            onClick={() => lightbox.current?.close()}
          >
            <X />
          </button>
        </div>
      </dialog>
    </section>
  );
}
