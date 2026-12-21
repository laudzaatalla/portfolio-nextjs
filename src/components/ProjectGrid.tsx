"use client";

import { useMemo, useState } from "react";
import { categories, colorOf, projects } from "@/data";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  const [active, setActive] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (!active || p.category === active) &&
        (!q || [p.title, p.description, ...p.tags].join(" ").toLowerCase().includes(q))
    );
  }, [active, query]);

  const chip = (label: string, value: string | null, count: number) => {
    const on = active === value;
    const color = value ? colorOf(value) : "#17263a";
    return (
      <button
        key={label}
        onClick={() => setActive(value)}
        aria-pressed={on}
        className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition ${
          on ? "border-transparent text-white shadow-md" : "border-line bg-paper text-ink-soft hover:border-ink/30 hover:text-ink"
        }`}
        style={on ? { background: color } : undefined}
      >
        {value && <span className="h-2 w-2 rounded-full" style={{ background: on ? "#fff" : color }} />}
        {label}
        <span className={`font-mono text-xs ${on ? "text-white/80" : "text-ink-soft/70"}`}>{count}</span>
      </button>
    );
  };

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {chip("Semua", null, projects.length)}
          {categories.map((c) => chip(c, c, projects.filter((p) => p.category === c).length))}
        </div>
        <label className="relative block lg:w-64">
          <span className="sr-only">Cari proyek</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari: RAG, YOLO, LSTM…"
            className="w-full rounded-full border border-line bg-paper px-4 py-2 text-sm outline-none transition placeholder:text-ink-soft/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
          />
        </label>
      </div>
      {shown.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProjectCard key={p.slug} p={p} index={projects.indexOf(p)} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-line p-10 text-center text-ink-soft">
          Tidak ada proyek yang cocok dengan pencarian ini.
        </p>
      )}
    </div>
  );
}
