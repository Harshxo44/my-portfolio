import { ImpactWord } from "./doodles/FightImpact";
import { CrimsonFighter } from "./doodles/CrimsonFighter";
import { ShadowDuel } from "./doodles/ShadowDuel";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { HeroDoodles } from "./doodles/HeroDoodles";
import { HeroInterfaceVisual } from "./HeroInterfaceVisual";

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => heroRef.current?.classList.toggle('universe-paused', !entry.isIntersecting));
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="editorial-hero notebook-theme"
      onPointerMove={event => {
        if (reduceMotion || event.pointerType !== "mouse" || document.documentElement.classList.contains("reduce-motion")) return;
        const style = event.currentTarget.style;
        style.setProperty("--pen-x", (event.clientX / window.innerWidth - .5) * 24 + "px");
        style.setProperty("--pen-y", (event.clientY / window.innerHeight - .5) * 20 + "px");
      }}
      onPointerLeave={event => {
        event.currentTarget.style.removeProperty("--pen-x");
        event.currentTarget.style.removeProperty("--pen-y");
      }}

    >
      <div className="hero-noise" aria-hidden="true" />
      <div className="paper-backdrop paper-backdrop-left" aria-hidden="true" />
      <div className="paper-backdrop paper-backdrop-right" aria-hidden="true" />

      {/* Notebook margin & grid lines */}
      <div className="notebook-lines-overlay" aria-hidden="true" />

      <div className="hero-copy">
        <span className="editorial-index">00 / PERSONAL SYSTEM</span>

        <motion.div
          className="hero-note"
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="hero-note-pin" />
          <span className="hero-kicker">HARSH SHARMA</span>
          <span className="hero-note-line">Software Engineer | Python Developer | AI/ML Enthusiast</span>
        </motion.div>

        {/* Editorial Headline */}
        <ShadowDuel />
        <div className="sketch-page">
        <motion.h1
          className="hero-headline"
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="headline-heavy"><ImpactWord target="ideas">ideas</ImpactWord></span>
          <br />
          <span className="headline-heavy">into</span>
          <br />
          <span className="headline-heavy">useful</span>
          <br />
          <span className="headline-serif"><ImpactWord target="systems">systems.</ImpactWord></span>
        </motion.h1>
          <CrimsonFighter />
        </div>

        {/* Personal Intro Copy */}
        <motion.div
          className="hero-description-block"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.25 }}
        >
          <p className="hero-description">
            {PROFILE.bioIntro}
          </p>
          <p className="hero-philosophy">
            Building reliable software, AI-powered applications, and useful products.
          </p>
        </motion.div>

        {/* Handwritten line */}
        <p className="handwritten-line">{PROFILE.handwrittenLine}</p>

        {/* CTA Actions */}
        <p className="primary-skills">Python · React.js · Django</p>
        <div className="hero-actions">
          <button
            className="editorial-button editorial-button-dark"
            onClick={() => scrollToSection("about")}
          >
            MEET HARSH <ArrowDown size={16} />
          </button>
          <a
            className="editorial-text-button"
            href={`mailto:${PROFILE.email}`}
          >
            LET&apos;S TALK <ArrowUpRight size={16} />
          </a>
          <button
            className="editorial-text-button"
            onClick={() => scrollToSection("projects")}
          >
            VIEW WORK →
          </button>
        </div>
      </div>

      <div className="sketch-console">
        <HeroInterfaceVisual />
      </div>

      {/* Interactive Hand-Drawn Doodles with Cursor Parallax */}
      <HeroDoodles />
    </section>
  );
}
