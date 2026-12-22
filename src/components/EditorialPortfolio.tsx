import { Journey } from "./doodles/Journey";
import { CatSounds } from "./doodles/CatSounds";
import { ScrollRunner } from "./doodles/ScrollRunner";
import { TabConnectionToast } from "./TabConnectionToast";
import { Navigation } from "./Navigation";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { CapabilityMapSection } from "./CapabilityMapSection";
import { ProofSection } from "./ProofSection";
import { ProjectsSection } from "./ProjectsSection";
import { TutorialsSection } from "./TutorialsSection";
import { ResumeSection } from "./ResumeSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { SignaturePosterSection } from "./SignaturePosterSection";
import { Room } from "./Room";
import { Life } from "./Life";

import { CommandPalette } from "./CommandPalette";
import { CursorSystem } from "./CursorSystem";

import { DeveloperDetails } from "./DeveloperDetails";

export function EditorialPortfolio() {
  return (
    <CatSounds>
      <div className="editorial-site">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navigation />
        <CursorSystem />
        <ScrollRunner />
        <CommandPalette />

        <main id="main-content" tabIndex={-1}>
          <span id="top" />
          <HeroSection />

          {/* Capability Marquee Band */}
          <div
            className="editorial-marquee"
            aria-label="Areas of engineering practice"
          >
            <div className="marquee-track">
              {[0, 1].map((copyIndex) => (
                <div className="marquee-copy" key={copyIndex}>
                  {[
                    "AI & MACHINE LEARNING",
                    "FULL-STACK ENGINEERING",
                    "SYSTEMS ARCHITECTURE",
                    "AUTOMATION & PIPELINES",
                    "CREATIVE TECHNOLOGY",
                  ].map((label) => (
                    <span key={`${copyIndex}-${label}`}>
                      {label} <b>✦</b>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <AboutSection />
          <Room />
          <Journey />
          <ProjectsSection />
          <CapabilityMapSection />
          <ProofSection />
          <Life />
          <TutorialsSection />
          <ResumeSection />
          <SignaturePosterSection />
          <Journey flight />
          <ContactSection />
        </main>

        <Footer />
        <DeveloperDetails />
        <TabConnectionToast />
      </div>
    </CatSounds>
  );
}
