/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Fragment, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { ART, LEAVES, type LeafKind } from "./palette";

type Look = { className?: string; style?: CSSProperties };

/** The shadow pictures have a soft margin round the leaf: this much of its longer side. */
const SHADOW_MARGIN = 26 / 140;

/**
 * One pressed-flat maple leaf on its own shadow. The box is the leaf's; `--w` (or a
 * width class) sizes it, and it turns about the end of its stem unless told otherwise.
 */
export function Leaf({ kind, large = false, lazy = true, shadow = true, className, style }: Look & { kind: LeafKind; large?: boolean; lazy?: boolean; shadow?: boolean }) {
  const l = LEAVES[kind], m = SHADOW_MARGIN * Math.max(l.w, l.h);
  const loading = lazy ? "lazy" : "eager";
  return (
    <span aria-hidden className={cn("as-leaf", className)} style={{ aspectRatio: `${l.w} / ${l.h}`, transformOrigin: l.stem, ...style }}>
      {shadow && <img src={l.shadow} alt="" loading={loading} decoding="async" className="as-leaf-shadow" style={{ inset: `${(-100 * m) / l.h}% ${(-100 * m) / l.w}%`, width: `${100 + (200 * m) / l.w}%`, height: `${100 + (200 * m) / l.h}%` }} />}
      <img src={large ? l.large : l.small} alt="" loading={loading} decoding="async" className="as-leaf-face" />
    </span>
  );
}

/** The copper dahlia, seen from the front, on its own shadow. */
export function Dahlia({ className, style, lazy = true, small = false }: Look & { lazy?: boolean; small?: boolean }) {
  return <img src={small ? ART.dahlia.small : ART.dahlia.src} alt="" aria-hidden loading={lazy ? "lazy" : "eager"} decoding="async" className={cn("as-dahlia pointer-events-none block max-w-none", className)} style={style} />;
}

/** Khmer words broken only at their own spaces (names, the list of titles in the invitation sentence): browsers guess where Khmer words end, and guess wrong here. */
export function KmName({ children, className }: { children: string; className?: string }) {
  return children.trim().split(/\s+/).map((word, i) => <Fragment key={i}>{i > 0 && " "}<span className={cn("inline-block max-w-full", className)}>{word}</span></Fragment>);
}

/** Five staff lines, `gap` px apart. They fade towards both ends; `taper` draws them together into one line instead. */
export function Staff({ className, style, gap = 6, taper = false }: Look & { gap?: number; taper?: boolean }) {
  const h = gap * 4 + 2;
  if (taper) {
    return (
      <svg aria-hidden viewBox="0 0 300 26" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1" className={className} style={style}>
        {[1, 7, 13, 19, 25].map((y, i) => <path key={y} d={`M0 ${y} C 70 ${y} 96 ${13 + (y - 13) * 0.5} 150 ${13 + (i - 2) * 0.3} S 230 ${13 + (y - 13) * 0.5} 300 ${y}`} vectorEffect="non-scaling-stroke" opacity={i === 2 ? 0.95 : 0.6} />)}
      </svg>
    );
  }
  return <span aria-hidden className={cn("as-staff block", className)} style={{ height: h, "--gap": `${gap}px`, ...style } as CSSProperties} />;
}

/** The couple's initials on a brass roundel. Latin letters in both languages: a Khmer name can't be cut to one letter. */
export function Monogram({ groomEn, brideEn, className }: { groomEn: string; brideEn: string; className?: string }) {
  const letter = (s: string) => /^[A-Za-z]/.exec(s.trim().split(/\s+/).at(-1) ?? "")?.[0].toUpperCase();
  const a = letter(groomEn), b = letter(brideEn);
  if (!a || !b) return null;
  return (
    <span aria-hidden className={cn("lang-both as-roundel", serif.className, className)}>
      {a}<span className="mx-[0.06em] text-[0.62em] italic">&amp;</span>{b}
    </span>
  );
}

/** Brass photo corners on whatever box they are put in. */
export function Corners({ className }: { className?: string }) {
  return <span aria-hidden className={cn("as-corners", className)}><span /><span /><span /><span /></span>;
}
