"use client";
import { useState } from "react";
import { wa } from "@/lib/site";

export default function Planner() {
  const [w, setW] = useState(10);
  const [h, setH] = useState(8);
  const doors = Math.max(2, Math.round(w / 1.75));
  const W = w * 40, H = h * 40, d = W / doors, x = (600 - W) / 2, y = 400 - H;
  return (
    <div className="planner">
      <svg viewBox="0 0 600 440" role="img" aria-label={`Almira ${w} feet wide, ${h} feet high, ${doors} doors`}>
        <g transform={`translate(${x} ${y})`}>
          <rect width={W} height={H} fill="#5a3320" />
          {Array.from({ length: doors }, (_, i) => (
            <g key={i} transform={`translate(${i * d} 0)`}>
              <rect x="3" y="4" width={d - 6} height={H * 0.24} fill="#96603a" />
              <rect x="3" y={H * 0.24 + 9} width={d - 6} height={H * 0.76 - 14} fill="#a86d42" />
              <rect x={i % 2 ? 9 : d - 13} y={H * 0.52} width="4" height="34" rx="2" fill="#e8bd62" />
            </g>
          ))}
          <path d={`M0 -14H${W}M0 -20V-8M${W} -20V-8`} stroke="currentColor" />
        </g>
        <text x="300" y={y - 22} textAnchor="middle" fill="currentColor">{w} ft</text>
        <path d="M20 400H580" stroke="currentColor" strokeWidth="2" />
        <text x="300" y="428" textAnchor="middle" fill="currentColor">{h} ft high, {doors} doors</text>
      </svg>
      <label>Wall width: {w} ft<input type="range" min="4" max="14" value={w} onChange={(e) => setW(+e.target.value)} /></label>
      <label>Height: {h} ft<input type="range" min="6" max="9" value={h} onChange={(e) => setH(+e.target.value)} /></label>
      <a className="btn" target="_blank" rel="noreferrer" href={wa(`I want a full-wall almira about ${w} ft wide and ${h} ft high (${doors} doors). Please arrange a measurement visit.`)}>Send this size on WhatsApp</a>
    </div>
  );
}
