import { useId } from "react";
import "./Atlas.css";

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
