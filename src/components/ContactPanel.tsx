"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

type CopyTarget = "email" | "discord" | null;

export function ContactPanel() {
  const [copiedTarget, setCopiedTarget] = useState<CopyTarget>(null);

  const copyText = async (value: string, target: CopyTarget) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = document.createElement("textarea");
      el.value = value;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedTarget(target);
    window.setTimeout(() => {
      setCopiedTarget((current) => (current === target ? null : current));
    }, 1800);
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-end px-4 pb-6 pt-20 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12">
      <div className="pointer-events-auto obsidian-scroll select-text max-h-[calc(100dvh-108px)] w-full max-w-[680px] overflow-y-auto border border-ink/14 bg-obsidian/80 p-6 backdrop-blur-md sm:p-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-end sm:gap-10">
          {/* Left: CONTACT + ALWAYS ANYWHERE */}
          <div className="sm:col-span-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent">
              Contact
            </p>
            <h2 className="mt-4 text-[32px] font-extrabold uppercase leading-[1.02] tracking-[-0.04em] text-ink sm:text-[38px]">
              ALWAYS
              <br />
              ANYWHERE
            </h2>
          </div>

          {/* Right: EMAIL + GITHUB / DISCORD */}
          <div className="space-y-6 sm:col-span-7">
            {/* Email */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Email
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[19px] font-bold tracking-[-0.025em] text-ink transition-colors hover:text-accent sm:text-[22px]"
                >
                  {SITE_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={() => copyText(SITE_CONFIG.email, "email")}
                  className="cursor-pointer border border-ink/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                >
                  {copiedTarget === "email" ? "COPIED" : "COPY"}
                </button>
              </div>
            </div>

            {/* GitHub & Discord 2-Col */}
            <div className="grid grid-cols-2 gap-4 border-t border-ink/12 pt-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  GitHub
                </p>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-mono text-[12px] font-semibold tracking-[0.04em] text-ink transition-colors hover:text-accent"
                >
                  <span>{SITE_CONFIG.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.8]" />
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Discord
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[12px] font-semibold tracking-[0.04em] text-ink">
                    {SITE_CONFIG.discordHandle}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText("default_plus", "discord")}
                    className="cursor-pointer border border-ink/20 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                  >
                    {copiedTarget === "discord" ? "COPIED" : "COPY"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Meta Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 pt-4 font-mono text-[10.5px] tracking-[0.12em] text-ink-muted">
          <span>{SITE_CONFIG.location}</span>
          <a
            href={SITE_CONFIG.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
          >
            <span>ARCHIVE · default-plus.vercel.app</span>
            <ArrowUpRight className="h-3 w-3 stroke-[1.7]" />
          </a>
        </div>
      </div>
    </div>
  );
}
