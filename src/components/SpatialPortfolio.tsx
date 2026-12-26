"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";
import { AboutPanel } from "./AboutPanel";
import { ContactPanel } from "./ContactPanel";
import { DefaultPlusSignature } from "./DefaultPlusSignature";
import { ObsidianPrismCanvas } from "./ObsidianPrismCanvas";
import { ProjectModal } from "./ProjectModal";
import { WorksPanel } from "./WorksPanel";

type ActiveSection = "top" | "works" | "about" | "contact";

const NAV_LINKS: { id: Exclude<ActiveSection, "top">; label: string }[] = [
  { id: "works", label: "Works" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function SpatialPortfolio() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [paused3D, setPaused3D] = useState(false);
  const [seoulTime, setSeoulTime] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<ActiveSection>("top");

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

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 64);

      const worksEl = document.getElementById("works");
      const aboutEl = document.getElementById("about");
      const contactEl = document.getElementById("contact");
      const probe = y + window.innerHeight * 0.35;

      if (contactEl && probe >= contactEl.offsetTop) {
        setActiveSection("contact");
      } else if (aboutEl && probe >= aboutEl.offsetTop) {
        setActiveSection("about");
      } else if (worksEl && probe >= worksEl.offsetTop) {
        setActiveSection("works");
      } else {
        setActiveSection("top");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    <div className="relative min-h-dvh w-full bg-obsidian text-ink">
      {/* Persistent Full-Viewport 3D Obsidian Glass Prism (Scroll-Linked + Hero Drag) */}
      <ObsidianPrismCanvas
        modalOpen={selectedProject !== null}
        paused={paused3D}
      />

      {/* Corner Radial Contrast Vignettes for Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 10% 14%, rgba(8,9,12,0.72) 0%, transparent 32%), radial-gradient(circle at 90% 12%, rgba(8,9,12,0.75) 0%, transparent 34%), radial-gradient(circle at 12% 90%, rgba(8,9,12,0.82) 0%, transparent 40%), radial-gradient(circle at 90% 90%, rgba(8,9,12,0.68) 0%, transparent 30%)",
        }}
      />

      {/* Sticky Minimal Top Navigation Bar */}
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
          scrolled
            ? "border-b border-ink/10 bg-obsidian/78 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-5 sm:h-[72px] sm:px-8 lg:px-12">
          <a
            href="#top"
            className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:text-accent"
          >
            Default_Plus
          </a>

          <nav aria-label="탐색" className="flex items-center gap-5 sm:gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-[13px] transition-colors ${
                    isActive
                      ? "font-semibold text-ink"
                      : "font-normal text-ink/60 hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href={SITE_CONFIG.archiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-l border-ink/14 pl-4 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink sm:pl-5"
            >
              <span>Archive</span>
              <ArrowUpRight className="h-3 w-3 stroke-[1.7]" aria-hidden="true" />
            </a>
          </nav>

          {/* Right Live Clock (Desktop) */}
          <div className="hidden text-right font-mono text-[11px] leading-[1.45] lg:block">
            <p className="text-ink">Web · UI · AI</p>
            <p className="tabular-nums text-ink-secondary">
              {seoulTime ? `Seoul ${seoulTime} KST` : "Seoul"}
            </p>
          </div>
        </div>
      </header>

      {/* Main Continuous Scroll Content */}
      <main id="top" className="relative z-20">
        {/* SECTION 1: HERO (100dvh Spatial Poster Framing over Live 3D Monolith) */}
        <section
          aria-label="소개"
          className="relative mx-auto flex min-h-dvh w-full max-w-[1280px] flex-col justify-end px-5 pb-8 pt-24 sm:px-8 sm:pb-10 lg:px-12"
        >
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            {/* Bottom-Left: Brand Signature */}
            <div className="max-w-[340px] sm:max-w-[460px]">
              <h1 className="text-[36px] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[56px] lg:text-[68px]">
                DEFAULT_PLUS
              </h1>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-secondary sm:text-[15px]">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            {/* Bottom-Center: Natural Scroll Cue */}
            <a
              href="#works"
              className="group inline-flex items-center gap-2 self-start font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary transition-colors hover:text-ink sm:self-end sm:pb-1"
            >
              <span>Scroll · Works ({String(PROJECTS.length).padStart(2, "0")})</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            {/* Bottom-Right: Default_Plus Script Signature + Quiet 3D Pause Control */}
            <div className="hidden flex-col items-end gap-2 sm:flex">
              <DefaultPlusSignature className="text-ink/85" />
              <button
                type="button"
                onClick={() => setPaused3D((prev) => !prev)}
                className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
              >
                {paused3D ? "[Resume]" : "[Pause]"}
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: SELECTED WORKS (7-Project Editorial Scroll Gallery) */}
        <WorksPanel
          projects={PROJECTS}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* SECTION 3: ABOUT / WHAT I DO */}
        <AboutPanel />

        {/* SECTION 4: CONTACT & FOOTER */}
        <ContactPanel />
      </main>

      {/* Continuous-Scroll Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        totalCount={PROJECTS.length}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateModal}
      />
    </div>
  );
}
