"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { DefaultPlusSignature } from "./DefaultPlusSignature";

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
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-20 mx-auto w-full max-w-[1280px] scroll-mt-24 px-5 pb-14 pt-20 sm:px-8 sm:pb-16 sm:pt-28 lg:px-12"
    >
      <div className="border-t border-ink/14 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Left: CONTACT + ALWAYS ANYWHERE */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              03 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 text-[38px] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-ink sm:text-[52px]"
            >
              ALWAYS
              <br />
              ANYWHERE
            </h2>
          </div>

          {/* Right: EMAIL + GITHUB / DISCORD */}
          <div className="space-y-7 lg:col-span-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Email
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[22px] font-bold tracking-[-0.025em] text-ink transition-colors hover:text-accent sm:text-[28px]"
                >
                  {SITE_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={() => copyText(SITE_CONFIG.email, "email")}
                  className="cursor-pointer border border-ink/22 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                >
                  {copiedTarget === "email" ? "COPIED" : "COPY"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-ink/12 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  GitHub
                </p>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-mono text-[12.5px] font-semibold tracking-[0.04em] text-ink transition-colors hover:text-accent"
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
                  <span className="font-mono text-[12.5px] font-semibold tracking-[0.04em] text-ink">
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

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Archive
                </p>
                <a
                  href={SITE_CONFIG.archiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-mono text-[12px] text-ink-secondary transition-colors hover:text-ink"
                >
                  <span>default-plus.vercel.app</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.7]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Footer */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-6 font-mono text-[10.5px] tracking-[0.14em] text-ink-muted">
          <span>{SITE_CONFIG.location}</span>
          <DefaultPlusSignature className="text-ink/75" />
          <span>© {SITE_CONFIG.year} DEFAULT_PLUS</span>
        </div>
      </div>
    </footer>
  );
}
