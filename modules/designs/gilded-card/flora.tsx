/* eslint-disable @next/next/no-img-element -- small static ornaments; next/image adds nothing here */
import { cn } from "@/lib/cn";

/**
 * Gilded Card's own flower, rumdul (Cambodia's national
 * flower), as the ornaments of the card: cut from the same photograph as the
 * wreath round the opening photo (see README).
 * Decorative only (aria-hidden).
 */

/** A small sprig, blossoms fanning out to buds at both ends, over a title like a crest (760 x 176). */
export function RumdulSprig({ width = 120, className }: { width?: number; className?: string }) {
  return (
    <img
      src="/templates/gilded-card/rumdul-sprig.webp"
      alt=""
      aria-hidden
      width={width}
      height={Math.round((width * 176) / 760)}
      draggable={false}
      className={cn("pointer-events-none block object-contain select-none", className)}
    />
  );
}

/**
 * A corner spray: a cluster in the top-left corner trailing along the top and
 * down the side (620 x 647). Turn it 180° for the bottom-right corner.
 * Positioned absolutely; place it with `className`.
 */
export function RumdulCorner({ size = 110, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/templates/gilded-card/rumdul-corner.webp"
      alt=""
      aria-hidden
      width={size}
      height={Math.round((size * 647) / 620)}
      draggable={false}
      className={cn("pointer-events-none absolute object-contain select-none", className)}
    />
  );
}
