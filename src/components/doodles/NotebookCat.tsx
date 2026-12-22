import { useEffect, useRef } from "react";
import { useCatSounds } from "./CatSounds";
import "../../styles/notebook-cat.css";

// Only the empty intervals between visible header items are safe resting spots.
function findPerch(header: HTMLElement, pet: HTMLElement, anchor: HTMLElement) {
  const { left, width } = pet.getBoundingClientRect();
  const bounds = header.getBoundingClientRect();
  const slots: number[] = [];
  let edge = bounds.left;
  for (const child of Array.from(header.children)) {
    const rect = child.getBoundingClientRect();
    if (!rect.width || child.classList.contains("mobile-nav-drawer")) continue;
    if (rect.left - edge >= width + 12) slots.push((edge + rect.left - width) / 2);
    edge = rect.right;
  }
  if (bounds.right-edge >= width+12) slots.push((edge + bounds.right - width)/2);
  const home = anchor.getBoundingClientRect().left;
  const choices = slots.filter(x => Math.abs(x-left) > width);
  if (Math.abs(home-left) > width) choices.push(home);
  return choices[Math.floor(Math.random()*choices.length)];
}

function useRoamingCat(blocked: boolean, meow: () => void) {
  const home = useRef<HTMLButtonElement>(null);
  const cat = useRef<HTMLSpanElement>(null);
  const sound = useRef(meow);
  sound.current = meow;
  useEffect(() => {
    const anchor = home.current!, pet = cat.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0, turnTimer = 0;
    let walk: Animation | undefined;
    const later = (fn: () => void, delay: number) => { timer = window.setTimeout(fn, delay); };
    function roam() {
      const rect = pet.getBoundingClientRect();
      const origin = anchor.getBoundingClientRect();
      const header = anchor.closest("header")!;
      const perch = findPerch(header, pet, anchor);
      // On narrow screens, take a round trip instead of sitting on a control.
      const goal = perch ?? origin.left;
      const dx = goal-rect.left;
      const duration = perch === undefined ? 4200 : Math.max(1200, Math.min(6800, Math.abs(dx)*5));
      const floor = header.getBoundingClientRect().bottom-origin.top-rect.height-2;
      const at = (x: number) => `translate3d(${x-origin.left}px,${floor}px,0)`;
      const destination = goal === origin.left ? "none" : at(goal);
      pet.dataset.pose = "walk";
      pet.dataset.facing = dx > 0 ? "right" : "left";
      const path: Keyframe[] = [{ transform: pet.style.transform || "none" }];
      if (perch === undefined) {
        path.push({ transform: at(header.getBoundingClientRect().left+8), offset:.5 });
        turnTimer = window.setTimeout(() => { pet.dataset.facing = "right"; }, duration/2);
      }
      path.push({ transform: destination });
      walk = pet.animate(path, { duration, easing:"ease-in-out" });
      pet.style.transform = destination;
      later(() => {
        pet.dataset.pose = "meow";
        sound.current();
        later(() => {
          pet.dataset.pose = "sit";
          later(() => {
            pet.dataset.pose = "sleep";
            later(roam, 9500);
          }, 2000);
        }, 1300);
      }, duration);
    }
    function reset() {
      clearTimeout(timer);
      clearTimeout(turnTimer);
      walk?.cancel();
      pet.style.transform = "";
      pet.dataset.pose = "sit";
      pet.dataset.facing = "left";
    }
    function schedule() {
      reset();
      if (!blocked && !document.hidden && !media.matches && !document.documentElement.classList.contains("reduce-motion")) {
        later(roam,3500);
      }
    }
    function wake(){
      schedule();
      if (!media.matches && !document.documentElement.classList.contains("reduce-motion")) {
        pet.animate([{scale:"1"},{scale:"1.14 .85"},{translate:"0 -12px"},{translate:"0 0"}],{duration:650});
      }
      sound.current();
    }
    function look(e:PointerEvent){
      if (media.matches || document.documentElement.classList.contains("reduce-motion")) return;
      const bounds=pet.getBoundingClientRect();
      pet.style.setProperty("--look", Math.max(-3, Math.min(3,(e.clientX-bounds.left)/75))+"px");
    }
    window.addEventListener("pointermove",look);
    window.addEventListener("wake-cat",wake);
    anchor.addEventListener("click",schedule);
    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
    media.addEventListener("change",schedule);
    document.addEventListener("visibilitychange",schedule);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    schedule();
    return () => {
      reset();
      window.removeEventListener("pointermove",look);
      window.removeEventListener("wake-cat",wake);
      anchor.removeEventListener("click",schedule);
      observer.disconnect();
      media.removeEventListener("change",schedule);
      document.removeEventListener("visibilitychange",schedule);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
    };
  }, [blocked]);
  return {home, cat};
}

