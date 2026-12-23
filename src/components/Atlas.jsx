import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { atlas } from "../projects";
import "./Atlas.css";

const scenes = [
  ["Lanka Gem Atlas", "How can an exporter find the right guidance across Sri Lanka’s gem industry?"],
  ["Gather the sources", "The copilot turns five official PDFs and web pages into searchable passages, keeping their source links."],
  ["Find the evidence", "Keyword and semantic search each return up to 20 passages. MiniLM reranks the combined results."],
  ["Trace the answer", "Azure OpenAI writes an answer from the selected passages. Readers can follow citations back to the source."],
];

export function AtlasArt() {
  const id = useId();
  return (
    <svg className="atlas-art" viewBox="0 0 480 260" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2=".75" y2="1">
          <stop stopColor="#d7fbff" />
          <stop offset=".28" stopColor="#41d4ff" />
          <stop offset=".54" stopColor="#3376ff" />
          <stop offset="1" stopColor="#673dcb" />
        </linearGradient>
        <radialGradient id={id + "-light"}>
          <stop stopColor="#449fff" stopOpacity=".46" />
          <stop offset="1" stopColor="#203bfa" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="240" cy="132" rx="226" ry="132" fill={`url(#${id}-light)`} />
      <g stroke="#6fcbff" fill="none" strokeWidth=".8">
        <ellipse cx="240" cy="155" rx="202" ry="49" opacity=".4" transform="rotate(-12 240 155)" />
        <ellipse cx="240" cy="155" rx="180" ry="38" opacity=".5" strokeDasharray="1 5" transform="rotate(-12 240 155)" />
        <ellipse cx="240" cy="215" rx="90" ry="10" opacity=".25" />
        <circle cx="240" cy="130" r="112" opacity=".28" strokeDasharray="1 7" />
        <circle cx="240" cy="130" r="102" opacity=".2" />
        <path d="M24 130h58m316 0h58M240 6v30m0 188v30" opacity=".5" />
      </g>
      <g fill="#b8faff">
        <circle cx="65" cy="214" r="2.6" /><circle cx="405" cy="94" r="3" />
        <circle cx="117" cy="62" r="1.5" /><circle cx="358" cy="194" r="1.6" />
      </g>
      <g className="atlas-stone" stroke="#befaff" strokeWidth=".65" strokeLinejoin="round">
        <path d="M139 104 188 55H292L341 104 240 205Z" fill={`url(#${id})`} />
        <path d="M139 104 208 100 240 205Z" fill="#142d9b" />
        <path d="M341 104 271 100 240 205Z" fill="#132567" />
        <path d="M139 104 181 114 240 205Z" fill="#369dfd" />
        <path d="M341 104 299 114 240 205Z" fill="#7569fb" />
        <path d="M208 100 240 205 271 100Z" fill="#3058d8" />
        <path d="M208 100 240 155 271 100Z" fill="#78dfff" />
        <path d="M139 104 188 55 208 100 174 81Z" fill="#b6f8ff" />
        <path d="M188 55 240 75 208 100Z" fill="#278beb" />
        <path d="M292 55 240 75 271 100Z" fill="#4855ce" />
        <path d="M292 55 341 104 271 100Z" fill="#54b1ff" />
        <path d="M208 100 240 75 271 100Z" fill="#e3ffff" />
        <path d="M292 55 309 81 271 100Z" fill="#836dff" />
        <path d="M181 114 208 100 240 205M299 114 271 100" fill="none" />
        <path className="atlas-glint" fill="white" stroke="none" d="M188 24 191 52 220 55 191 58 188 86 185 58 156 55 185 52Z" />
      </g>
    </svg>
  );
}

function SceneArt({ scene }) {
  if (scene === 0) return <AtlasArt />;
  if (scene === 1) return (
    <div className="atlas-sources">
      {["EDB", "NGJA", "Customs"].map((name) => <span key={name}>{name}<i /><i /><i /></span>)}
    </div>
  );
  if (scene === 2) return (
    <div className="atlas-search">
      <span>TF-IDF</span><span>FastEmbed</span><b>MiniLM</b>
    </div>
  );
  return (
    <div className="atlas-answer">
      <small>ANSWER / SOURCES</small>
      <i /><i /><i />
      <span>[1] EDB · Gem Export Procedure ↗</span>
    </div>
  );
}

function FilmDialog({ onClose }) {
  const dialog = useRef(null);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    dialog.current.showModal();
    const pauseWhenHidden = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);

  const advance = () => {
    if (scene < scenes.length - 1) setScene(scene + 1);
    else {
      setEnded(true);
      setPlaying(false);
    }
  };

  return (
    <dialog className="atlas-film" ref={dialog} aria-label="Lanka Gem Atlas project film"
      onClose={onClose} onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
      <div className={playing ? "film-player" : "film-player paused"}>
        <header>
          <span>TH / PROJECT FILM &nbsp; 0{scene + 1} / 04</span>
          <button type="button" aria-label="Close film" onClick={() => dialog.current.close()}>×</button>
        </header>
        <div className="film-shot" key={scene}>
          <div className="film-art" aria-hidden="true"><SceneArt scene={scene} /></div>
          <div className="film-caption">
            <h2>{scenes[scene][0]}</h2>
            <p>{scenes[scene][1]}</p>
          </div>
        </div>
        <div className="film-timeline" aria-label="Scenes">
          {scenes.map(([title], index) => (
            <button type="button" key={title} aria-label={title} aria-current={scene === index ? "step" : undefined}
              onClick={() => { setScene(index); setEnded(false); }}>
              {scene === index && !ended ? <i onAnimationEnd={advance} /> : index < scene || ended ? <i className="played" /> : null}
            </button>
          ))}
        </div>
        <footer>
          <button type="button" onClick={() => {
            if (ended) { setScene(0); setEnded(false); }
            setPlaying(!playing);
          }}>{ended ? "Replay" : playing ? "Pause" : "Play"}</button>
          <a href={atlas.repo} target="_blank" rel="noreferrer">View on GitHub ↗</a>
        </footer>
      </div>
    </dialog>
  );
}

export function AtlasFilm({ teaser = false }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="atlas-trigger" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <circle cx="19" cy="19" r="18" fill="#11284a" stroke="#72d9ff" />
          <path d="M16 12.5 26 19 16 25.5Z" fill="#aff5ff" />
        </svg>
        <span>{teaser && <b>{atlas.title}</b>}Play project film · 0:20</span>
      </button>
      {open && createPortal(<FilmDialog onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}
