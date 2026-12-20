/* eslint-disable @next/next/no-img-element -- small decorative cut-outs */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * Artwork for the "pavilion" design (Blush Pavilion): its own flower, cherry
 * blossom cut from the template's own painted Canva art (`frame-top.jpg`, see
 * ./README.md), so every flower on the page matches the cover; the gold arches
 * on its doors, and its colours. Invitation pages and previews only, never
 * host-app chrome. Everything here is decorative (aria-hidden).
 */

export const BLOSSOM = {
  /**
   * The painting's two boughs, reaching in from the top corners. Each is cut
   * straight along the top and its outer side (put those against the frame).
   * Left 545 × 525, right 505 × 525.
   */
  bough: { left: "/templates/pavilion/bough-left.webp", right: "/templates/pavilion/bough-right.webp" },
  /** Each bough's soft shadow, blurred once in the file (a third of the size), so nothing blurs while it sways. */
  shadow: { left: "/templates/pavilion/bough-left-shadow.webp", right: "/templates/pavilion/bough-right-shadow.webp" },
  /** Lighter sprays from the same boughs, cut straight on their outer side only. Left 330 × 385, right 290 × 335. */
  spray: { left: "/templates/pavilion/spray-left.webp", right: "/templates/pavilion/spray-right.webp" },
  /** Single blooms, for the breeze. About 100 px. */
  singles: ["/templates/pavilion/bloom-1.webp", "/templates/pavilion/bloom-2.webp"],
};

/**
 * One cherry petal: notched at its tip, pointed where it held to the flower,
 * pale at the edge and pinker at the base, as on the painting.
 */
export function Petal({ className, style, tone = 0 }: { className?: string; style?: CSSProperties; tone?: 0 | 1 | 2 }) {
  const [edge, base] = PETAL_TONES[tone];
  const id = `bp-petal-${tone}`;
  return (
    <svg viewBox="0 0 20 26" aria-hidden className={cn("block overflow-visible", className)} style={style}>
      <defs>
        <linearGradient id={id} x1="0.3" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor={edge} />
          <stop offset="0.7" stopColor={base} />
          <stop offset="1" stopColor="#E59AAA" />
        </linearGradient>
      </defs>
      <path
        d="M10 25.5C4.6 21.4 1 15.6 1.6 9.6 2.1 4.6 5.4 1.2 8 1.6c1 .2 1.5 1.3 2 2.6.5-1.3 1-2.4 2-2.6 2.6-.4 5.9 3 6.4 8 .6 6-3 11.8-8.4 15.9z"
        fill={`url(#${id})`}
      />
      <path d="M10 24.5C9.6 18 9.7 11 10 5.5" stroke="#E7A3B1" strokeWidth="0.5" fill="none" opacity="0.55" />
    </svg>
  );
}
const PETAL_TONES = [
  ["#FFF6F6", "#F7C6CC"],
  ["#FDEDEE", "#F2B4BF"],
  ["#FFFAF8", "#F9D5D6"],
] as const;

/**
 * Cherry petals on a light breeze, the design's own motion (others fall or rise):
 * each one drifts across and down (`bp-drift`), flutters over in 3D as a real
 * petal does (`bp-flutter`), and the farther ones are smaller and softer.
 * `direction`: "across" from left to right (the page), "down" from the top
 * (under the boughs on the doors). Plain CSS in app/globals.css, hidden for
 * "reduce motion". Fill a positioned box with it. Fixed values, so server and
 * browser agree.
 */
