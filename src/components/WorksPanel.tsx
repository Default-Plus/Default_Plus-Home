"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { EditorialPlate } from "./EditorialPlate";

interface WorksPanelProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

// Balanced alternating editorial rhythm across all 7 projects (zero 3-col grid)
const GRID_LAYOUT_CLASSES: string[] = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-16",
  "lg:col-span-5 lg:mt-14",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-16",
  "lg:col-span-8 lg:col-start-3",
];

export function WorksPanel({ projects, onSelectProject }: WorksPanelProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative z-20 mx-auto w-full max-w-[1280px] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      {/* Hairline Section Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink/14 pt-6">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            01 / Selected Works
          </span>
          <h2 id="works-heading" className="sr-only">
            Selected Works
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          {String(projects.length).padStart(2, "0")} Projects · 2025—2026
        </span>
      </div>

      {/* Editorial Asymmetric 12-Column Gallery */}
      <div className="mt-14 grid grid-cols-1 gap-y-16 sm:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
        {projects.map((project, idx) => {
          const isKoreanTitle =
            project.id === "yeobaek" ||
            project.id === "sem" ||
            project.id === "chan";
          const colClass = GRID_LAYOUT_CLASSES[idx] ?? "lg:col-span-6";

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: prefersReduced ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: prefersReduced ? 0.12 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group flex flex-col ${colClass}`}
            >
              {/* Clickable Studio Plate */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <EditorialPlate
                  aspect={project.aspect}
                  label={`${project.title} — ${project.coverCaption}`}
                  imageSrc={project.coverImage}
                  priority={idx < 2}
                />

                {/* Subtle Editorial Hover Label */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 right-3.5 border border-ink/20 bg-obsidian/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100"
                >
                  View Case
                </span>
              </button>

              {/* Minimal Editorial Caption Row */}
              <div className="mt-4 flex flex-col gap-1.5 border-t border-ink/12 pt-3.5">
                <div className="flex items-baseline justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex min-w-0 cursor-pointer items-baseline gap-2.5 text-left transition-colors hover:text-accent"
                  >
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-accent">
                      {project.index}
                    </span>
                    <h3
                      className={`truncate text-[20px] tracking-[-0.025em] text-ink sm:text-[23px] ${
                        isKoreanTitle
                          ? "font-serif-kr font-normal"
                          : "font-semibold"
                      }`}
                    >
                      {project.title}
                      {isKoreanTitle ? (
                        <span className="ml-2 font-display-en text-[0.92em] font-normal italic text-ink-secondary">
                          {project.titleEn}
                        </span>
                      ) : null}
                    </h3>
                  </button>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
                    >
                      <span>{project.demoLabel}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 stroke-[1.8]"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pl-7">
                  <p className="text-[13.5px] leading-[1.6] text-ink-secondary">
                    {project.summary}
                  </p>
                  <span className="font-mono text-[10.5px] text-ink-muted">
                    {project.shipFormat.split("·")[0]?.trim()} · {project.year}
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
