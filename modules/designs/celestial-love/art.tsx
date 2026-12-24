/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Fragment, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { ART } from "./palette";

type Look = { className?: string; style?: CSSProperties };

/** A blush cosmos seen from the front. */
export function Cosmos({ className, style, lazy = true, small = false }: Look & { lazy?: boolean; small?: boolean }) {
  return <img src={small ? ART.cosmos.small : ART.cosmos.src} alt="" aria-hidden loading={lazy ? "lazy" : "eager"} decoding="async" className={cn("pointer-events-none block max-w-none", className)} style={style} />;
}

/** Cosmos stems with a bud, a bloom from the side and fine leaves. The bottom edge is cut: it always goes off a page's edge. */
export function Spray({ className, style, lazy = true, small = false }: Look & { lazy?: boolean; small?: boolean }) {
  return <img src={small ? ART.spray.small : ART.spray.src} alt="" aria-hidden loading={lazy ? "lazy" : "eager"} decoding="async" className={cn("pointer-events-none block max-w-none", className)} style={style} />;
}

/** A four-pointed star with thin sides, as an atlas prints a bright one. In units of its own radius `r`, round 0, 0. */
export const starPath = (r: number) => `M0 ${-r}Q${r * 0.12} ${-r * 0.12} ${r} 0Q${r * 0.12} ${r * 0.12} 0 ${r}Q${-r * 0.12} ${r * 0.12} ${-r} 0Q${-r * 0.12} ${-r * 0.12} 0 ${-r}z`;

/** One of the pair: the first star is champagne, the second blush. */
export function PairStar({ second = false, r = 15 }: { second?: boolean; r?: number }) {
  return (
    <>
      <circle r={r * 1.7} fill={second ? "url(#cl-glow-2)" : "url(#cl-glow-1)"} />
      <path d={starPath(r)} fill={second ? "#F3CCD9" : "#F0DDB4"} />
      <circle r={r * 0.2} fill="#FFFDF8" />
    </>
  );
}

/** The two stars' soft light. Every svg that draws a PairStar holds these itself: a gradient inside a hidden svg can't be used by another. */
export function PairGlows() {
  return (
    <defs>
      {(["#F0D9A8", "#EFB9CC"] as const).map((c, i) => (
        <radialGradient key={c} id={`cl-glow-${i + 1}`}><stop offset="0" stopColor={c} stopOpacity="0.55" /><stop offset="0.4" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
      ))}
    </defs>
  );
}

/** Khmer words broken only at their own spaces (names, the list of titles in the invitation sentence): browsers guess where Khmer words end, and guess wrong here. */
export function KmName({ children, className }: { children: string; className?: string }) {
  return children.trim().split(/\s+/).map((word, i) => <Fragment key={i}>{i > 0 && " "}<span className={cn("inline-block max-w-full", className)}>{word}</span></Fragment>);
}

/** Two crossed orbits, blind-embossed in the paper: a light edge beside a slightly dark one. */
export function EmbossedOrbits({ className, style }: Look) {
  const rings = [36, -36].map((r) => <ellipse key={r} cx="150" cy="150" rx="146" ry="94" transform={`rotate(${r} 150 150)`} />);
  return (
    <svg aria-hidden viewBox="0 0 300 300" fill="none" strokeWidth="1.4" className={cn("pointer-events-none", className)} style={style}>
      <g stroke="#C9BD9F" strokeOpacity="0.55">{rings}</g>
      <g stroke="#FFFFFF" strokeOpacity="0.9" transform="translate(1.2 1.4)">{rings}</g>
    </svg>
  );
}
