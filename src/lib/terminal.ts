import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export const answers: Record<string, string> = {
  about: "Harsh Sharma · Parul University CSE ’27 · Founder of Code-Forge.",
  skills: "Python · React · Django · NLP · Speech AI · Spring Boot · SQL",
  projects: PROJECTS.map((p) => p.title).join(" · "),
  contact: PROFILE.email,
  github: PROFILE.github,
  instagram: PROFILE.instagram,
  resume: new URL(PROFILE.resumePdf, location.origin).href,
  velora:
    "Connected vehicle intelligence · https://github.com/Harshxo44/Velora",
  whoami: "Harsh Sharma. Currently debugging life.",
  coffee: "Another idea has entered the queue.",
  chess: "1. e4 — your move.",
  cat: "The keyboard belongs to the cat now.",
  surprise: "The duel starts over. The cat is the referee.",
  music: "Headphones on. Find the listening room at the desk.",
};
answers.help = ["help", ...Object.keys(answers), "clear"].join(" · ");

export function runCommand(cmd: string) {
  if (cmd === "cat" || cmd === "surprise")
    window.dispatchEvent(new Event("wake-cat"));
  if (cmd === "surprise") window.dispatchEvent(new Event("replay-duel"));
  if (cmd === "music")
    document.querySelector<HTMLButtonElement>(".object-headphones")?.click();
  const key = cmd === "valora" ? "velora" : cmd;
  const valid = Object.prototype.hasOwnProperty.call(answers, key);
  if (
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !document.documentElement.classList.contains("reduce-motion")
  )
    document
      .querySelector(".walker-track")
      ?.animate(
        valid
          ? [
              { translate: "0 0" },
              { translate: "0 -12px" },
              { translate: "0 0" },
            ]
          : [{ translate: "-6px" }, { translate: "6px" }, { translate: "0" }],
        { duration: 350 },
      );
  return valid ? answers[key] : "Unknown command. Type help.";
}
