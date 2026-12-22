/* eslint-disable @next/next/no-img-element -- small static ornament; next/image adds nothing here */
import { cn } from "@/lib/cn";

/**
 * Gilded Card's one kbach piece: the gilded lotus rosette, real Khmer carving
 * in gold leaf (public/templates/gilded-card/), as the backplate of the door
 * ring pulls (./DoorsArt) and the closing seal (./motion). Everything else in
 * the design is rumdul and fine gold lines (./flora, ./wreath). Decorative only.
 */

/**
 * A gilded lotus rosette: a lotus in bloom inside rings of swirling flame
 * scrolls and a beaded rim, carved in gold leaf. An image with a transparent
 * background (1:1). `color` is kept for callers and unused.
 */
export function KbachRosette({ size = 120, className }: { color?: string; size?: number; className?: string }) {
  return <img src="/templates/gilded-card/kbach-rosette.webp" alt="" aria-hidden width={size} height={size} draggable={false} className={cn("pointer-events-none select-none object-contain", className)} />;
}
