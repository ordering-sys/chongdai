import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * Light for the Blush Pavilion scenes (the cover and the ending), so the
 * painting reads like a filmed shot rather than a still: a breathing sun bloom,
 * slow rays, haze drifting across the sky and gold dust rising in the warm air.
 * Plain CSS (`bp-breathe`, `bp-rays`, `bp-haze`, `bp-mote` in app/globals.css);
 * still for "reduce motion", where the dust is hidden. Each fills a positioned
 * box; all are decorative.
 */

/** A soft sun bloom with rays fanning down from it. `x`, `y`: its centre in the box. */
export function PvSunBloom({ x = "50%", y = "16%", className }: { x?: string; y?: string; className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 block overflow-clip", className)}>
      <span
        className="bp-rays absolute block size-[220%] -translate-x-1/2 -translate-y-1/2 opacity-60"
        style={{
          left: x,
          top: y,
          background:
            "repeating-conic-gradient(from 160deg at 50% 50%, rgba(255,248,232,0) 0deg 7deg, rgba(255,248,232,0.5) 9deg 11deg, rgba(255,248,232,0) 13deg 21deg)",
          maskImage: "radial-gradient(circle at 50% 50%, black 0%, transparent 42%)",
        }}
      />
      <span
        className="bp-breathe absolute block size-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ left: x, top: y, background: "radial-gradient(circle, rgba(255,251,240,0.9) 0%, rgba(255,240,220,0.45) 28%, rgba(255,240,220,0) 62%)" }}
      />
    </span>
  );
}

/** Thin haze drifting slowly across the sky; fill the sky part of a scene with it. */
export function PvHaze({ className }: { className?: string }) {
  const puff = (style: CSSProperties) => (
    <span
      className="bp-haze absolute block h-[34%] w-[70%] rounded-[50%]"
      style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.55), rgba(255,255,255,0))", ...style }}
    />
  );
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 block overflow-clip", className)}>
      {puff({ top: "8%", left: "-20%", animationDuration: "38s" })}
      {puff({ top: "30%", left: "30%", animationDuration: "52s", animationDelay: "-20s", opacity: 0.7 })}
    </span>
  );
}

/** Gold dust rising slowly in the light and twinkling. Fixed values, so server and browser agree. */
export function PvMotes({ count = 12, className }: { count?: number; className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 block overflow-clip", className)}>
      {Array.from({ length: count }, (_, i) => {
        const seconds = 7 + ((i * 5) % 6);
        const size = 2 + (i % 3);
        return (
          <span
            key={i}
            className="bp-mote absolute block rounded-full"
            style={
              {
                left: `${8 + ((i * 37) % 84)}%`,
                bottom: `${(i * 23) % 30}%`,
                width: size,
                height: size,
                background: "radial-gradient(circle, #FFF6D8 0%, #E9C46A 55%, rgba(233,196,106,0) 100%)",
                boxShadow: "0 0 6px 2px rgba(255,228,160,0.55)",
                animationDuration: `${seconds}s`,
                animationDelay: `${-((i * 1.7) % seconds)}s`,
                "--bp-rise": `-${120 + ((i * 29) % 160)}px`,
                "--bp-sway": `${((i * 13) % 40) - 20}px`,
              } as CSSProperties
            }
          />
        );
      })}
    </span>
  );
}

/** A warm glow that breathes, e.g. inside the pavilion. `x`, `y`, `size` in % of the box. */
export function PvGlow({ x, y, size, className }: { x: string; y: string; size: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("bp-breathe pointer-events-none absolute block -translate-x-1/2 -translate-y-1/2 rounded-full", className)}
      style={{ left: x, top: y, width: size, aspectRatio: "1", background: "radial-gradient(circle, rgba(255,236,196,0.75) 0%, rgba(255,226,180,0.3) 35%, rgba(255,226,180,0) 70%)" }}
    />
  );
}
