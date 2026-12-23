import { useId } from "react";
import { AtlasArt } from "./Atlas";

function Illustration({ type, paint }) {
  switch (type) {
    case "solar":
      return (
        <>
          <g className="shot-rise">
            <circle cx="287" cy="75" r="39" fill={paint} />
            {Array.from({ length: 12 }, (_, n) => <path key={n} d="M287 25v-12" transform={`rotate(${n * 30} 287 75)`} />)}
          </g>
          <path d="M80 173h280M181 173l22-41m54 41-22-41" />
          <g transform="translate(144 72) skewX(-22)">
            <rect width="192" height="80" rx="4" fill="#102e59" />
            <path d="M4 3h184v74H4Z" fill={paint} opacity=".32" />
            <path d="M48 0v80m48-80v80m48-80v80M0 27h192M0 53h192" stroke="#b6eaff" />
          </g>
        </>
      );
    case "churn":
      return (
        <>
          <path d="M100 60 220 104 100 150M340 60 220 104 340 150" strokeDasharray="4 7" />
          {[[100,60],[100,150],[340,60],[340,150]].map(([x,y]) => (
            <g key={x + "-" + y} transform={`translate(${x} ${y})`}>
              <circle r="21" fill="#102747" /><circle cy="-5" r="6" /><path d="M-11 10q11-16 22 0" />
            </g>
          ))}
          <circle cx="220" cy="104" r="62" fill="#0b203b" />
          <circle className="shot-draw" cx="220" cy="104" r="61" strokeWidth="6" pathLength="1" />
          <circle cx="220" cy="87" r="17" fill={paint} />
          <path d="M185 135q35-51 70 0Z" fill={paint} />
        </>
      );
    case "retail":
      return (
        <>
          <path d="M89 35v130h262" opacity=".5" />
          {[29,61,47,80,65,99].map((height, i) => (
            <rect key={i} className="shot-bar" x={109+i*40} y={164-height} width="22" height={height}
              rx="3" fill={paint} stroke="none" style={{ animationDelay: i * .1 + "s" }} />
          ))}
          <path className="shot-draw" d="m119 109 40-33 40 14 40-35 40 14 43-42" stroke="#e1fff6" strokeWidth="3" pathLength="1" />
          <path d="M305 27h17v17" stroke="#e1fff6" strokeWidth="3" />
        </>
      );
    case "nlp":
      return (
        <>
          <path d="M112 30h176q14 0 14 14v64q0 14-14 14H163l-38 31v-31h-13q-14 0-14-14V44q0-14 14-14Z" fill="#251f51" />
          <path d="M127 60h142M127 80h80M127 99h56" strokeWidth="6" strokeLinecap="round" />
          <g className="shot-rise">
            <path d="M221 87h107q14 0 14 14v43q0 14-14 14h-6v24l-33-24h-68q-14 0-14-14v-43q0-14 14-14Z" fill={paint} />
            <path d="M263 107h30l-5 11 5 10h-30m0-21v34" stroke="#091632" strokeWidth="4" />
          </g>
        </>
      );
    case "vision":
      return (
        <>
          <path d="M128 66V27h39m106 0h39v39m0 68v39h-39m-106 0h-39v-39" strokeWidth="4" />
          <path d="M220 33q57 0 53 63t-53 71q-49-8-53-71t53-63Z" fill="#381e3b" />
          <path d="m183 81 14-6 12 6m22 0 12-6 14 6M220 91l-5 21h10m-24 14q19 16 38 0" strokeWidth="3" />
          <circle cx="198" cy="92" r="4" fill="currentColor" /><circle cx="242" cy="92" r="4" fill="currentColor" />
          <path className="shot-scan" d="M120 50h200" strokeWidth="3" stroke="#ffc7e1" />
        </>
      );
    case "mobile":
      return (
        <>
          <rect x="170" y="10" width="100" height="180" rx="17" fill="#0e2041" strokeWidth="3" />
          <path d="M205 21h30m-35 157h40" strokeWidth="4" strokeLinecap="round" />
          <g className="shot-rise">
            <rect x="130" y="46" width="148" height="49" rx="9" fill="#143564" />
            <rect x="162" y="105" width="148" height="49" rx="9" fill="#113267" />
            <path d="M147 57h17l7 7v20h-24ZM181 116h23v27h-23Z" fill={paint} />
            <path d="M185 64h74m-74 13h47m-14 47h76m-76 13h50" strokeWidth="4" strokeLinecap="round" />
          </g>
        </>
      );
  }
}

function Cover({ type }) {
  const id = useId();
  if (type === "atlas") return <AtlasArt />;
  return (
    <svg className="shot-cover" viewBox="0 0 440 200" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round">
      <defs>
        <linearGradient id={id} x2=".35" y2="1">
          <stop stopColor="#e4faff" /><stop offset=".45" stopColor="currentColor" /><stop offset="1" stopColor="#4642b8" />
        </linearGradient>
      </defs>
      <ellipse cx="220" cy="100" rx="181" ry="79" strokeDasharray="2 8" opacity=".35" />
      <path d="M18 100h46m312 0h46" opacity=".6" />
      <Illustration type={type} paint={`url(#${id})`} />
    </svg>
  );
}

export default function WalkthroughArt({ type, scene }) {
  if (scene.sources) return (
    <div className="shot-sources">
      {scene.sources.map(name => <span key={name}>{name}<i /><i /><i /></span>)}
    </div>
  );
  if (scene.flow) return (
    <div className="shot-flow">
      <span>{scene.flow[0]}</span><span>{scene.flow[1]}</span><b>{scene.flow[2]}</b>
    </div>
  );
  if (scene.result) return (
    <div className="shot-result">
      <small>{scene.result[0]}</small>
      <i /><i /><i />
      <span>{scene.result[1]}</span>
    </div>
  );
  return <Cover type={type} />;
}
