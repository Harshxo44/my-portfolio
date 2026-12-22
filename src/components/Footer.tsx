import { ImpactWord } from "./doodles/FightImpact";
import { PROFILE } from "@/data/profile";
import { Github, Linkedin, Instagram, Mail, ArrowUp } from "lucide-react";


import { notify } from "@/lib/interactions";

export function Footer() {


  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduce-motion") ? "auto" : "smooth" });
  };

  return (
    <footer className="editorial-footer">
      <span className="footer-brand">
        <ImpactWord target="contact">HARSH SHARMA</ImpactWord> / AI · ML · FULL-STACK ENGINEERING · SYSTEMS
      </span>

      <div className="footer-links">
        <button aria-label="Reveal a curiosity note" onClick={() => notify("Some of the best ideas start with curiosity.")}>⌘</button>
        <button aria-label="Discover a note from the developer" onClick={() => notify("Built with curiosity, caffeine, and countless commits.")}>✦</button>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub Profile">
          <Github size={16} />
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn Profile">
          <Linkedin size={16} />
        </a>
        <a href={PROFILE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram Profile">
          <Instagram size={16} />
        </a>
        <a href={`mailto:${PROFILE.email}`} aria-label="Send Email">
          <Mail size={16} />
        </a>
      </div>

      <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Scroll back to top">
        BACK TO TOP <ArrowUp size={15} />
      </button>
    </footer>
  );
}
