/* eslint-disable @next/next/no-img-element -- small static artwork; next/image adds nothing here */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Angkor Dusk's colours and its flower, the pink sacred lotus (photos: ./README.md). */
export const DUSK = {
  plum: "#3B2A4A",
  night: "#1E1430",
  deep: "#24172F",
  rose: "#8C4A62",
  ember: "#E59A6A",
  gold: "#D9B866",
  goldLight: "#F0D89A",
  ivory: "#F6EEDD",
  muted: "#C9B8CF",
  art: (name: "lotus" | "lotus-bud" | "stars" | "apsara-800" | "apsara-1600") => `/templates/angkor-dusk/${name}.webp`,
} as const;

/** The real lotus, open (`bud` for the closed bud). Decorative. */
export function AdLotus({ bud, className, style }: { bud?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <img
      src={DUSK.art(bud ? "lotus-bud" : "lotus")}
      alt=""
      aria-hidden
      draggable={false}
      className={cn("pointer-events-none block h-auto max-w-none select-none", className)}
      style={style}
    />
  );
}

/** Fine star dust over the top of the sky, two tile sizes so the repeat never shows. */
export const DUSK_DUST = {
  backgroundImage: [
    "radial-gradient(1px 1px at 22px 34px, rgba(255,240,220,0.85), transparent)",
    "radial-gradient(1px 1px at 131px 88px, rgba(255,240,220,0.55), transparent)",
    "radial-gradient(1.5px 1.5px at 204px 161px, rgba(240,216,154,0.8), transparent)",
    "radial-gradient(1px 1px at 64px 196px, rgba(201,184,207,0.7), transparent)",
    "radial-gradient(1px 1px at 51px 287px, rgba(255,240,220,0.65), transparent)",
    "radial-gradient(1.5px 1.5px at 297px 233px, rgba(255,240,220,0.5), transparent)",
  ].join(", "),
  backgroundSize: "240px 240px, 240px 240px, 240px 240px, 240px 240px, 370px 370px, 370px 370px",
} satisfies CSSProperties;

/**
 * The page's sky, laid over a `relative` box: deep violet at the top, lighter
 * where it meets the photograph of Angkor Wat on the cover, then a deep plum
 * night down the rest of the page with slow rose light (`.ad-glow`) and star
 * dust. Gradients only.
 */
export function DuskSky() {
  return (
    // `overflow-clip`, not `hidden`: a hidden box is a scroll container, which would tie scroll-linked motion to it.
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      <span className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${DUSK.deep} 0%, ${DUSK.plum} 30%, #2E2040 60%, ${DUSK.night} 100%)` }} />
      {/* The sunset over the cover: violet above, rose, then ember at the horizon behind the temple. */}
      <span
        className="absolute inset-x-0 top-0 h-[1250px]"
        style={{ background: "linear-gradient(180deg, #1C1230 0%, #2A1E48 30%, #3E3270 55%, #4A3C7C 68%, rgba(74,60,124,0) 100%)" }}
      />
      <span className="absolute inset-x-0 top-0 h-[700px] opacity-80" style={DUSK_DUST} />
      {/* Rose and violet light drifting down the night. */}
      {[
        { top: "22%", x: 18, color: "rgba(140,74,98,0.38)" },
        { top: "38%", x: 82, color: "rgba(107,70,140,0.34)" },
        { top: "54%", x: 20, color: "rgba(140,74,98,0.34)" },
        { top: "70%", x: 80, color: "rgba(107,70,140,0.3)" },
        { top: "84%", x: 25, color: "rgba(229,154,106,0.18)" },
      ].map((g, i) => (
        <span
          key={i}
          className="ad-glow absolute inset-x-[-20%] h-[1000px]"
          style={{ top: g.top, background: `radial-gradient(ellipse 62% 42% at ${g.x}% 50%, ${g.color}, transparent 72%)`, animationDelay: `${-i * 7}s` }}
        />
      ))}
    </span>
  );
}

/**
 * The photograph of Angkor Wat at dusk, its towers and sugar palms dark against
 * a violet and rose sky, mirrored in the moat (source in ./README.md). Three
 * widths, so phones load the small one and sharp screens the 2400 px one.
 */
export const ANGKOR_PHOTO = {
  src: "/templates/angkor-dusk/angkor-wat-1200.webp",
  srcSet: [640, 1200, 2400].map((w) => `/templates/angkor-dusk/angkor-wat-${w}.webp ${w}w`).join(", "),
  /** Width ÷ height. */
  ratio: 2400 / 2916,
};

/** Fades for the photo's edges, so its sky melts into the page's. */
const FADES = {
  top: "linear-gradient(transparent, #000 24%)",
  both: "linear-gradient(transparent, #000 24%, #000 84%, transparent)",
} as const;

/**
 * Angkor Wat at dusk, the real photograph. Decorative. `fade` softens its top
 * edge (or both edges) into the page; `sizes` tells the browser how wide it shows.
 */
export function AngkorPhoto({ className, style, fade, sizes = "(max-width: 640px) 100vw, 480px", priority }: { className?: string; style?: CSSProperties; fade?: keyof typeof FADES; sizes?: string; priority?: boolean }) {
  const mask = fade ? FADES[fade] : undefined;
  return (
    <img
      src={ANGKOR_PHOTO.src}
      srcSet={ANGKOR_PHOTO.srcSet}
      sizes={sizes}
      alt=""
      aria-hidden
      draggable={false}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("pointer-events-none block select-none object-cover", className)}
      style={{ maskImage: mask, WebkitMaskImage: mask, ...style }}
    />
  );
}

/**
 * A temple-window arch (pointed, like a gateway at Angkor) as an SVG path in a
 * 100×130 box, for clipping a photo and drawing its gold edges.
 */
export const ARCH_PATH = "M0 130 V52 C0 26 22 8 50 0 C78 8 100 26 100 52 V130 Z";
