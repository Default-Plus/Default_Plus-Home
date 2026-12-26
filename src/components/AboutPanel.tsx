"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SERVICES } from "@/data/site";

export function AboutPanel() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-20 mx-auto w-full max-w-[1280px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="border-t border-ink/14 pt-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          02 / About
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: prefersReduced ? 0.12 : 0.42,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10"
      >
        {/* Left Statement */}
        <div className="lg:col-span-5">
          <h2
            id="about-heading"
            className="text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-[1.35] tracking-[-0.03em] text-ink"
          >
            쓰고, 디자인하고,
            <br />
            코드로 옮깁니다.
          </h2>
          <p className="mt-4 max-w-[360px] text-[14.5px] leading-[1.75] text-ink-secondary">
            자주 손이 가는 웹과 도구를 만듭니다. 복잡한 기능을 덜어내고,
            바로 쓰기 좋은 구조로 정리합니다.
          </p>
        </div>

        {/* Right 3-Row Hairline Capabilities */}
        <div className="divide-y divide-ink/12 border-t border-b border-ink/12 lg:col-span-7">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-4"
            >
              <div className="flex items-baseline gap-3 sm:col-span-5">
                <span className="font-mono text-[11.5px] text-accent">
                  {service.number}
                </span>
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                  {service.title}
                </h3>
              </div>

              <p className="pl-7 text-[14px] leading-[1.65] text-ink-secondary sm:col-span-5 sm:pl-0">
                {service.description}
              </p>

              <span className="pl-7 font-mono text-[10.5px] text-ink-muted sm:col-span-2 sm:pl-0 sm:text-right">
                {service.scope}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
