"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Photo } from "./Photographs";

/**
 * A host photo in its own shape: never cropped, never recoloured. `--r` (width over height) is known
 * once it has loaded; until then its place is kept as an upright 4:5.
 */
export function Print({ src, alt, eager, className, onShape }: { src: string; alt: string; eager?: boolean; className?: string; onShape?: (r: number) => void }) {
  const [shape, setShape] = useState<{ src: string; r: number } | null>(null);
  const r = shape?.src === src ? shape.r : 0.8;
  return (
    <span className={cn("rd-print", className)} style={{ "--r": r.toFixed(4) } as CSSProperties}>
      <Photo src={src} alt={alt} eager={eager} onReady={(img) => { if (!img?.naturalHeight) return; const now = img.naturalWidth / img.naturalHeight; setShape({ src, r: now }); onShape?.(now); }} />
    </span>
  );
}
