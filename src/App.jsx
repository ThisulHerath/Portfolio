import { useEffect, useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import WorkflowLab from "./components/WorkflowLab";
import SignalMap from "./components/SignalMap";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import FloatingParticles from "./components/FloatingParticles";
import IntroSequence from "./components/IntroSequence";
import KineticBand from "./components/KineticBand";
import InteractionLayer from "./components/InteractionLayer";
import MobileDock from "./components/MobileDock";
import SeasonalLayer from "./components/SeasonalLayer";
import "./App.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    let sectionOffsets = [];
    let frame = 0;
    let measureFrame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const anchor = window.scrollY + Math.min(window.innerHeight * 0.38, 360);
      let nextSection = sectionOffsets[0]?.id || "hero";

      for (const section of sectionOffsets) {
        if (section.top <= anchor) nextSection = section.id;
        else break;
      }

      setActiveSection((current) => current === nextSection ? current : nextSection);
    };

    const queueUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };

    const measureSections = () => {
      measureFrame = 0;
      sectionOffsets = sections.map((section) => ({ id: section.id, top: section.offsetTop }));
      queueUpdate();
    };

    const queueMeasure = () => {
      if (!measureFrame) measureFrame = window.requestAnimationFrame(measureSections);
    };

    const resizeObserver = new ResizeObserver(queueMeasure);
    sections.forEach((section) => resizeObserver.observe(section));

    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueMeasure, { passive: true });
    measureSections();

    return () => {
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueMeasure);
      resizeObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      if (measureFrame) window.cancelAnimationFrame(measureFrame);
    };
  }, []);

  return (
    <div className="app" data-active-section={activeSection}>
      <IntroSequence />
      <FloatingParticles />
      <SeasonalLayer />
      <Navbar activeSection={activeSection} />
      <CommandPalette />
      <InteractionLayer activeSection={activeSection} />
      <MobileDock activeSection={activeSection} />
      <Hero />
      <KineticBand />
      <About />
      <WorkflowLab />
      <SignalMap />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
