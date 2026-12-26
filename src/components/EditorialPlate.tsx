"use client";

import Image from "next/image";
import type { AspectRatioKey } from "@/data/projects";

interface EditorialPlateProps {
  aspect: AspectRatioKey;
  label: string;
  imageSrc: string;
  priority?: boolean;
  className?: string;
}

const ASPECT_CLASS_MAP: Record<AspectRatioKey, string> = {
  "16/10": "aspect-[16/10]",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-[16/9]",
};

export function EditorialPlate({
  aspect,
  label,
  imageSrc,
  priority = false,
  className = "",
}: EditorialPlateProps) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-ink/12 bg-plate ${ASPECT_CLASS_MAP[aspect]} ${className}`}
    >
      <Image
        src={imageSrc}
        alt={label}
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 720px"
        className="object-cover object-center"
      />
    </div>
  );
}
