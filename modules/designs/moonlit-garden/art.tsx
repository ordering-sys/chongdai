/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Fragment, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { ART } from "./palette";

type Look = { className?: string; style?: CSSProperties };

/** The engraved silver crescent. It cradles what is placed on it: lower left, open to the upper right. */
export function Crescent({ className, style, sizes = "340px", lazy = true }: Look & { sizes?: string; lazy?: boolean }) {
  return <img src={ART.crescent.src} srcSet={ART.crescent.srcSet} sizes={sizes} alt="" aria-hidden loading={lazy ? "lazy" : "eager"} decoding="async" className={cn("block aspect-square max-w-none", className)} style={style} />;
}

/** One raceme of wisteria on its twig, with leaves. */
export function Branch({ className, style, sizes = "160px" }: Look & { sizes?: string }) {
  return <img src={ART.branch.src} srcSet={ART.branch.srcSet} sizes={sizes} alt="" aria-hidden loading="lazy" decoding="async" className={cn("block max-w-none", className)} style={style} />;
}

/** A loose petal, flat on whatever it fell on. */
export function Petal({ kind = 0, className }: { kind?: 0 | 1; className?: string }) {
  return <img src={ART.petals[kind]} alt="" aria-hidden loading="lazy" decoding="async" className={cn("pointer-events-none absolute z-2 max-w-none", className)} />;
}

/** A Khmer name, broken only at its own spaces: browsers guess where Khmer words end, and guess wrong inside names. */
export function KmName({ children, className }: { children: string; className?: string }) {
  return children.trim().split(/\s+/).map((word, i) => <Fragment key={i}>{i > 0 && " "}<span className={cn("inline-block max-w-full", className)}>{word}</span></Fragment>);
}

/** A firefly: a small warm body and the light round it (theme.css). */
export function Firefly({ className, style }: Look) {
  return <span aria-hidden className={cn("mg-fly", className)} style={style} />;
}

/** A thin silver line that thins out at both ends, like light on water. */
export function WaterLine({ className }: Look) {
  return <span aria-hidden className={cn("mg-waterline block h-[1.5px]", className)} />;
}

/** The fine silver curve along the top of a sheet of paper. */
export function PaperCurve() {
  return <span aria-hidden className="mg-paper-curve" />;
}
