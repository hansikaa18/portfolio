"use client";

import { useState } from "react";

type Project = {
  name: string;
  tag: string;
  description: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  repo?: string;
  demo?: string;
};

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`group flex flex-col rounded-2xl border p-5 transition-all duration-300 ${
        open
          ? "border-accent/60 shadow-[0_4px_24px_-8px_rgba(31,111,92,0.25)]"
          : "border-line hover:-translate-y-0.5 hover:border-accent/50"
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wide text-accent">
          {project.tag}
        </span>
        <span className="font-mono text-[11px] text-muted/60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-2 font-display text-base font-medium text-ink">
        {project.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10px] text-accent-ink"
          >
            {s}
          </span>
        ))}
      </div>

      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "mt-5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 space-y-4 border-t border-line pt-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wide text-accent">
              The problem
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
              {project.problem}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wide text-accent">
              What I did
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
              {project.approach}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wide text-accent">
              Outcome
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
              {project.outcome}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <button
          onClick={() => setOpen((v) => !v)}
          className="focus-ring flex items-center gap-1.5 font-mono text-xs text-ink transition-colors hover:text-accent"
          aria-expanded={open}
        >
          {open ? "Hide case study" : "View case study"}
          <span
            className={`inline-block transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          >
            ↓
          </span>
        </button>
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            Repo ↗
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            Live ↗
          </a>
        )}
      </div>
    </div>
  );
}
