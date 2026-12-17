/* eslint-disable @next/next/no-img-element -- small static ornaments; next/image adds nothing here */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * Artwork for the "sapphire-night" layout, exported from the template's Canva
 * design into public/templates/sapphire-night/ (transparent WebP). Decorative only.
 */
export const SAPPHIRE = {
  /** Page colours from the Canva design. */
  navy: "#0E1F3A",
  band: "#16305A",
  goldLight: "#E8C872",
  muted: "#A9B6CC",
  art: (name: "cover-top" | "angkor-frame" | "pattern" | "lily" | "lily-petal-1" | "lily-petal-2" | "lily-petal-3") =>
    `/templates/sapphire-night/${name}.webp`,
} as const;

/** The faint Khmer flower pattern laid over a `relative` box. */
export function SapphirePattern({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 opacity-[0.06]", className)}
      style={{ backgroundImage: `url(${SAPPHIRE.art("pattern")})`, backgroundSize: "270px auto", ...style }}
    />
  );
}

/** Where a block glides in from as it scrolls into view; see `.sn-scroll` in app/globals.css. */
export type ScrollFrom = "left" | "right" | "up" | "down" | "zoom";

/**
 * Glides its content in from `from` while it scrolls into view, both ways.
 * `hold`: glides in only, never fades on the way out (forms the guest types in).
 */
export function SnScroll({ from = "down", hold, className, children }: { from?: ScrollFrom; hold?: boolean; className?: string; children: React.ReactNode }) {
  return <div data-from={from} data-hold={hold || undefined} className={cn("sn-scroll", className)}>{children}</div>;
}

/** One ornament image, decorative. */
export function SapphireOrnament({
  name, width, className, style,
}: { name: Parameters<typeof SAPPHIRE.art>[0]; width: number | string; className?: string; style?: CSSProperties }) {
  return <img src={SAPPHIRE.art(name)} alt="" aria-hidden draggable={false} className={cn("pointer-events-none select-none", className)} style={{ width, height: "auto", ...style }} />;
}

/** The design's flower, a photographed blue water lily (schedule bullets, card corners); source in ./README.md. */
export function SapphireLily({ size }: { size: number }) {
  return <SapphireOrnament name="lily" width={size} className="max-w-none" />;
}
