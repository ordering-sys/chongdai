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
  art: (name: "cover-top" | "angkor-frame" | "lily" | "lily-petal-1" | "lily-petal-2" | "lily-petal-3") =>
    `/templates/sapphire-night/${name}.webp`,
} as const;

/** Fine star dust, two tiles of different sizes so the repeat never shows. */
export const STAR_DUST = [
  "radial-gradient(1px 1px at 22px 34px, rgba(255,246,218,0.85), transparent)",
  "radial-gradient(1px 1px at 131px 88px, rgba(255,246,218,0.6), transparent)",
  "radial-gradient(1.5px 1.5px at 204px 161px, rgba(232,200,114,0.8), transparent)",
  "radial-gradient(1px 1px at 64px 196px, rgba(169,182,204,0.7), transparent)",
  "radial-gradient(1px 1px at 172px 12px, rgba(255,246,218,0.5), transparent)",
  "radial-gradient(1px 1px at 51px 287px, rgba(255,246,218,0.7), transparent)",
  "radial-gradient(1.5px 1.5px at 297px 233px, rgba(255,246,218,0.55), transparent)",
  "radial-gradient(1px 1px at 338px 41px, rgba(232,200,114,0.6), transparent)",
].join(", ");
/** Tile sizes for STAR_DUST, in the same order. */
export const STAR_DUST_SIZE = "240px 240px, 240px 240px, 240px 240px, 240px 240px, 240px 240px, 370px 370px, 370px 370px, 370px 370px";

/**
 * The page's night sky, laid over a `relative` box: deep navy deepening down the
 * page, a breathing moon glow over the cover, slow drifting sapphire light
 * (`.sn-aurora` in app/globals.css) and fine star dust; the light and the dust
 * scroll a little slower than the page (`.sn-depth`), so the sky has depth.
 * Decorative, gradients only.
 */
export function SapphireSky() {
  // `overflow-clip`, not `hidden`: a hidden box is a scroll container, which would tie `.sn-depth` to it.
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      <span
        className="absolute inset-0"
        style={{ background: `linear-gradient(180deg, #16305A 0%, ${SAPPHIRE.navy} 14%, #0B1A33 38%, #0E1F3A 62%, #0A1730 84%, #08122A 100%)` }}
      />
      {/* Moon glow over the cover. */}
      <span
        className="sn-moon absolute inset-x-0 top-0 h-[1100px]"
        style={{ background: "radial-gradient(60% 520px at 50% 0%, rgba(255,240,205,0.16), rgba(232,200,114,0.06) 45%, transparent 75%)" }}
      />
      {/* Drifting sapphire light down the page, side to side; it scrolls a little slower than the page, for depth. */}
      <span className="sn-depth absolute inset-0" style={{ "--sn-depth": "18%" } as CSSProperties}>
        {[
          { top: "2%", x: 18, color: "rgba(47,93,168,0.5)" },
          { top: "11%", x: 82, color: "rgba(31,111,139,0.4)" },
          { top: "20%", x: 18, color: "rgba(75,61,143,0.46)" },
          { top: "29%", x: 82, color: "rgba(47,93,168,0.5)" },
          { top: "38%", x: 18, color: "rgba(31,111,139,0.4)" },
          { top: "47%", x: 82, color: "rgba(75,61,143,0.46)" },
          { top: "56%", x: 18, color: "rgba(47,93,168,0.5)" },
          { top: "65%", x: 82, color: "rgba(31,111,139,0.4)" },
          { top: "74%", x: 18, color: "rgba(75,61,143,0.46)" },
          { top: "83%", x: 82, color: "rgba(47,93,168,0.5)" },
        ].map((a, i) => (
          <span
            key={i}
            className="sn-aurora absolute inset-x-[-20%] h-[1100px]"
            style={{ top: a.top, background: `radial-gradient(ellipse 62% 42% at ${a.x}% 50%, ${a.color}, transparent 72%)`, animationDelay: `${-i * 6}s` }}
          />
        ))}
      </span>
      {/* A faint band of denser stars across the sky, like the Milky Way. */}
      <span
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `linear-gradient(160deg, transparent 20%, rgba(169,182,204,0.07) 32%, rgba(255,246,218,0.09) 36%, rgba(169,182,204,0.06) 41%, transparent 55%)`,
          backgroundSize: "100% 2400px",
        }}
      />
      {/* Moonlight on the horizon behind the gift and the thanks. */}
      <span
        className="absolute inset-x-0 bottom-0 h-[1300px]"
        style={{ background: "radial-gradient(85% 60% at 50% 100%, rgba(232,200,114,0.16), rgba(47,93,168,0.22) 45%, transparent 80%)" }}
      />
      <span className="sn-depth absolute inset-0 opacity-70" style={{ backgroundImage: STAR_DUST, backgroundSize: STAR_DUST_SIZE, "--sn-depth": "8%" } as CSSProperties} />
    </span>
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
