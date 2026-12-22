import { MusicProvider } from "./doodles/ListeningRoom";

import { CatSounds } from "./doodles/CatSounds";
import { lazy, Suspense } from "react";
import { TabConnectionToast } from "./TabConnectionToast";
import { Navigation } from "./Navigation";
import { HeroSection } from "./HeroSection";

import { Footer } from "./Footer";

import { CommandPalette } from "./CommandPalette";
import { CursorSystem } from "./CursorSystem";

import { DeveloperDetails } from "./DeveloperDetails";

const PortfolioSections = lazy(() => import("./PortfolioSections"));
const ScrollRunner = lazy(() =>
  import("./doodles/ScrollRunner").then((m) => ({ default: m.ScrollRunner })),
);

export function EditorialPortfolio() {
  return (
    <MusicProvider>
      <CatSounds>
        <div className="editorial-site">
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Navigation />
          <CursorSystem />
          <Suspense fallback={null}>
            <ScrollRunner />
          </Suspense>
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

            <Suspense
              fallback={<div style={{ minHeight: "100vh" }} aria-busy="true" />}
            >
              <PortfolioSections />
            </Suspense>
          </main>

          <Footer />
          <DeveloperDetails />
          <TabConnectionToast />
        </div>
      </CatSounds>
    </MusicProvider>
  );
}
