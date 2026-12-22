/* eslint-disable @next/next/no-img-element -- small static ornaments; next/image adds nothing here */
import { cn } from "@/lib/cn";

/**
 * Gilded Card's own flower, rumdul (Sphaerocoryne affinis, Cambodia's national
 * flower), as the ornaments of the card: the same fresh sprays that frame the
 * opening photo (Canva art with transparent backgrounds, see README). Kbach
 * stays on the carved temple doors; inside the invitation it is rumdul and gold.
 * Decorative only (aria-hidden).
 */

/** A small sprig, three blossoms fanning out to buds at both ends, over a title like a crest (934 x 255). */
export function RumdulSprig({ width = 120, className }: { width?: number; className?: string }) {
  return (
    <img
      src="/templates/gilded-card/rumdul-sprig.webp"
      alt=""
      aria-hidden
      width={width}
      height={Math.round((width * 255) / 934)}
      draggable={false}
      className={cn("pointer-events-none block object-contain select-none", className)}
    />
  );
}

/**
 * A corner spray: a cluster in the top-left corner trailing along the top and
 * down the side (764 x 806). Turn it 180° for the bottom-right corner.
 * Positioned absolutely; place it with `className`.
 */
export function RumdulCorner({ size = 110, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/templates/gilded-card/rumdul-corner.webp"
      alt=""
      aria-hidden
      width={size}
      height={Math.round((size * 806) / 764)}
      draggable={false}
      className={cn("pointer-events-none absolute object-contain select-none", className)}
    />
  );
}
