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

function ArchiveCatArtwork({
  variant = 1,
  compact = false,
}: {
  variant?: 1 | 2 | 3;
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
            <ArchiveCatArtwork variant={variant} compact={compact} />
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
