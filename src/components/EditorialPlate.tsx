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
  variant?: 1 | 2;
  compact?: boolean;
}

const ASPECT_CLASS_MAP: Record<AspectRatioKey, string> = {
  "16/10": "aspect-[16/10]",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-[16/9]",
};

function PenBridgeArtwork({
  variant = 1,
  compact = false,
}: {
  variant?: 1 | 2;
  compact?: boolean;
}) {
  const pad = compact ? "p-3" : "p-5 sm:p-7";

  if (variant === 2) {
    // Variant 2: Apple Pencil / S Pen Stylus Pressure + QR Zero-Install Spec Sheet
    return (
      <div className={`flex h-full w-full items-center justify-center ${pad}`}>
        <div className="grid h-full w-full max-w-[94%] grid-cols-12 gap-3 overflow-hidden">
          {/* Left: Stylus Windows Ink Pressure Curve */}
          <div className="col-span-7 flex flex-col justify-between overflow-hidden border border-ink/14 bg-obsidian/92 p-3.5 sm:p-4">
            <div className="flex items-center justify-between font-mono text-[8.5px]">
              <span className="text-accent">WINDOWS INK · PT_PEN</span>
              <span className="text-ink-muted">120HZ</span>
            </div>

            <div className="my-auto py-2">
              <svg
                viewBox="0 0 220 72"
                className="h-14 w-full sm:h-16"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="62"
                  x2="220"
                  y2="62"
                  stroke="rgba(242,244,248,0.12)"
                  strokeWidth="1"
                />
                <path
                  d="M4 60 C 55 58, 110 34, 216 8"
                  stroke="#C8D4E6"
                  strokeWidth="1.8"
                />
                <circle cx="144" cy="28" r="3.5" fill="#D8C3A5" />
              </svg>
              <div className="mt-1 flex justify-between font-mono text-[8px] text-ink-muted">
                <span>PRESSURE GAMMA</span>
                <span>TILT X / Y · HOVER</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-ink/10 pt-2 font-mono text-[8px] text-ink-secondary">
              <span className="border border-ink/14 px-1.5 py-0.5">
                2-FINGER ZOOM
              </span>
              <span className="border border-ink/14 px-1.5 py-0.5">
                UNDO / REDO
              </span>
            </div>
          </div>

          {/* Right: Zero-Install iPad QR Bridge */}
          <div className="col-span-5 flex flex-col justify-between overflow-hidden border border-accent/30 bg-obsidian/92 p-3.5 sm:p-4">
            <span className="font-mono text-[8px] text-accent">
              IPAD SAFARI PWA
            </span>

            {/* Minimalist geometric QR pattern */}
            <div className="my-auto mx-auto grid grid-cols-5 gap-1 border border-ink/15 bg-surface p-2">
              {[
                1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1,
                1, 0, 1, 0,
              ].map((cell, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${
                    cell ? "bg-ink/85" : "bg-transparent"
                  }`}
                />
              ))}
            </div>

            <div className="border-t border-ink/10 pt-2 text-center font-mono text-[8px] text-ink-muted">
              SCAN QR · NO APP INSTALL
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Variant 1: Official PenBridge Logo + 120Hz Zero-Copy Streaming Bridge
  return (
    <div className={`flex h-full w-full items-center justify-center ${pad}`}>
      <div className="flex h-full w-full max-w-[94%] flex-col justify-between overflow-hidden border border-ink/14 bg-obsidian/92 p-3.5 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-2">
          <div className="flex items-center gap-2.5">
            <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-[6px] border border-ink/15 sm:h-7 sm:w-7">
              <Image
                src="/images/penbridge-logo.png"
                alt="PenBridge logo"
                fill
                sizes="28px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-mono text-[9.5px] font-semibold tracking-[0.06em] text-ink">
                PENBRIDGE
              </p>
              {!compact ? (
                <p className="truncate font-mono text-[7.5px] text-ink-muted">
                  PURE RUST HOST · 1.47 MB
                </p>
              ) : null}
            </div>
          </div>
          <span className="shrink-0 border border-accent/35 px-2 py-0.5 font-mono text-[8px] text-accent">
            120 HZ
          </span>
        </div>

        <div className="my-auto grid grid-cols-11 items-center gap-2">
          <div className="col-span-5 border border-ink/14 bg-surface p-2.5 sm:p-3">
            <p className="truncate font-mono text-[7.5px] text-ink-muted">
              WINDOWS HOST
            </p>
            <p className="mt-1 truncate text-[10px] font-medium text-ink sm:text-[11px]">
              DXGI · NVENC H.264
            </p>
          </div>

          <div className="col-span-1 text-center font-mono text-[10px] text-accent">
            ⇄
          </div>

          <div className="col-span-5 border border-accent/35 bg-surface p-2.5 sm:p-3">
            <p className="truncate font-mono text-[7.5px] text-accent">
              IPAD · GALAXY TAB
            </p>
            <p className="mt-1 truncate text-[10px] font-medium text-ink sm:text-[11px]">
              APPLE PENCIL · S PEN
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-ink/10 pt-2 font-mono text-[8px] text-ink-muted">
          <span className="truncate">USB ADB · TETHERING · WI-FI LAN</span>
          <span className="shrink-0 text-accent-warm">ZERO-COPY</span>
        </div>
      </div>
    </div>
  );
}

function ArchiveCatArtwork({
  variant = 1,
  compact = false,
}: {
  variant?: 1 | 2;
  compact?: boolean;
}) {
  const pad = compact ? "p-3" : "p-5 sm:p-7";

  if (variant === 2) {
    // Variant 2: Auto-Archiving Channel Flow
    return (
      <div className={`flex h-full w-full items-center justify-center ${pad}`}>
        <div className="flex h-full w-full max-w-[94%] flex-col justify-between overflow-hidden border border-ink/14 bg-obsidian/92 p-3.5 sm:p-5">
          <div className="flex items-center justify-between border-b border-ink/10 pb-2 font-mono text-[8.5px]">
            <span className="text-accent">AUTO INDEXING · CHANNELS</span>
            <span className="text-ink-muted">PERSISTENT STORE</span>
          </div>

          <div className="my-auto grid grid-cols-3 gap-2.5">
            {[
              { ch: "#design-ref", count: "142 links", status: "INDEXED" },
              { ch: "#meeting-log", count: "89 notes", status: "INDEXED" },
              { ch: "#ai-papers", count: "64 docs", status: "SYNCED" },
            ].map((item) => (
              <div
                key={item.ch}
                className="flex flex-col justify-between overflow-hidden border border-ink/12 bg-surface p-2.5 sm:p-3"
              >
                <span className="truncate font-mono text-[8.5px] text-accent">
                  {item.ch}
                </span>
                <p className="mt-2 truncate text-[10px] font-medium text-ink">
                  {item.count}
                </p>
                <span className="mt-1 font-mono text-[7.5px] text-ink-muted">
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-between border-t border-ink/10 pt-2 font-mono text-[8px] text-ink-muted">
            <span>NO MANUAL FOLDERS</span>
            <span>CONTEXT RETRIEVAL</span>
          </div>
        </div>
      </div>
    );
  }

  // Variant 1: Realistic Discord Q&A Thread with Source Citations
  return (
    <div className={`flex h-full w-full items-center justify-center ${pad}`}>
      <div className="flex h-full w-full max-w-[94%] flex-col justify-between overflow-hidden border border-ink/14 bg-obsidian/92 p-3 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-1.5 font-mono text-[8px]">
          <span className="truncate text-accent">ARCHIVE_CAT · #general</span>
          <span className="shrink-0 text-ink-muted">SOURCE CITED</span>
        </div>

        <div className="my-auto space-y-2.5 py-1 text-[10px] sm:text-[11px]">
          <div className="ml-auto max-w-[82%] truncate border border-ink/16 bg-surface px-3 py-1.5 text-ink">
            저번에 공유한 타이포 레퍼런스 링크 뭐였지?
          </div>

          <div className="max-w-[90%] space-y-1.5 border-l-2 border-accent pl-3">
            <p className="truncate text-ink-secondary">
              11/14 #design 채널 기록에서 찾았습니다.
            </p>
            {!compact ? (
              <div className="flex flex-wrap gap-1.5 font-mono text-[8px] text-accent">
                <span className="border border-accent/30 px-1.5 py-0.5">
                  REF #14 · workroom.kr
                </span>
                <span className="border border-ink/15 px-1.5 py-0.5 text-ink-secondary">
                  REF #29 · cfc
                </span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex justify-between border-t border-ink/10 pt-1.5 font-mono text-[7.5px] text-ink-muted">
          <span>DISCORD HYBRID SEARCH</span>
          <span>VERIFIED REF</span>
        </div>
      </div>
    </div>
  );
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
          sizes="(max-width: 1024px) 100vw, 680px"
          className="object-cover object-center"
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
            {theme === "penbridge" ? (
              <PenBridgeArtwork variant={variant} compact={compact} />
            ) : (
              <ArchiveCatArtwork variant={variant} compact={compact} />
            )}
          </div>
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-ink/10 px-3 py-1.5 text-[10px] text-ink-secondary">
            <span className="truncate">{label}</span>
            <span className="shrink-0 font-mono text-[9px] text-ink-muted">
              OVERVIEW
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
