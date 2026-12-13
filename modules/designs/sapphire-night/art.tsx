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
  art: (name: "cover-top" | "angkor-frame" | "flourish" | "divider" | "crests" | "round-frame" | "pattern") =>
    `/templates/sapphire-night/${name}.webp`,
} as const;

/** The faint Khmer flower pattern laid over a `relative` box. */
export function SapphirePattern({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 opacity-[0.12]", className)}
      style={{ backgroundImage: `url(${SAPPHIRE.art("pattern")})`, backgroundSize: "270px auto", ...style }}
    />
  );
}

/** One ornament image, decorative. */
export function SapphireOrnament({
  name, width, className, style,
}: { name: Parameters<typeof SAPPHIRE.art>[0]; width: number | string; className?: string; style?: CSSProperties }) {
  return <img src={SAPPHIRE.art(name)} alt="" aria-hidden draggable={false} className={cn("pointer-events-none select-none", className)} style={{ width, height: "auto", ...style }} />;
}

/** Cuts the top crest or the bottom medallion crest from the one crests image. */
export function crestStyle(pos: "top" | "bottom"): CSSProperties {
  return { backgroundImage: `url(${SAPPHIRE.art("crests")})`, backgroundSize: "100% auto", backgroundPosition: `center ${pos}`, backgroundRepeat: "no-repeat" };
}

/**
 * The gold crest above and the medallion crest below a `relative` card, cut from
 * the one crests image so neither is stretched. They overhang the card's edges.
 */
export function SapphireCrests() {
  const part = (pos: "top" | "bottom") => (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute left-1/2 z-10 aspect-[640/200] w-[112%] -translate-x-1/2", pos === "top" ? "-top-16" : "-bottom-16")}
      style={crestStyle(pos)}
    />
  );
  return (
    <>
      {part("top")}
      {part("bottom")}
    </>
  );
}
