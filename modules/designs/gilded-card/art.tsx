import { cn } from "@/lib/cn";

/**
 * Artwork for the "gilded-card" layout, a printed A5 card: two thin square
 * gold rules with a flourish in each corner, a lotus crest on a baseline and
 * a lines-and-diamond divider. Decorative only (aria-hidden).
 */

function Flourish({ color, size, className }: { color: string; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" stroke={color} strokeWidth="1.2" aria-hidden className={cn("absolute", className)}>
      <path d="M0 40C14 40 22 34 26 26S40 14 56 14" />
      <path d="M14 0c0 14 6 22 14 26" />
      <circle cx="27" cy="27" r="3" />
    </svg>
  );
}

/** Double square frame with corner flourishes, laid over a `relative` box. */
export function GildedFrame({ color, className, tight }: { color: string; className?: string; tight?: boolean }) {
  const size = tight ? 18 : 48;
  return (
    <span aria-hidden className={cn("pointer-events-none absolute", tight ? "inset-1" : "inset-3", className)}>
      <span className="absolute inset-0 border-[1.5px]" style={{ borderColor: color }} />
      <span className={cn("absolute border", tight ? "inset-[3px]" : "inset-[7px]")} style={{ borderColor: color }} />
      <Flourish color={color} size={size} className={tight ? "top-[3px] left-[3px]" : "top-[7px] left-[7px]"} />
      <Flourish color={color} size={size} className={cn("-scale-x-100", tight ? "top-[3px] right-[3px]" : "top-[7px] right-[7px]")} />
      <Flourish color={color} size={size} className={cn("-scale-y-100", tight ? "bottom-[3px] left-[3px]" : "bottom-[7px] left-[7px]")} />
      <Flourish color={color} size={size} className={cn("-scale-100", tight ? "bottom-[3px] right-[3px]" : "bottom-[7px] right-[7px]")} />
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
