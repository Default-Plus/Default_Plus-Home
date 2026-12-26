"use client";

import { SERVICES } from "@/data/site";

export function AboutPanel() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-end px-4 pb-24 pt-24 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12">
      <div className="pointer-events-auto obsidian-scroll max-h-[66dvh] w-full max-w-[540px] overflow-y-auto border border-ink/14 bg-obsidian/74 p-6 backdrop-blur-md sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          About · Default_Plus
        </p>

        <p className="mt-4 text-[15px] leading-[1.8] text-ink">
          쓰고, 디자인하고, 코드로 옮깁니다.
          <br />
          자주 손이 가는 웹과 도구를 만듭니다.
        </p>

        <div className="mt-7 divide-y divide-ink/12 border-t border-b border-ink/12">
          {SERVICES.map((service) => (
            <div key={service.number} className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11.5px] text-accent">
                    {service.number}
                  </span>
                  <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-ink">
                    {service.title}
                  </h2>
                </div>
                <span className="font-mono text-[10.5px] text-ink-muted">
                  {service.scope}
                </span>
              </div>
              <p className="mt-2 pl-6 text-[13.5px] leading-[1.65] text-ink-secondary">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
