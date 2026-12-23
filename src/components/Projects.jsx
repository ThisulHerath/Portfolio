import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { projects } from "../projects";
import { AtlasArt } from "./Atlas";
import ProjectWalkthrough from "./ProjectWalkthrough";
import "./Projects.css";

const filters = [
  { id: "all", label: "All work" },
  { id: "ai", label: "AI / ML" },
  { id: "software", label: "Software" },
];

const spotlightFrames = new WeakMap();

function ProjectVisual({ type, title }) {
  if (type === "atlas") return <div className="project-visual visual-atlas"><AtlasArt /></div>;

  if (type === "solar") {
    return (
      <div className="project-visual visual-solar" aria-label={`${title} system preview`}>
        <div className="visual-topline"><span>AGENT FLOW</span><span className="visual-live">● ACTIVE</span></div>
        <div className="solar-flow">
          <span>Survey</span><i>→</i><span>Sizing</span><i>→</i><span>Grid</span><i>→</i><span>Safety</span><i>→</i><span>Plan</span>
        </div>
        <div className="solar-pulse" aria-hidden="true"><i /><i /><i /></div>
      </div>
    );
  }

  if (type === "churn") {
    return (
      <div className="project-visual visual-churn" aria-label={`${title} model preview`}>
        <div className="visual-topline"><span>INFERENCE / CUSTOMER_7043</span><span className="visual-live">● READY</span></div>
        <div className="churn-layout">
          <div className="churn-ring"><span>0.78</span><small>CHURN RISK</small></div>
          <div className="mini-bars"><i style={{ "--h": "34%" }} /><i style={{ "--h": "52%" }} /><i style={{ "--h": "46%" }} /><i style={{ "--h": "72%" }} /><i style={{ "--h": "88%" }} /><i style={{ "--h": "62%" }} /></div>
        </div>
      </div>
    );
  }

  if (type === "retail") {
    return (
      <div className="project-visual visual-retail" aria-label={`${title} forecasting preview`}>
        <div className="visual-topline"><span>7 SUPER CITY / FORECAST</span><span>+12.4%</span></div>
        <svg viewBox="0 0 420 120" role="img" aria-label="Forecast trend visualization">
          <defs><linearGradient id="forecastFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#68d391" stopOpacity=".3"/><stop offset="1" stopColor="#68d391" stopOpacity="0"/></linearGradient></defs>
          <path className="chart-area" d="M0,100 C50,95 58,76 105,82 S170,40 210,55 S280,80 320,35 S380,22 420,12 L420,120 L0,120 Z" />
          <path className="chart-line" d="M0,100 C50,95 58,76 105,82 S170,40 210,55 S280,80 320,35 S380,22 420,12" />
        </svg>
      </div>
    );
  }

  if (type === "nlp") {
    return (
      <div className="project-visual visual-nlp" aria-label={`${title} classification preview`}>
        <div className="visual-topline"><span>TEXT CLASSIFIER</span><span>LINEAR SVC</span></div>
        <div className="nlp-message">“This comment needs moderation...”</div>
        <div className="nlp-result"><span>TOXIC</span><i><b /></i><strong>92%</strong></div>
        <div className="nlp-result secondary"><span>NEUTRAL</span><i><b /></i><strong>08%</strong></div>
      </div>
    );
  }

  if (type === "vision") {
    return (
      <div className="project-visual visual-vision" aria-label={`${title} computer vision preview`}>
        <div className="visual-topline"><span>VISION / FRAME 024</span><span className="visual-live">● FACE FOUND</span></div>
        <div className="face-map" aria-hidden="true"><i className="eye left"/><i className="eye right"/><i className="nose"/><i className="mouth"/><span className="corner c1"/><span className="corner c2"/><span className="corner c3"/><span className="corner c4"/></div>
        <div className="emotion-readout"><span>HAPPY</span><strong>86.2%</strong></div>
      </div>
    );
  }

  return (
    <div className="project-visual visual-mobile" aria-label={`${title} mobile application preview`}>
      <div className="visual-topline"><span>UNIVAULT / MOBILE</span><span>SYNCED</span></div>
      <div className="mobile-shell"><span className="mobile-notch"/><div className="mobile-card"><i>PDF</i><span>Machine Learning Notes<small>Shared resources</small></span></div><div className="mobile-card muted"><i>AI</i><span>Study Group<small>12 members</small></span></div></div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("all");
  const [reelIndex, setReelIndex] = useState(0);
  const ref = useReveal();
  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter);
  const reelProjects = visibleProjects;
  const currentProject = reelProjects[reelIndex];

  const changeFilter = (nextFilter) => {
    setFilter(nextFilter);
    setActive(null);
    setReelIndex(0);
  };

  const moveReel = (direction) => {
    setReelIndex((current) => (current + direction + reelProjects.length) % reelProjects.length);
  };

  const moveSpotlight = (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const pointerX = event.clientX;
    const pointerY = event.clientY;
    if (spotlightFrames.has(card)) return;

    const frame = requestAnimationFrame(() => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--card-x", `${pointerX - bounds.left}px`);
      card.style.setProperty("--card-y", `${pointerY - bounds.top}px`);
      spotlightFrames.delete(card);
    });
    spotlightFrames.set(card, frame);
  };

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="orb" style={{ width: 600, height: 600, background: "rgba(104,211,145,0.04)", bottom: "-10%", left: "-10%", position: "absolute", filter: "blur(120px)" }} />

      <div className="projects-inner">
        <div className="projects-heading-row reveal">
          <div className="section-header">
            <span className="tag">// selected work</span>
            <h2 className="section-title">Project <span className="gradient-text">reel</span></h2>
          </div>

          <div className="project-filters" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-btn ${filter === item.id ? "active" : ""}`}
                aria-pressed={filter === item.id}
                onClick={() => changeFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="project-reel reveal" aria-label="Interactive featured project reel">
          <div className="reel-topline">
            <span>{filter === "ai" ? "AI / ML" : filter === "software" ? "SOFTWARE" : "ALL PROJECTS"}</span>
            <div className="reel-controls">
              <button type="button" disabled={reelProjects.length < 2} onClick={() => moveReel(-1)} aria-label="Previous project">Prev</button>
              <span>{String(reelIndex + 1).padStart(2, "0")} / {String(reelProjects.length).padStart(2, "0")}</span>
              <button type="button" disabled={reelProjects.length < 2} onClick={() => moveReel(1)} aria-label="Next project">Next</button>
            </div>
          </div>

          <div className="reel-stage">
            <p className="reel-watermark" aria-hidden="true">SELECTED<br />SYSTEMS</p>
            {reelProjects.map((project, index) => {
              let offset = index - reelIndex;
              if (offset > reelProjects.length / 2) offset -= reelProjects.length;
              if (offset < -reelProjects.length / 2) offset += reelProjects.length;
              if (Math.abs(offset) > 2) return null;
              const isActive = offset === 0;

              return (
                <button
                  key={project.id}
                  type="button"
                  className={`reel-card ${isActive ? "active" : ""}`}
                  style={{
                    "--reel-offset": offset,
                    "--reel-abs": Math.abs(offset),
                    "--reel-color": project.color,
                  }}
                  onClick={() => setReelIndex(index)}
                  aria-label={`Show ${project.title}`}
                  tabIndex={isActive ? 0 : -1}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span className="reel-card-frame">
                    <ProjectVisual type={project.visual} title={project.title} />
                  </span>
                  <span className="reel-card-copy">
                    <span>{String(index + 1).padStart(2, "0")} / {project.badge}</span>
                    <strong>{project.title}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="reel-footer" aria-live="polite">
            <div>
              <span>{currentProject.subtitle}</span>
              <strong>{currentProject.metric}</strong>
            </div>
            <ProjectWalkthrough project={currentProject} />
            <a href={currentProject.repo} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </div>
        </div>

        <div className="project-files-heading reveal">
          <span>PROJECT FILES</span>
          <i />
          <span>{String(visibleProjects.length).padStart(2, "0")} ENTRIES</span>
        </div>

        <div className="projects-grid" key={filter}>
          {visibleProjects.map((project, index) => {
            const expanded = active === project.id;
            const detailsId = `${project.id}-details`;

            return (
              <article
                key={project.id}
                className={`project-card ${project.featured ? "featured" : ""} ${expanded ? "expanded" : ""}`}
                style={{ "--card-color": project.color }}
                onPointerMove={moveSpotlight}
              >
                <ProjectVisual type={project.visual} title={project.title} />
                <div className="card-top">
                  <div className="card-meta">
                    <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <span className="card-badge" style={{ color: project.color, borderColor: `${project.color}40` }}>{project.badge}</span>
                      <span className="card-year">{project.year}</span>
                    </div>
                  </div>
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-subtitle">{project.subtitle}</p>
                  <p className="card-metric"><span aria-hidden="true">↳</span> {project.metric}</p>
                </div>

                <div className="card-stack">
                  {project.stack.map((technology) => <span key={technology} className="stack-chip">{technology}</span>)}
                </div>

                <p className="card-desc">{project.desc}</p>

                <div id={detailsId} className="card-expanded-content" aria-hidden={!expanded}>
                  <div className="card-expanded-inner">
                    <div className="highlights">
                      <p className="hl-label">What this demonstrates</p>
                      {project.highlights.map((highlight) => (
                        <div key={highlight} className="hl-item">
                          <span className="hl-dot" style={{ background: project.color }} />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="card-toggle"
                  style={{ color: project.color }}
                  aria-expanded={expanded}
                  aria-controls={detailsId}
                  onClick={() => setActive(expanded ? null : project.id)}
                >
                  {expanded ? "Show less −" : "View evidence +"}
                </button>

                <div className="card-links">
                  <ProjectWalkthrough project={project} />
                  <a className="card-repo-link" href={project.repo} target="_blank" rel="noreferrer" style={{ color: project.color }}>GitHub repository</a>
                  {project.dockerImage ? <a className="card-repo-link" href={project.dockerImage} target="_blank" rel="noreferrer" style={{ color: project.color }}>Docker image</a> : null}
                  {project.dataset ? <a className="card-repo-link" href={project.dataset} target="_blank" rel="noreferrer" style={{ color: project.color }}>Dataset</a> : null}
                </div>

                <div className="card-accent-line" style={{ background: project.color }} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
