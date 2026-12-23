import { useState } from "react";
import "./Floatingparticles.css";

// Flying geometric shapes
const shapes = ["▲", "◆", "●", "■", "✦", "⬡", "⬢"];

function generateObjects(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    shape: shapes[Math.floor(Math.random() * shapes.length)],
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 14 + 8,
    opacity: Math.random() * 0.15 + 0.03,
    duration: Math.random() * 15 + 8,
    delay: Math.random() * 10,
    color: ["#63b3ed", "#9f7aea", "#68d391", "#f6ad55"][Math.floor(Math.random() * 4)],
    drift: Math.random() * 60 - 30,
    alt: Math.random() > 0.5,
  }));
}

export default function FloatingParticles() {
  const [objects] = useState(() => generateObjects(10));


  return (
    <div className="particles-container" aria-hidden="true">
      <div className="sky-grid" />
      <div className="aurora-field">
        <span className="aurora aurora-cyan" />
        <span className="aurora aurora-violet" />
        <span className="aurora aurora-green" />
      </div>
      <div className="signal-lanes">
        {Array.from({ length: 4 }, (_, index) => <span key={index} />)}
      </div>
      {objects.map((obj) => (
        <div
          key={obj.id}
          className={`flying-obj ${obj.alt ? "alt" : ""}`}
          style={{
            left: `${obj.x}%`,
            top: `${obj.y}%`,
            fontSize: `${obj.size}px`,
            opacity: obj.opacity,
            color: obj.color,
            animationDuration: `${obj.duration}s`,
            animationDelay: `-${obj.delay}s`,
            "--drift": `${obj.drift}px`,
          }}
        >
          {obj.shape}
        </div>
      ))}
      <div className="noise-overlay" />
    </div>
  );
}
