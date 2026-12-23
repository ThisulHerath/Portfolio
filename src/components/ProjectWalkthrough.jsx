import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import WalkthroughArt from "./WalkthroughArt";
import "./ProjectWalkthrough.css";

const sceneSeconds = 5;

function Player({ project, onClose }) {
  const dialog = useRef(null);
  const scenes = project.walkthrough;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [still, setStill] = useState(!playing);
  const [ended, setEnded] = useState(false);
  const scene = scenes[index];

  useEffect(() => {
    dialog.current.showModal();
    const pauseWhenHidden = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);

  const select = (next, autoplay = playing) => {
    setStill(!autoplay);
    setIndex(next);
    setEnded(false);
  };

  const advance = () => {
    if (index < scenes.length - 1) select(index + 1);
    else {
      setEnded(true);
      setPlaying(false);
    }
  };

  return (
    <dialog
      className="walkthrough"
      ref={dialog}
      style={{ "--shot-color": project.color, "--scene-time": sceneSeconds + "s" }}
      aria-label={`${project.title} walkthrough`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" && index > 0) select(index - 1);
        if (event.key === "ArrowRight" && index < scenes.length - 1) select(index + 1);
      }}
    >
      <div className={playing ? "film-player" : "film-player paused"}>
        <header>
          <span>{scenes[0].title}</span>
          <span>{index + 1} / {scenes.length}</span>
          <button type="button" aria-label="Close walkthrough" onClick={() => dialog.current.close()}>×</button>
        </header>
        <div className="film-shot" key={index}>
          <div className={still ? "film-art still" : "film-art"} aria-hidden="true">
            <WalkthroughArt type={project.visual} scene={scene} />
          </div>
          <div className="film-caption">
            <h2>{scene.title}</h2>
            <p>{scene.text}</p>
          </div>
        </div>
        <div className="film-timeline" role="group" aria-label="Scenes">
          {scenes.map(({ title }, step) => (
            <button type="button" key={title} aria-label={title} title={title}
              aria-current={index === step ? "step" : undefined} onClick={() => select(step)}>
              {index === step && !ended ? <i onAnimationEnd={advance} /> : step < index || ended ? <i className="played" /> : null}
            </button>
          ))}
        </div>
        <footer>
          <button type="button" onClick={() => {
            if (ended) select(0, true);
            setPlaying(!playing);
          }}>{ended ? "Replay" : playing ? "Pause" : "Play"}</button>
          <a href={project.repo} target="_blank" rel="noreferrer">View on GitHub ↗</a>
        </footer>
      </div>
    </dialog>
  );
}

export default function ProjectWalkthrough({ project, teaser = false }) {
  const [open, setOpen] = useState(false);
  const seconds = project.walkthrough.length * sceneSeconds;
  return (
    <>
      <button type="button" className="walkthrough-trigger" aria-haspopup="dialog"
        aria-label={`View walkthrough for ${project.title}, ${seconds} seconds`}
        style={{ "--shot-color": project.color }} onClick={() => setOpen(true)}>
        <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <circle cx="19" cy="19" r="18" fill="#11284a" stroke="currentColor" />
          <path d="M16 12.5 26 19 16 25.5Z" fill="currentColor" />
        </svg>
        <span>{teaser && <b>{project.title}</b>}View walkthrough · 0:{seconds}</span>
      </button>
      {open && createPortal(<Player project={project} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}
