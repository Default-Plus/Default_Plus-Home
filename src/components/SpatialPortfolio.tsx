"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { AboutPanel } from "./AboutPanel";
import { ContactPanel } from "./ContactPanel";
import { ObsidianPrismCanvas } from "./ObsidianPrismCanvas";
import { ProjectModal } from "./ProjectModal";
import { WorksPanel } from "./WorksPanel";
import { DefaultPlusSignature } from "./DefaultPlusSignature";

type SpatialView = "home" | "works" | "about" | "contact";

const NAV_ITEMS: { id: SpatialView; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "works", label: "Works" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function parseHashToView(hash: string): SpatialView {
  const clean = hash.replace("#", "").toLowerCase();
  if (clean === "works" || clean === "projects") return "works";
  if (clean === "about") return "about";
  if (clean === "contact") return "contact";
  return "home";
}

export function SpatialPortfolio() {
  const [view, setView] = useState<SpatialView>("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [paused3D, setPaused3D] = useState(false);
  const [seoulTime, setSeoulTime] = useState("");
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setView(parseHashToView(window.location.hash));
    const onHashChange = () => {
      setView(parseHashToView(window.location.hash));
      setSelectedProject(null);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const formatTime = () => {
      try {
        return new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Seoul",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
      } catch {
        return "";
      }
    };
    setSeoulTime(formatTime());
    const timer = window.setInterval(() => setSeoulTime(formatTime()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSetView = useCallback((nextView: SpatialView) => {
    setView(nextView);
    setSelectedProject(null);
    if (window.location.hash !== `#${nextView}`) {
      window.history.replaceState(null, "", `#${nextView}`);
    }
  }, []);

  const handleNavigateModal = useCallback((direction: "prev" | "next") => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PROJECTS.findIndex((p) => p.id === current.id);
      if (idx === -1) return null;
      const nextIdx =
        direction === "next"
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIdx];
    });
  }, []);

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-obsidian text-ink select-none">
      {/* Persistent Full-Viewport 3D Obsidian Glass Prism */}
      <ObsidianPrismCanvas
        dimmed={view !== "home" || selectedProject !== null}
        shiftedLeft={view !== "home"}
        paused={paused3D}
      />

      {/* Corner Radial Contrast Vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 10% 14%, rgba(8,9,12,0.82) 0%, transparent 32%), radial-gradient(circle at 90% 12%, rgba(8,9,12,0.85) 0%, transparent 34%), radial-gradient(circle at 12% 90%, rgba(8,9,12,0.88) 0%, transparent 40%), radial-gradient(circle at 90% 90%, rgba(8,9,12,0.75) 0%, transparent 30%)",
        }}
      />

      {/* 1. TOP-LEFT: Vertical Spatial Navigation */}
      <nav
        aria-label="탐색"
        className="fixed left-5 top-5 z-30 flex flex-col gap-2.5 sm:left-8 sm:top-8"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSetView(item.id)}
              className={`cursor-pointer border-l-2 py-0.5 pl-3 text-left text-[14px] transition-all duration-300 ${
                isActive
                  ? "border-accent font-semibold text-ink"
                  : "border-transparent font-normal text-ink/55 hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}

        <a
          href={SITE_CONFIG.archiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-1 border-t border-ink/14 pl-3 pt-2.5 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink"
        >
          <span>Archive</span>
          <ArrowUpRight className="h-3 w-3 stroke-[1.7]" aria-hidden="true" />
        </a>
      </nav>

      {/* 2. TOP-RIGHT: Minimal Status Metadata */}
      <div className="fixed right-5 top-5 z-30 text-right font-mono text-[11.5px] leading-[1.6] sm:right-8 sm:top-8">
        {view === "home" ? (
          <>
            <p className="text-ink">Web · UI · AI</p>
            <button
              type="button"
              onClick={() => handleSetView("works")}
              className="cursor-pointer text-accent transition-opacity hover:opacity-75"
            >
              여백 · 셈 · 찬 ↗
            </button>
            <p className="tabular-nums text-ink-secondary">
              {seoulTime ? `Seoul ${seoulTime} KST` : "Seoul"}
            </p>
          </>
        ) : (
          <p className="uppercase tracking-[0.18em] text-ink-muted">
            {view === "works"
              ? `Works · ${String(PROJECTS.length).padStart(2, "0")}`
              : view === "about"
                ? "About"
                : "Contact"}
          </p>
        )}
      </div>

      {/* CENTER / RIGHT DYNAMIC PANELS */}
      <AnimatePresence mode="wait">
        {view === "home" ? (
          <motion.div
            key="home-cta"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-28 left-5 z-20 sm:bottom-9 sm:left-1/2 sm:-translate-x-1/2"
          >
            <button
              type="button"
              onClick={() => handleSetView("works")}
              className="group inline-flex cursor-pointer items-center gap-2.5 border border-ink/18 bg-obsidian/70 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink backdrop-blur-md transition-all hover:border-accent hover:text-accent"
            >
              <span>Works ({String(PROJECTS.length).padStart(2, "0")})</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        ) : null}

        {view === "works" ? (
          <motion.div
            key="works-panel"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <WorksPanel
              projects={PROJECTS}
              onSelectProject={(project) => setSelectedProject(project)}
            />
          </motion.div>
        ) : null}

        {view === "about" ? (
          <motion.div
            key="about-panel"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <AboutPanel />
          </motion.div>
        ) : null}

        {view === "contact" ? (
          <motion.div
            key="contact-panel"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ContactPanel />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* 3. BOTTOM-LEFT: Brand Signature */}
      <div className="pointer-events-none fixed bottom-5 left-5 z-20 max-w-[320px] sm:bottom-8 sm:left-8 sm:max-w-[440px]">
        <h1 className="text-[32px] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[52px] lg:text-[64px]">
          DEFAULT_PLUS
        </h1>
        <p className="mt-2.5 text-[12.5px] leading-[1.6] text-ink-secondary sm:text-[14px]">
          {SITE_CONFIG.tagline}
        </p>
      </div>

      {/* 4. BOTTOM-RIGHT: Default_Plus Minimal Script Signature + Quiet 3D Pause Control */}
      <div className="fixed bottom-5 right-5 z-20 flex flex-col items-end gap-2 sm:bottom-8 sm:right-8">
        <DefaultPlusSignature className="hidden text-ink/85 sm:block" />
        <button
          type="button"
          onClick={() => setPaused3D((prev) => !prev)}
          className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
        >
          {paused3D ? "[Resume]" : "[Pause]"}
        </button>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        totalCount={PROJECTS.length}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
