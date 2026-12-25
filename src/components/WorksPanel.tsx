"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { EditorialPlate } from "./EditorialPlate";

interface WorksPanelProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function WorksPanel({ projects, onSelectProject }: WorksPanelProps) {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const activeProject = projects[hoveredIdx] ?? projects[0];

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-end px-4 pb-24 pt-24 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12">
      {/* Left Floating Preview Card (Desktop) */}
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
            <EditorialPlate
              theme={activeProject.plateTheme}
              aspect="16/10"
              plateCode={`PLATE ${activeProject.index}`}
              label={activeProject.coverCaption}
              shipTag={activeProject.shipFormat.split("·")[0]?.trim()}
              imageSrc={activeProject.coverImage}
              compact
            />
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
      <div className="pointer-events-auto flex max-h-[64dvh] w-full max-w-[580px] flex-col border border-ink/14 bg-obsidian/72 backdrop-blur-md sm:max-h-[68dvh]">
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
                  className={`block w-full cursor-pointer px-5 py-4 text-left transition-colors sm:px-6 sm:py-5 ${
                    isHovered ? "bg-ink/[0.06]" : "hover:bg-ink/[0.04]"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-[11.5px] tabular-nums ${
                          isHovered ? "text-accent" : "text-ink-muted"
                        }`}
                      >
                        {project.index}
                      </span>
                      <span
                        className={`text-[19px] tracking-[-0.025em] text-ink sm:text-[22px] ${
                          isKoreanTitle
                            ? "font-serif-kr font-normal"
                            : "font-semibold"
                        }`}
                      >
                        {project.title}
                      </span>
                      {isKoreanTitle ? (
                        <span className="font-display-en text-[18px] italic text-ink-secondary">
                          {project.titleEn}
                        </span>
                      ) : null}
                    </div>

                    <span className="font-mono text-[10.5px] text-ink-muted">
                      {project.shipFormat.split("·")[0]?.trim()}
                    </span>
                  </div>

                  <p className="mt-1.5 pl-7 text-[13px] leading-[1.6] text-ink-secondary sm:text-[13.5px]">
                    {project.summary}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
