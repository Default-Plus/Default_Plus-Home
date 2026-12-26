"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { EditorialPlate } from "./EditorialPlate";

interface WorksPanelProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function WorksPanel({ projects, onSelectProject }: WorksPanelProps) {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeProject = projects[hoveredIdx] ?? projects[0];

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-end px-4 pb-6 pt-20 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12">
      {/* Left Floating Preview Card (Desktop xl+) */}
      {activeProject ? (
        <div className="pointer-events-auto mr-auto ml-20 hidden w-[390px] flex-col border border-ink/14 bg-obsidian/74 p-4 backdrop-blur-md xl:flex">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
            <span className="text-accent">
              {activeProject.index} / {activeProject.titleEn}
            </span>
            <span className="text-ink-muted">{activeProject.year}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(activeProject)}
            className="group block w-full cursor-pointer text-left"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={{ opacity: prefersReduced ? 1 : 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: prefersReduced ? 1 : 0.35 }}
                transition={{ duration: prefersReduced ? 0 : 0.16 }}
              >
                <EditorialPlate
                  aspect="16/10"
                  label={`${activeProject.title} — ${activeProject.coverCaption}`}
                  imageSrc={activeProject.coverImage}
                  priority={hoveredIdx === 0}
                />
              </motion.div>
            </AnimatePresence>
          </button>

          <div className="mt-3.5 flex items-center justify-between border-t border-ink/12 pt-3 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="cursor-pointer text-ink-secondary transition-colors hover:text-ink"
            >
              Details
            </button>
            {activeProject.demoUrl ? (
              <a
                href={activeProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-75"
              >
                <span>{activeProject.demoLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
              </a>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Right-Aligned Translucent Scrollable Project List */}
      <div className="pointer-events-auto flex max-h-[calc(100dvh-108px)] w-full max-w-[600px] flex-col border border-ink/14 bg-obsidian/76 backdrop-blur-md sm:max-h-[68dvh]">
        <div className="flex shrink-0 items-center justify-between border-b border-ink/12 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span className="text-accent">
            Works · {String(projects.length).padStart(2, "0")}
          </span>
          <span className="text-ink-muted">2025—2026</span>
        </div>

        <ul className="obsidian-scroll divide-y divide-ink/10 overflow-y-auto">
          {projects.map((project, idx) => {
            const isHovered = idx === hoveredIdx;
            const isKoreanTitle =
              project.id === "yeobaek" ||
              project.id === "sem" ||
              project.id === "chan";

            return (
              <li key={project.id}>
                <button
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onClick={() => onSelectProject(project)}
                  className={`flex w-full cursor-pointer items-center gap-4 px-4 py-3.5 text-left transition-colors sm:px-6 sm:py-4.5 ${
                    isHovered ? "bg-ink/[0.06]" : "hover:bg-ink/[0.04]"
                  }`}
                >
                  {/* Responsive Mini Thumbnail for Mobile & <xl Screens */}
                  <div className="w-[96px] shrink-0 sm:w-[120px] xl:hidden">
                    <EditorialPlate
                      aspect="16/10"
                      label={project.title}
                      imageSrc={project.coverImage}
                      priority={idx < 2}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex min-w-0 items-baseline gap-2.5 sm:gap-3">
                        <span
                          className={`shrink-0 font-mono text-[11px] tabular-nums ${
                            isHovered ? "text-accent" : "text-ink-muted"
                          }`}
                        >
                          {project.index}
                        </span>
                        <span
                          className={`truncate text-[17px] tracking-[-0.025em] text-ink sm:text-[21px] ${
                            isKoreanTitle
                              ? "font-serif-kr font-normal"
                              : "font-semibold"
                          }`}
                        >
                          {project.title}
                        </span>
                        {isKoreanTitle ? (
                          <span className="hidden font-display-en text-[17px] italic text-ink-secondary sm:inline">
                            {project.titleEn}
                          </span>
                        ) : null}
                      </div>

                      <span className="hidden shrink-0 font-mono text-[10.5px] text-ink-muted sm:inline">
                        {project.shipFormat.split("·")[0]?.trim()}
                      </span>
                    </div>

                    <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.55] text-ink-secondary sm:mt-1.5 sm:pl-7 sm:text-[13.5px]">
                      {project.summary}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
