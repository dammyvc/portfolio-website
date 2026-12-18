"use client";

import { useState } from "react";
import Chip from "@/components/Chip";
import { projects, type Track } from "@/lib/projects";

const filters: ("All" | Track)[] = ["All", "DBA", "Data", "AI"];

export default function ProjectGrid() {
  const [filter, setFilter] = useState<"All" | Track>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.track === filter);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f}>
            <Chip active={filter === f}>{f}</Chip>
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="h-28 bg-navy p-6 font-mono text-sm text-sun">// {p.track}</div>
            <div className="flex flex-col gap-3 p-7">
              <h3 className="text-2xl font-bold">{p.title}</h3>
              <p className="leading-relaxed text-muted">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <a href={p.href} className="font-bold text-brand">
                Case study ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
