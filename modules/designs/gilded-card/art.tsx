import { cn } from "@/lib/cn";
import { RumdulCorner } from "./flora";

/**
 * Artwork for the "gilded-card" thumbnail: the card's fine gold double rule
 * with rumdul at two opposite corners, as on the invitation itself, plus a
 * lotus crest and a lines-and-diamond divider. Decorative only (aria-hidden).
 */

/** The card's double rule with a small rumdul spray in the top-left and bottom-right corners, laid over a `relative` box. */
export function GildedFrame({ color, className }: { color: string; className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-1.5", className)}>
      <span className="absolute inset-0 border" style={{ borderColor: `${color}b3` }} />
      <span className="absolute inset-[3px] border" style={{ borderColor: `${color}66` }} />
      <RumdulCorner size={40} className="-top-1.5 -left-1.5" />
      <RumdulCorner size={40} className="-right-1.5 -bottom-1.5 rotate-180" />
    </span>
  );
}

/** Lotus of three petals standing on a line. */
export function GildedCrest({ color, width = 64 }: { color: string; width?: number }) {
  return (
    <svg width={width} height={(width * 34) / 64} viewBox="0 0 64 34" fill="none" stroke={color} strokeWidth="1.3" aria-hidden>
      <path d="M32 2C26 10 26 22 32 32 38 22 38 10 32 2Z" />
      <path d="M32 32C24 28 16 20 14 10c8 2 15 10 18 22Z" />
      <path d="M32 32c8-4 16-12 18-22-8 2-15 10-18 22Z" />
      <path d="M4 32h56" />
    </svg>
  );
}

/** Two short lines with an outlined diamond between them. */
export function GildedDivider({ color, className }: { color: string; className?: string }) {
  return (
    <span aria-hidden className={cn("flex items-center justify-center gap-2.5", className)}>
      <span className="h-px w-14" style={{ background: color }} />
      <span className="size-[7px] rotate-45 border" style={{ borderColor: color }} />
      <span className="h-px w-14" style={{ background: color }} />
    </span>
  );
}
