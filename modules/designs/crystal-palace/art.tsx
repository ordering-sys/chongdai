/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Fragment, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { ART, LAMPS } from "./palette";

type Look = { className?: string; style?: CSSProperties };

/**
 * The chandelier: the fixture with its candles out, the same fixture lit, and a flame
 * on each wick. All three share one box, so a flame can't leave its candle at any size.
 * `lit` alone draws only the lit one (a still picture).
 */
export function Chandelier({ className, style, lazy = false, small = false, still = false }: Look & { lazy?: boolean; small?: boolean; still?: boolean }) {
  const sizes = small ? "200px" : "(min-width: 480px) 460px, 96vw";
  const loading = lazy ? "lazy" : "eager";
  return (
    <span aria-hidden className={cn("cp-chandelier", className)} style={style}>
      {!still && <img src={ART.chandelier.src} srcSet={ART.chandelier.srcSet} sizes={sizes} alt="" loading={loading} decoding="async" />}
      <img src={ART.chandelierLit.src} srcSet={ART.chandelierLit.srcSet} sizes={sizes} alt="" loading={loading} decoding="async" className="cp-glass cp-glass-in" />
      <img src={ART.chandelierLit.src} srcSet={ART.chandelierLit.srcSet} sizes={sizes} alt="" loading={loading} decoding="async" className="cp-glass cp-glass-out" />
      {LAMPS.map((l, i) => (
        <span key={i} className="cp-lamp" style={{ left: `${l.x}%`, top: `${l.y}%`, "--s": l.s, "--tier": l.tier } as CSSProperties}>
          <img src={ART.flame} alt="" loading={loading} />
        </span>
      ))}
    </span>
  );
}

/** The pear-cut pendant on its silver loop; `cp-pendant-on` is the same stone with a light inside it. */
export function Pendant({ className, style, lazy = false }: Look & { lazy?: boolean }) {
  const loading = lazy ? "lazy" : "eager";
  return (
    <span aria-hidden className={cn("cp-pendant", className)} style={style}>
      <img src={ART.pendant} alt="" loading={loading} decoding="async" />
      <img src={ART.pendantLit} alt="" loading={loading} decoding="async" className="cp-pendant-on" />
    </span>
  );
}

/** The diamond-cut portrait frame, drawn over whatever stands in its opening. */
export function PortraitFrame({ className, lazy = false, sizes = "(min-width: 480px) 330px, 66vw" }: Look & { lazy?: boolean; sizes?: string }) {
  return <img src={ART.frame.src} srcSet={ART.frame.srcSet} sizes={sizes} alt="" aria-hidden loading={lazy ? "lazy" : "eager"} decoding="async" className={cn("cp-frame", className)} />;
}

/** Gardenia with its leaves and one bud, on its own soft shadow. */
export function Gardenia({ className, style, lazy = true, sizes = "180px" }: Look & { lazy?: boolean; sizes?: string }) {
  return <img src={ART.gardenia.src} srcSet={ART.gardenia.srcSet} sizes={sizes} alt="" aria-hidden loading={lazy ? "lazy" : "eager"} decoding="async" className={cn("pointer-events-none block max-w-none", className)} style={style} />;
}

/** Khmer words broken only at their own spaces (names, the list of titles in the invitation sentence): browsers guess where Khmer words end, and guess wrong here. */
export function KmName({ children, className }: { children: string; className?: string }) {
  return children.trim().split(/\s+/).map((word, i) => <Fragment key={i}>{i > 0 && " "}<span className={cn("inline-block max-w-full", className)}>{word}</span></Fragment>);
}

/** A fine silver line with one small cut stone on it. */
export function Rule({ className }: Look) {
  return <span aria-hidden className={cn("cp-rule", className)} />;
}
