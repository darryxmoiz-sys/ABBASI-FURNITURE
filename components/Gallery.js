"use client";
import { useState } from "react";
import { projects } from "@/lib/site";
import { Photo } from "./ui";

export default function Gallery() {
  const [type, setType] = useState("All");
  return (
    <>
      <div className="chips">
        {["All", "Kitchen", "Almira", "Bed", "Full room"].map((t) => (
          <button key={t} aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>
        ))}
      </div>
      <div className="grid">
        {projects.filter((p) => type === "All" || p.type === type).map((p) => (
          <figure key={p.title}><Photo src={p.img} label={p.title} /><figcaption>{p.title}</figcaption></figure>
        ))}
      </div>
    </>
  );
}
