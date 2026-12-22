import { Journey } from "./doodles/Journey";
import { AboutSection } from "./AboutSection";
import { CapabilityMapSection } from "./CapabilityMapSection";
import { ProofSection } from "./ProofSection";
import { ProjectsSection } from "./ProjectsSection";
import { TutorialsSection } from "./TutorialsSection";
import { ResumeSection } from "./ResumeSection";
import { ContactSection } from "./ContactSection";
import { SignaturePosterSection } from "./SignaturePosterSection";
import { Room } from "./Room";
import { Life } from "./Life";
import { useLayoutEffect } from "react";

export default function PortfolioSections() {
  useLayoutEffect(() => {
    // Resolve deep links and clicks that happened while this chunk was loading.
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <>
      {" "}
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
    </>
  );
}