export function NotebookCat({ blocked }: { blocked: boolean }) {
  const {enabled,toggle,meow} = useCatSounds();
  const {home,cat} = useRoamingCat(blocked,meow);
  return <button type="button" ref={home} className="cat-home" aria-label="Cat meows"
    aria-pressed={enabled} title={enabled ? "Mute meows" : "Enable meows"} onClick={toggle}>
    <span ref={cat} className="notebook-cat" aria-hidden="true">
      <span className="cat-call">meow!</span><span className="cat-zzz">z Z</span>
      <svg viewBox="0 0 128 128" stroke="#242333" strokeWidth="3.2" fill="#f4e6cb" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="64" cy="120" rx="41" ry="3" fill="#734b37" opacity=".3" stroke="none"/>
        <g className="cat-facing">
          <path className="cat-tail" d="M81 90Q103 107 120 84Q127 85 121 95Q108 117 79 105Z"/>
          <path className="cat-paw cat-rear" d="M78 99L91 108Q102 121 88 120H76L70 108"/>
          <path className="cat-paw cat-front" d="M43 93L35 111Q29 120 40 120H52L58 99"/>
          <g className="cat-fur">
            <path d="M32 64Q25 70 24 79L30 76 27 84 33 81Q28 109 47 112L71 114Q105 113 88 81L78 66Z"/>
            <path strokeWidth="2" fill="#ca9a70" d="M81 78L76 91 87 85M86 92L78 100 91 98M35 78l5 11 2-9"/>
            <path strokeWidth="1.7" d="M38 79L44 86 46 82 55 89 55 84 64 86 67 81"/>
          </g>
          <path className="cat-paw cat-front" d="M80 101Q83 112 73 113Q68 120 78 120L91 119 89 105M78 116v3m5-3v3"/>
          <path className="cat-paw cat-rear" d="M50 98L49 112Q42 121 53 120L64 119 63 103M53 116v3m5-3v3"/>
          <g className="cat-face">
            <path fill="none" strokeWidth="8" d="M18 49C9-7 94-8 91 48"/>
            <path fill="none" stroke="#6487bc" strokeWidth="2.4" d="M16 41C15-5 88-6 92 38"/>
            <path d="M21 43L19 17 39 30Q52 25 65 30L85 19 82 47Q89 72 58 78Q46 84 31 74Q9 63 21 43Z"/>
            <path fill="#df956d" strokeWidth="1.6" d="M25 35l-2-11 11 8m35 1 12-9-3 13"/>
            <path strokeWidth="2" fill="#b57f59" d="M43 30l5 9 1-10m5 0 1 10 5-10M22 48l10 4-9 2m57-7-9 4 9 1"/>
            <path fill="#263957" d="M21 38Q2 36 6 58Q7 69 24 67L26 63 24 40ZM82 36Q98 31 99 50Q101 62 83 65L79 60Z"/>
            <path fill="none" stroke="#86b5e9" d="M16 44Q11 54 17 61M90 41q6 9 0 17"/>
            <g className="gaze"><circle cx="38" cy="48" r="2.6"/><circle cx="65" cy="48" r="2.6"/></g>
            <path fill="#292131" d="M47 53l9-1-4 5Z"/>
            <path className="cat-mouth" fill="#3a1e28" d="M52 58L65 61Q54 80 40 61Z"/>
            <path className="cat-mouth" stroke="#ec8269" d="M49 67l6-1"/>
            <path fill="none" strokeWidth="1.8" d="M52 56q-4 7-12 4m12-4q4 7 12 3M36 56L12 63m24-3L16 73m51-18 27 5m-27-1 22 10"/>
          </g>
        </g>
      </svg>
    </span>
  </button>;
}