export function BlossomBreeze({ count = 6, className, direction = "across" }: { count?: number; className?: string; direction?: "across" | "down" }) {
  const down = direction === "down";
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-clip [perspective:600px]", className)}>
      {Array.from({ length: count }, (_, i) => {
        const seconds = (down ? 10 : 15) + ((i * 7) % 9);
        const far = i % 3 === 2;
        const left = 7 + ((i * 33) % 86);
        const style = {
          top: down ? `${4 + ((i * 13) % 12)}%` : `${4 + ((i * 37) % 70)}%`,
          left: down ? `${left}%` : "-8%",
          width: far ? 9 : 12 + ((i * 5) % 3) * 3,
          animationDuration: `${seconds}s`,
          animationDelay: `${-seconds * (down ? (i * 0.618) % 1 : ((i * 3) % count) / count)}s`,
          filter: far ? "blur(0.8px)" : undefined,
          "--bp-x": down ? `${(left > 50 ? -1 : 1) * (38 + ((i * 53) % 78))}px` : `${330 + ((i * 53) % 160)}px`,
          "--bp-y": down ? "96dvh" : `${110 + ((i * 41) % 140)}px`,
        } as CSSProperties;
        return (
          <span key={i} className="bp-drift absolute block" style={style}>
            <span className="bp-sway-x block" style={down ? {
              animationDuration: `${1.6 + (i % 5) * 0.34}s`,
              animationDelay: `${-i * 0.83}s`,
            } : undefined}>
              <Petal
                tone={(i % 3) as 0 | 1 | 2}
                className="bp-flutter w-full"
                style={{ animationDuration: `${2.2 + (i % 4) * 0.55}s`, animationDelay: `${-i * 0.37}s` }}
              />
            </span>
          </span>
        );
      })}
    </span>
  );
}

/**
 * One of the painting's boughs, alive in the breeze: it sways from its cut
 * corner on two slow rhythms at once (`bp-sway`, `bp-sway-b`), so it never
 * swings like a pendulum, and casts a soft shadow on what is behind it.
 * Put its top outer corner against the frame.
 */
/**
 * Twig tips on each bough (percent of the image), where a single bloom sits and
 * nods on its own rhythm, so the bough moves in more than one piece.
 */
const TIPS = {
  left: [[92, 8, 9], [80, 25, 8], [50, 43, 10], [43, 63, 8], [38, 92, 9]],
  right: [[8, 25, 9], [36, 39, 8], [50, 52, 10], [58, 74, 8], [60, 93, 9]],
} as const;

export function BlossomBough({ side, className, delay = 0, shadow = true, blooms = false }: { side: "left" | "right"; className?: string; delay?: number; shadow?: boolean; blooms?: boolean }) {
  const origin = side === "left" ? "0 0" : "100% 0";
  return (
    <span aria-hidden className={cn("pointer-events-none block", className)}>
      <span className="bp-sway block" style={{ transformOrigin: origin, animationDelay: `${delay}s` }}>
        <span className="bp-sway-b relative block" style={{ transformOrigin: origin, animationDelay: `${delay * 1.7 - 1}s` }}>
          {shadow && (
            <img
              src={BLOSSOM.shadow[side]}
              alt=""
              draggable={false}
              className="absolute inset-0 block h-auto w-full max-w-none translate-x-[1.5%] translate-y-[3.5%] opacity-[0.16]"
            />
          )}
          <img src={BLOSSOM.bough[side]} alt="" draggable={false} className="relative block h-auto w-full max-w-none" />
          {blooms &&
            TIPS[side].map(([x, y, w], i) => (
              <img
                key={i}
                src={BLOSSOM.singles[i % 2]}
                alt=""
                draggable={false}
                className="bp-nod absolute block h-auto max-w-none -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, animationDuration: `${2.6 + i * 0.45}s`, animationDelay: `${-i * 0.8}s` }}
              />
            ))}
        </span>
      </span>
    </span>
  );
}

/** Faint silk grain for the door lacquer: a tiny tiled noise, drawn once. */
export const PAVILION_GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9 0.035' numOctaves='2' seed='4'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.35 0 0 0 0 0.3 0 0 0 0.1 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Flat blush the Canva sky settles into below the blossoms. */
export const PAVILION_BLUSH = "#F6DAD6";
/** Soft blush page behind the invitation. */
export const PAVILION_PAGE = "linear-gradient(180deg, #FDF3EE 0%, #FBE4DE 100%)";
/** Gold seal gradient for the doors' monogram. */
export const PAVILION_SEAL = "radial-gradient(circle at 35% 30%, #F5DFA0 0%, #C8A45C 50%, #8A6A1F 100%)";
