"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import type { ProjectItem, ProjectScreen } from "@/data/projects";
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
  const [lightboxScreen, setLightboxScreen] = useState<ProjectScreen | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (lightboxScreen) {
          setLightboxScreen(null);
        } else {
          onClose();
        }
        return;
      }
      if (lightboxScreen) return;
      if (event.key === "ArrowLeft") onNavigate("prev");
      if (event.key === "ArrowRight") onNavigate("next");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, lightboxScreen, onClose, onNavigate]);

  useEffect(() => {
    setLightboxScreen(null);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  const isKoreanTitle =
    project?.id === "yeobaek" ||
    project?.id === "sem" ||
    project?.id === "chan";

  return (
    <>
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
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, scale: 0.985 }
              }
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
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
              className="relative z-10 flex max-h-[90dvh] w-full max-w-[780px] flex-col overflow-hidden border border-ink/15 bg-surface/96 text-ink backdrop-blur-xl"
            >
              {/* Header */}
              <div className="flex h-13 shrink-0 items-center justify-between border-b border-ink/12 px-5 sm:h-14 sm:px-7">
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

              {/* Continuous Scroll Body */}
              <div
                ref={scrollRef}
                className="obsidian-scroll select-text flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
              >
                <header className="border-b border-ink/12 pb-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                    <span className="border border-accent/35 px-2.5 py-0.5 text-accent">
                      {project.role}
                    </span>
                    <span className="border border-ink/15 px-2.5 py-0.5 text-ink-secondary">
                      {project.shipFormat}
                    </span>
                    <span className="ml-auto text-ink-muted">
                      {project.year}
                    </span>
                  </div>

                  <h2
                    id="case-modal-title"
                    className={`mt-4 text-[clamp(1.65rem,3.4vw,2.45rem)] leading-[1.16] tracking-[-0.03em] text-ink ${
                      isKoreanTitle
                        ? "font-serif-kr font-normal"
                        : "font-semibold"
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

                {/* 02. Screens — Continuous Scroll Gallery + Click-to-Zoom Lightbox */}
                <section className="border-b border-ink/12 py-6">
                  <div className="mb-5 flex items-baseline justify-between">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                      02 · Screens
                    </p>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {String(project.screens.length).padStart(2, "0")} Views ·
                      Click to Zoom
                    </span>
                  </div>

                  <div className="space-y-8">
                    {project.screens.map((scr) => (
                      <figure key={scr.figure}>
                        <button
                          type="button"
                          onClick={() => setLightboxScreen(scr)}
                          aria-label={`${scr.title} 크게 보기`}
                          className="group relative block w-full cursor-zoom-in text-left"
                        >
                          <EditorialPlate
                            aspect={scr.aspect}
                            label={`${project.title} — ${scr.title}`}
                            imageSrc={scr.imageSrc}
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-ink/20 bg-obsidian/80 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
                          >
                            <Maximize2 className="h-3 w-3 stroke-[1.8]" />
                            <span>Zoom</span>
                          </span>
                        </button>
                        <figcaption className="mt-2.5 flex flex-col gap-1 border-t border-ink/10 pt-2.5 sm:flex-row sm:items-baseline sm:gap-3">
                          <span className="shrink-0 font-mono text-[10.5px] text-accent">
                            {scr.figure}
                          </span>
                          <span className="text-[13px] font-medium text-ink">
                            {scr.title}
                          </span>
                          <span className="text-[12.5px] text-ink-secondary">
                            — {scr.caption}
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </section>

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
              <div className="flex shrink-0 flex-col gap-2.5 border-t border-ink/12 bg-obsidian/85 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-obsidian transition-opacity hover:opacity-85"
                  >
                    <span>{project.demoLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 stroke-[2]"
                      aria-hidden="true"
                    />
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
                  <ArrowUpRight
                    className="h-3 w-3 stroke-[1.7]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Fullscreen Lightbox Zoom Overlay */}
      <AnimatePresence>
        {project && lightboxScreen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.18 }}
            onClick={() => setLightboxScreen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxScreen.title} 원본 이미지`}
            className="fixed inset-0 z-[70] flex cursor-zoom-out flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxScreen(null)}
              className="fixed right-5 top-5 inline-flex cursor-pointer items-center gap-1.5 border border-ink/18 bg-obsidian/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent sm:right-8 sm:top-6"
            >
              <span>Close</span>
              <X className="h-3.5 w-3.5 stroke-[1.8]" />
            </button>

            <div
              className="relative aspect-[16/10] w-full max-w-[1200px] overflow-hidden border border-ink/16 bg-obsidian shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxScreen.imageSrc}
                alt={`${project.title} — ${lightboxScreen.title}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <p className="mt-4 text-center font-mono text-[11.5px] text-ink-secondary">
              <span className="text-accent">{lightboxScreen.figure}</span> ·{" "}
              <span className="text-ink">{lightboxScreen.title}</span> —{" "}
              {lightboxScreen.caption}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
