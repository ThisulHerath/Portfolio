import { useState } from "react";
import { smoothScrollToSection } from "../utils/smoothScroll";
import { atlas, projects } from "../projects";
import ProjectWalkthrough from "./ProjectWalkthrough";
import "./Hero.css";

const signals = [
  { id: "models", label: "MODEL", value: "Scikit-Learn", note: "Training + evaluation" },
  { id: "systems", label: "SYSTEM", value: "FastAPI", note: "Reliable inference" },
  { id: "delivery", label: "DELIVERY", value: "Docker + CI", note: "Reproducible shipping" },
];

const tiltFrames = new WeakMap();

export default function Hero() {
  const [showPhoto, setShowPhoto] = useState(false);
  const [activeSignal, setActiveSignal] = useState(0);
  const signal = signals[activeSignal];

  const moveSystem = (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    const panel = event.currentTarget;
    const bounds = panel.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const previousFrame = tiltFrames.get(panel);
    if (previousFrame) cancelAnimationFrame(previousFrame);

    const frame = requestAnimationFrame(() => {
      panel.style.setProperty("--tilt-x", `${(x - 0.5) * 7}deg`);
      panel.style.setProperty("--tilt-y", `${(0.5 - y) * 5}deg`);
      panel.style.setProperty("--system-x", `${x * 100}%`);
      panel.style.setProperty("--system-y", `${y * 100}%`);
      tiltFrames.delete(panel);
    });
    tiltFrames.set(panel, frame);
  };

  const resetSystem = (event) => {
    const panel = event.currentTarget;
    const previousFrame = tiltFrames.get(panel);
    if (previousFrame) cancelAnimationFrame(previousFrame);
    tiltFrames.delete(panel);
    panel.style.setProperty("--tilt-x", "-3deg");
    panel.style.setProperty("--tilt-y", "1deg");
    panel.style.setProperty("--system-x", "50%");
    panel.style.setProperty("--system-y", "50%");
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-aperture" aria-hidden="true" />
      <div className="hero-orb hero-orb-a" aria-hidden="true" />
      <div className="hero-orb hero-orb-b" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-status">
            <span className="badge-dot" />
            AVAILABLE FOR AI / ML INTERNSHIPS
            <span className="status-location">SRI LANKA · REMOTE</span>
          </div>

          <p className="hero-eyebrow">THISUL HERATH / AI ENGINEERING</p>
          <h1 className="hero-title">
            <span className="hero-title-line"><span>I build intelligence</span></span>
            <span className="hero-title-line"><span>that <em className="title-gradient">leaves <span className="keep-together">the notebook.</span></em></span></span>
          </h1>

          <p className="hero-desc">
            AI undergraduate at SLIIT working across <strong>machine learning, MLOps, and software engineering</strong>—from the first dataset to a tested API and a product people can use.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => smoothScrollToSection("projects")}>
              Explore selected work
            </button>
            <a className="btn-outline" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
            <button className="btn-quiet" type="button" onClick={() => window.dispatchEvent(new Event("open-command-palette"))}>
              Quick jump <kbd>Ctrl K</kbd>
            </button>
          </div>

          <div className="hero-proof" aria-label="Portfolio summary">
            <ProjectWalkthrough project={atlas} teaser />
            <div><strong>{String(projects.length).padStart(2, "0")}</strong><span>Selected builds</span></div>
          </div>
        </div>

        <div
          className="hero-system"
          aria-label="Interactive AI engineering profile"
          onPointerMove={moveSystem}
          onPointerLeave={resetSystem}
        >
          <div className="system-header">
            <span className="system-state"><i /> PROFILE.NODE</span>
            <div className="portrait-switch" role="group" aria-label="Portrait style">
              <button type="button" aria-pressed={!showPhoto} onClick={() => setShowPhoto(false)}>Matrix</button>
              <button type="button" aria-pressed={showPhoto} onClick={() => setShowPhoto(true)}>Photo</button>
            </div>
          </div>

          <div className={showPhoto ? "system-canvas show-photo" : "system-canvas"}>
            <div className="system-grid" aria-hidden="true" />
            <div className="core-rings" aria-hidden="true"><i /></div>
            <img
              className="portrait-matrix"
              src="/thisul-matrix.webp"
              alt="Thisul Herath in luminous blue dots"
              aria-hidden={showPhoto}
              width="960"
              height="960"
              fetchPriority="high"
            />
            <img
              className="portrait-photo"
              src="/thisul-herath.jpg"
              alt="Thisul Herath"
              aria-hidden={!showPhoto}
              width="1600"
              height="1600"
              fetchPriority="low"
            />
          </div>

          <div className="system-controls">
            {signals.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="system-node"
                aria-pressed={activeSignal === index}
                onMouseEnter={() => setActiveSignal(index)}
                onFocus={() => setActiveSignal(index)}
                onClick={() => setActiveSignal(index)}
              >
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </button>
            ))}
          </div>

          <div className="system-footer" aria-live="polite">
            <span key={signal.id} className="system-readout">{signal.note}</span>
          </div>
        </div>
      </div>

      <button className="scroll-indicator" onClick={() => smoothScrollToSection("about")}>
        <span>SCROLL TO EXPLORE</span><i aria-hidden="true" />
      </button>
    </section>
  );
}
