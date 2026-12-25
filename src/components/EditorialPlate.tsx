"use client";

import Image from "next/image";
import type { AspectRatioKey, PlateTheme } from "@/data/projects";

interface EditorialPlateProps {
  theme: PlateTheme;
  aspect: AspectRatioKey;
  plateCode: string;
  label: string;
  shipTag?: string;
  imageSrc?: string;
  variant?: 1 | 2 | 3;
  compact?: boolean;
}

const ASPECT_CLASS_MAP: Record<AspectRatioKey, string> = {
  "16/10": "aspect-[16/10]",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-[16/9]",
};

function PlateArtwork({
  theme,
  variant = 1,
  compact = false,
}: {
  theme: PlateTheme;
  variant?: 1 | 2 | 3;
  compact?: boolean;
}) {
  const pad = compact ? "p-3" : "p-4 sm:p-6";

  switch (theme) {
    case "penbridge":
      return (
        <div className={`flex h-full w-full items-center justify-center ${pad}`}>
          <div className="flex h-full w-full max-w-[92%] flex-col justify-between overflow-hidden border border-ink/14 bg-obsidian/92 p-2.5 sm:p-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-1 font-mono text-[7.5px]">
              <span className="truncate text-accent">PENBRIDGE · 120HZ</span>
              <span className="shrink-0 text-accent-warm">1.47 MB</span>
            </div>
            <div className="my-auto grid grid-cols-12 items-center gap-2">
              <div className="col-span-5 border border-ink/14 bg-surface p-2">
                <p className="truncate font-mono text-[7px] text-ink-muted">
                  WIN HOST
                </p>
                <p className="mt-1 truncate text-[9px] font-medium text-ink">
                  DXGI · NVENC
                </p>
              </div>
              <div className="col-span-2 text-center font-mono text-[9px] text-accent">
                ⇄
              </div>
              <div className="col-span-5 border border-accent/35 bg-surface p-2">
                <p className="truncate font-mono text-[7px] text-accent">
                  IPAD / TAB
                </p>
                <p className="mt-1 truncate text-[9px] font-medium text-ink">
                  PEN · TILT
                </p>
              </div>
            </div>
            <div className="flex justify-between gap-2 border-t border-ink/10 pt-1 font-mono text-[7.5px] text-ink-muted">
              <span className="truncate">QR · USB-C · LAN</span>
              <span className="shrink-0">ZERO-COPY</span>
            </div>
          </div>
        </div>
      );

    case "yeobaek":
      return (
        <div className={`flex h-full w-full items-center justify-center ${pad}`}>
          <div className="grid h-full w-full max-w-[92%] grid-cols-12 overflow-hidden border border-ink/14 bg-obsidian/92">
            <div className="col-span-4 flex flex-col justify-between overflow-hidden border-r border-ink/10 p-2.5">
              <div className="space-y-1">
                <p className="truncate font-mono text-[7.5px] tracking-[0.1em] text-ink-muted">
                  STORIES
                </p>
                <div className="h-1 w-8 bg-accent/60" />
              </div>
              <div className="grid grid-cols-5 gap-0.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className={`aspect-square ${
                      i === (variant + 3) % 10 ? "bg-accent" : "bg-ink/12"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="col-span-8 flex flex-col justify-between overflow-hidden p-2.5 sm:p-3">
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-1">
                  <span className="truncate font-mono text-[7.5px] text-accent">
                    YEOBAEK · SYNCED
                  </span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                </div>
                <p className="truncate font-serif-kr text-[11px] text-ink">
                  오늘의 기록과 할 일
                </p>
                <p className="truncate text-[9.5px] text-ink-secondary">
                  ☐ @내일 최종 검수
                </p>
              </div>
              <div className="flex justify-between gap-2 border-t border-ink/10 pt-1 font-mono text-[7.5px] text-ink-muted">
                <span className="truncate">LOCAL 0MS</span>
                <span className="shrink-0">DRIVE</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "sem":
      return (
        <div className={`flex h-full w-full items-center justify-center ${pad}`}>
          <div className="flex h-full w-full max-w-[90%] flex-col justify-between overflow-hidden border border-ink/14 bg-obsidian/92 p-2.5 sm:p-3.5">
            <div className="flex items-baseline justify-between gap-2 border-b border-ink/10 pb-1.5">
              <span className="truncate font-mono text-[8px] text-accent">
                SEM · 3S LEDGER
              </span>
              <span className="shrink-0 font-mono text-[10px] tabular-nums text-ink">
                ₩ 1,248,000
              </span>
            </div>
            <div className="my-1.5 truncate border border-accent/25 bg-surface px-2 py-1 font-mono text-[9px] text-ink">
              / 어제 초밥 1.8만
            </div>
            <div className="space-y-1 text-[9.5px]">
              <div className="flex justify-between gap-2">
                <span className="truncate text-ink-secondary">초밥 · 식비</span>
                <span className="shrink-0 font-mono tabular-nums text-ink">
                  -18,000
                </span>
              </div>
              {!compact ? (
                <div className="flex justify-between gap-2 border-t border-ink/8 pt-1">
                  <span className="truncate text-ink-secondary">
                    알바 급여 · 수입
                  </span>
                  <span className="shrink-0 font-mono tabular-nums text-accent-warm">
                    +185,000
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      );

    case "chan":
      return (
        <div className={`flex h-full w-full items-center justify-center ${pad}`}>
          <div className="flex h-full w-full max-w-[92%] flex-col justify-between overflow-hidden border border-ink/14 bg-obsidian/92 p-2.5 sm:p-3.5">
            <div className="flex justify-between gap-2 border-b border-ink/10 pb-1 font-mono text-[7.5px]">
              <span className="truncate text-accent">CHAN · FRIDGE</span>
              <span className="shrink-0 text-accent-warm">D-3 · 2건</span>
            </div>
            <div className="my-auto grid grid-cols-3 gap-1.5">
              {[
                { name: "두부 2모", dday: "D-1", urgent: true },
                { name: "우유 1팩", dday: "D-5", urgent: false },
                { name: "삼겹살", dday: "D-14", urgent: false },
              ].map((item) => (
                <div
                  key={item.name}
                  className={`min-w-0 overflow-hidden border p-1.5 ${
                    item.urgent
                      ? "border-accent-warm/50 bg-surface"
                      : "border-ink/10 bg-surface/50"
                  }`}
                >
                  <span
                    className={`block font-mono text-[8px] ${
                      item.urgent ? "text-accent-warm" : "text-ink-muted"
                    }`}
                  >
                    {item.dday}
                  </span>
                  <p className="mt-1 truncate text-[9px] font-medium text-ink">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-2 border-t border-ink/10 pt-1 font-mono text-[7.5px] text-ink-muted">
              <span className="truncate">냉장고 ↔ 장보기</span>
              <span className="shrink-0">.ICS</span>
            </div>
          </div>
        </div>
      );

    case "receipt":
      return (
        <div className={`flex h-full w-full items-center justify-center ${pad}`}>
          <div className="flex h-full w-[66%] max-w-[210px] flex-col justify-between overflow-hidden border border-ink/20 bg-surface px-3 py-2.5">
            <div className="truncate border-b border-dashed border-ink/20 pb-1 text-center font-mono text-[8px] tracking-[0.14em] text-accent">
              CAFE DE RECEIPT
            </div>
            <div className="space-y-1 font-mono text-[8px] text-ink-secondary">
              <div className="flex justify-between">
                <span>RAIN</span>
                <span>45%</span>
              </div>
              <div className="flex justify-between">
                <span>FOCUS</span>
                <span>50M</span>
              </div>
            </div>
            <div className="flex h-3.5 items-end justify-between gap-[2px] border-t border-dashed border-ink/20 pt-1 opacity-60">
              {[3, 1, 2, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3].map((b, i) => (
                <span
                  key={i}
                  className="h-full bg-ink"
                  style={{ width: `${b * 1.6}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case "bowone":
      return (
        <div className={`flex h-full w-full items-center justify-center ${pad}`}>
          <div className="grid h-full w-full max-w-[90%] grid-cols-12 items-center gap-2.5 overflow-hidden">
            <div className="col-span-7 flex h-full max-h-[92%] items-center justify-center border border-ink/14 bg-obsidian p-2">
              <div className="h-11 w-11 rounded-full border border-accent/45 bg-plate sm:h-14 sm:w-14" />
            </div>
            <div className="col-span-5 flex h-full max-h-[92%] flex-col justify-between gap-1.5 overflow-hidden">
              <div className="min-h-0 flex-1 border border-ink/12 bg-surface p-1.5">
                <div className="h-full w-full border border-ink/10 bg-obsidian/70" />
              </div>
              <span className="truncate font-mono text-[7.5px] text-ink-muted">
                BOWONE · 3D
              </span>
            </div>
          </div>
        </div>
      );

    case "archive":
      return (
        <div className={`flex h-full w-full items-center justify-center ${pad}`}>
          <div className="flex h-full w-full max-w-[92%] flex-col justify-between overflow-hidden border border-ink/14 bg-obsidian/92 p-2.5 sm:p-3.5">
            <div className="flex justify-between gap-2 border-b border-ink/10 pb-1 font-mono text-[7.5px] text-ink-muted">
              <span className="truncate text-accent">ARCHIVE_CAT</span>
              <span className="shrink-0">REF · 02</span>
            </div>
            <div className="my-auto space-y-1.5 text-[9px]">
              <div className="ml-auto max-w-[85%] truncate border border-ink/15 bg-surface px-2 py-1 text-ink">
                저번 디자인 링크 뭐였지?
              </div>
              <div className="max-w-[90%] truncate border-l-2 border-accent pl-2 text-ink-secondary">
                #design 기록 출처 2건
              </div>
            </div>
            <div className="h-px w-full bg-ink/10" />
          </div>
        </div>
      );
  }
}

export function EditorialPlate({
  theme,
  aspect,
  plateCode,
  label,
  shipTag,
  imageSrc,
  variant = 1,
  compact = false,
}: EditorialPlateProps) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-ink/12 bg-plate ${ASPECT_CLASS_MAP[aspect]}`}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={label}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      ) : (
        <div className="obsidian-grid relative flex h-full w-full flex-col justify-between overflow-hidden">
          <div className="flex shrink-0 items-center justify-between gap-2 px-3 pt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
            <span className="truncate">{plateCode}</span>
            <span className="shrink-0">
              {shipTag ?? aspect.replace("/", " : ")}
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden">
            <PlateArtwork theme={theme} variant={variant} compact={compact} />
          </div>
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-ink/10 px-3 py-1.5 text-[10px] text-ink-secondary">
            <span className="truncate">{label}</span>
            <span className="shrink-0 font-mono text-[9px] text-ink-muted">
              PREVIEW
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
