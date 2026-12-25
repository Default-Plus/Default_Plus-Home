"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { EditorialPlate } from "./EditorialPlate";

interface ProjectModalProps {
  project: ProjectItem | null;
  totalCount: number;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
}

export function ProjectModal({
  project,
  totalCount,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNavigate("prev");
      if (event.key === "ArrowRight") onNavigate("next");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose, onNavigate]);

  useEffect(() => {
    setActiveScreenIdx(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  const isKoreanTitle =
    project?.id === "yeobaek" ||
    project?.id === "sem" ||
    project?.id === "chan";

  const activeScreen =
    project?.screens[activeScreenIdx] ?? project?.screens[0] ?? null;

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.985 }
            }
            animate={
              prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.985 }
            }
            transition={{
              duration: prefersReduced ? 0.14 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-[740px] flex-col overflow-hidden border border-ink/15 bg-surface/95 text-ink backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-ink/12 px-5 sm:px-7">
              <div className="flex items-center gap-3.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {project.index} / {String(totalCount).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-1 border-l border-ink/12 pl-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate("prev")}
                    aria-label="이전 프로젝트"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-ink-secondary transition-colors hover:bg-ink/10 hover:text-ink"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 stroke-[1.7]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("next")}
                    aria-label="다음 프로젝트"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-ink-secondary transition-colors hover:bg-ink/10 hover:text-ink"
                  >
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.7]" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary transition-colors hover:text-ink"
              >
                <span>Close</span>
                <X className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div
              ref={scrollRef}
              className="obsidian-scroll flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-8"
            >
              <header className="border-b border-ink/12 pb-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                  <span className="border border-accent/35 px-2.5 py-0.5 text-accent">
                    {project.role}
                  </span>
                  <span className="border border-ink/15 px-2.5 py-0.5 text-ink-secondary">
                    {project.shipFormat}
                  </span>
                  <span className="ml-auto text-ink-muted">{project.year}</span>
                </div>

                <h2
                  id="case-modal-title"
                  className={`mt-4 text-[clamp(1.75rem,3.4vw,2.45rem)] leading-[1.16] tracking-[-0.03em] text-ink ${
                    isKoreanTitle ? "font-serif-kr font-normal" : "font-semibold"
                  }`}
                >
                  {project.title}
                  {isKoreanTitle ? (
                    <span className="ml-2.5 font-display-en text-[1.02em] font-normal italic text-ink-secondary">
                      ({project.titleEn})
                    </span>
                  ) : null}
                </h2>

                <p className="mt-2 text-[14.5px] text-ink-secondary">
                  {project.summary}
                </p>
              </header>

              {/* 01. Overview */}
              <section className="border-b border-ink/12 py-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                  01 · Overview
                </p>
                <p className="mt-3 text-[14.5px] leading-[1.8] text-ink/90">
                  {project.problem}
                </p>
              </section>

              {/* 02. Screens — Clean Single-Frame Tabbed Viewer */}
              {activeScreen ? (
                <section className="border-b border-ink/12 py-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                      02 · Screens
                    </p>

                    {project.screens.length > 1 ? (
                      <div
                        role="tablist"
                        aria-label="화면 전환"
                        className="inline-flex border border-ink/18 font-mono text-[10.5px]"
                      >
                        {project.screens.map((scr, idx) => {
                          const isSelected = idx === activeScreenIdx;
                          return (
                            <button
                              key={scr.figure}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => setActiveScreenIdx(idx)}
                              className={`cursor-pointer px-2.5 py-1 transition-colors ${
                                idx > 0 ? "border-l border-ink/18" : ""
                              } ${
                                isSelected
                                  ? "bg-accent font-semibold text-obsidian"
                                  : "text-ink-secondary hover:text-ink"
                              }`}
                            >
                              {scr.figure}
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>

                  <figure>
                    <EditorialPlate
                      theme={project.plateTheme}
                      aspect={activeScreen.aspect}
                      plateCode={`${project.index}-${activeScreen.variant}`}
                      label={activeScreen.title}
                      shipTag={project.shipFormat.split("·")[0]?.trim()}
                      imageSrc={activeScreen.imageSrc}
                      variant={activeScreen.variant}
                    />
                    <figcaption className="mt-2.5 flex flex-col gap-1 border-t border-ink/10 pt-2.5 sm:flex-row sm:items-baseline sm:gap-3">
                      <span className="shrink-0 font-mono text-[10.5px] text-accent">
                        {activeScreen.figure}
                      </span>
                      <span className="text-[13px] font-medium text-ink">
                        {activeScreen.title}
                      </span>
                      <span className="text-[12.5px] text-ink-secondary">
                        — {activeScreen.caption}
                      </span>
                    </figcaption>
                  </figure>
                </section>
              ) : null}

              {/* 03. Role */}
              <section className="pt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                  03 · Role
                </p>
                <ul className="mt-3.5 divide-y divide-ink/10 border-t border-b border-ink/10">
                  {project.contributions.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 py-3 text-[13.5px] leading-[1.65] text-ink/90"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] text-accent">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Footer */}
            <div className="flex shrink-0 flex-col gap-3 border-t border-ink/12 bg-obsidian/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-obsidian transition-opacity hover:opacity-85"
                >
                  <span>{project.demoLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center justify-center border border-ink/20 px-5 py-2.5 font-mono text-[12px] text-ink-secondary">
                  Coming Soon
                </span>
              )}

              <a
                href={project.archiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 self-start font-mono text-[11px] text-ink-secondary underline-offset-4 transition-colors hover:text-ink hover:underline sm:self-auto"
              >
                <span>Technical Archive</span>
                <ArrowUpRight className="h-3 w-3 stroke-[1.7]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
