"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { AboutPanel } from "./AboutPanel";
import { ContactPanel } from "./ContactPanel";
import { DefaultPlusSignature } from "./DefaultPlusSignature";
import { ObsidianPrismCanvas } from "./ObsidianPrismCanvas";
import { ProjectModal } from "./ProjectModal";
import { WorksPanel } from "./WorksPanel";

type SpatialView = "home" | "works" | "about" | "contact";

const NAV_ITEMS: { id: SpatialView; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "works", label: "Works" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function parseHashState(hash: string): {
  view: SpatialView;
  project: ProjectItem | null;
} {
  const clean = hash.replace(/^#/, "").trim().toLowerCase();
  if (!clean || clean === "home") {
    return { view: "home", project: null };
  }
  if (clean.startsWith("works/") || clean.startsWith("projects/")) {
    const slug = clean.split("/")[1];
    const found = PROJECTS.find((p) => p.id.toLowerCase() === slug) ?? null;
    return { view: "works", project: found };
  }
  if (clean === "works" || clean === "projects") {
    return { view: "works", project: null };
  }
  if (clean === "about") return { view: "about", project: null };
  if (clean === "contact") return { view: "contact", project: null };
  return { view: "home", project: null };
}

export function SpatialPortfolio() {
  const [view, setView] = useState<SpatialView>("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [paused3D, setPaused3D] = useState(false);
  const [seoulTime, setSeoulTime] = useState("");
  const touchStartYRef = useRef<number | null>(null);
  const lastTransitionAtRef = useRef(0);
  const lastInnerScrollAtRef = useRef(0);
  const prefersReduced = useReducedMotion();

  const syncHash = useCallback((nextHash: string) => {
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  }, []);

  useEffect(() => {
    const applyHash = () => {
      const parsed = parseHashState(window.location.hash);
      setView(parsed.view);
      setSelectedProject(parsed.project);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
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

  const handleSetView = useCallback(
    (nextView: SpatialView) => {
      lastTransitionAtRef.current = Date.now();
      setView(nextView);
      setSelectedProject(null);
      syncHash(`#${nextView}`);
    },
    [syncHash]
  );

  const handleSelectProject = useCallback(
    (project: ProjectItem) => {
      setView("works");
      setSelectedProject(project);
      syncHash(`#works/${project.id}`);
    },
    [syncHash]
  );

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    syncHash(`#${view}`);
  }, [syncHash, view]);

  const handleNavigateModal = useCallback(
    (direction: "prev" | "next") => {
      setSelectedProject((current) => {
        if (!current) return null;
        const idx = PROJECTS.findIndex((p) => p.id === current.id);
        if (idx === -1) return null;
        const nextIdx =
          direction === "next"
            ? (idx + 1) % PROJECTS.length
            : (idx - 1 + PROJECTS.length) % PROJECTS.length;
        const nextProject = PROJECTS[nextIdx];
        if (nextProject) {
          syncHash(`#works/${nextProject.id}`);
        }
        return nextProject ?? null;
      });
    },
    [syncHash]
  );

  // Bidirectional natural wheel / swipe navigation:
  // - Home: wheel down / swipe up -> Works
  // - Works / About / Contact (at top of inner scroll): wheel up / swipe down -> Home
  useEffect(() => {
    if (selectedProject !== null) return;

    const isInnerScrollAtTop = () => {
      const scrollers = document.querySelectorAll<HTMLElement>(".obsidian-scroll");
      for (const el of scrollers) {
        if (el.scrollTop > 1) return false;
      }
      return true;
    };

    const handleInnerScroll = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.classList?.contains("obsidian-scroll")) {
        lastInnerScrollAtRef.current = Date.now();
      }
    };

    const handleWheel = (event: WheelEvent) => {
      const now = Date.now();
      if (now - lastTransitionAtRef.current < 450) return;

      if (view === "home") {
        if (event.deltaY > 28) {
          handleSetView("works");
        }
        return;
      }

      if (
        event.deltaY < -36 &&
        now - lastInnerScrollAtRef.current > 300 &&
        isInnerScrollAtTop()
      ) {
        handleSetView("home");
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 1) {
        touchStartYRef.current = event.touches[0].clientY;
      }
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (touchStartYRef.current === null || event.changedTouches.length !== 1) {
        touchStartYRef.current = null;
        return;
      }
      const dy = touchStartYRef.current - event.changedTouches[0].clientY;
      touchStartYRef.current = null;

      const now = Date.now();
      if (now - lastTransitionAtRef.current < 450) return;

      if (view === "home") {
        if (dy > 52) {
          handleSetView("works");
        }
      } else if (
        dy < -60 &&
        now - lastInnerScrollAtRef.current > 300 &&
        isInnerScrollAtTop()
      ) {
        handleSetView("home");
      }
    };

    window.addEventListener("scroll", handleInnerScroll, true);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleInnerScroll, true);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [view, selectedProject, handleSetView]);

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-obsidian text-ink">
      {/* Persistent Full-Viewport 3D Obsidian Glass Prism */}
      <ObsidianPrismCanvas
        dimmed={view !== "home" || selectedProject !== null}
        shiftedLeft={view !== "home"}
        paused={paused3D}
        interactive={view === "home" && selectedProject === null}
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

      {/* 1. NAVIGATION: Clean Horizontal Top Row on Mobile, Iconic Vertical Left Rail on Desktop */}
      <nav
        aria-label="탐색"
        className="fixed inset-x-4 top-4 z-30 flex select-none items-center justify-between border border-ink/12 bg-obsidian/74 px-3.5 py-2.5 backdrop-blur-md sm:inset-x-auto sm:left-8 sm:top-8 sm:flex-col sm:items-start sm:gap-2.5 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none"
      >
        <div className="flex items-center gap-3.5 sm:flex-col sm:items-start sm:gap-2.5">
          {NAV_ITEMS.map((item) => {
            const isActive = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSetView(item.id)}
                className={`cursor-pointer text-left text-[13px] transition-all duration-300 sm:border-l-2 sm:py-0.5 sm:pl-3 sm:text-[14px] ${
                  isActive
                    ? "font-semibold text-ink sm:border-accent"
                    : "font-normal text-ink/55 hover:text-ink sm:border-transparent"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <a
          href={SITE_CONFIG.archiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[10.5px] text-ink-muted transition-colors hover:text-ink sm:mt-1 sm:border-t sm:border-ink/14 sm:pl-3 sm:pt-2.5 sm:text-[11px]"
        >
          <span>Archive</span>
          <ArrowUpRight className="h-3 w-3 stroke-[1.7]" aria-hidden="true" />
        </a>
      </nav>

      {/* 2. TOP-RIGHT: Minimal Status Metadata (Desktop) */}
      <div className="fixed right-8 top-8 z-30 hidden select-none text-right font-mono text-[11.5px] leading-[1.6] sm:block">
        {view === "home" ? (
          <>
            <p className="text-ink">Web · UI · AI</p>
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
            className="fixed bottom-28 left-5 z-20 select-none sm:bottom-9 sm:left-1/2 sm:-translate-x-1/2"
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
            initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : 6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-20"
          >
            <WorksPanel
              projects={PROJECTS}
              onSelectProject={handleSelectProject}
            />
          </motion.div>
        ) : null}

        {view === "about" ? (
          <motion.div
            key="about-panel"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : 6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-20"
          >
            <AboutPanel onOpenContact={() => handleSetView("contact")} />
          </motion.div>
        ) : null}

        {view === "contact" ? (
          <motion.div
            key="contact-panel"
            initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : 6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-20"
          >
            <ContactPanel />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* 3. BOTTOM-LEFT: Brand Signature (Hidden on mobile when panels are open to prevent overlap) */}
      <div
        className={`pointer-events-none fixed bottom-5 left-5 z-20 max-w-[320px] select-none transition-opacity duration-200 sm:bottom-8 sm:left-8 sm:max-w-[440px] ${
          view === "home" ? "opacity-100" : "opacity-0 sm:opacity-100"
        }`}
      >
        <h1 className="text-[32px] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[52px] lg:text-[64px]">
          DEFAULT_PLUS
        </h1>
        <p className="mt-2.5 text-[12.5px] leading-[1.6] text-ink-secondary sm:text-[14px]">
          {SITE_CONFIG.tagline}
        </p>
      </div>

      {/* 4. BOTTOM-RIGHT: Default_Plus Minimal Script Signature + Quiet 3D Pause Control */}
      <div
        className={`fixed bottom-5 right-5 z-20 flex select-none flex-col items-end gap-2 transition-opacity duration-200 sm:bottom-8 sm:right-8 ${
          view === "home" ? "opacity-100" : "pointer-events-none opacity-0 sm:pointer-events-auto sm:opacity-100"
        }`}
      >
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
        onClose={handleCloseModal}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
