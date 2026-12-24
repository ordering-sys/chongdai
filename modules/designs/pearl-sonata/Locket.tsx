"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { ART } from "./palette";
import { Photo, usePhotographs } from "./Photographs";
import type { Side } from "./pair";

/** A plate of the locket's own gold in place of a photograph: a camellia, or the couple's initials when there is only one photo. */
function Plate({ initials }: { initials?: string[] }) {
  return (
    <span aria-hidden className="ps-engraved">
      <img src={initials ? ART.platePlain : ART.plateCamellia} width={474} height={618} alt="" loading="lazy" decoding="async" />
      {initials && <span lang="en" className={cn(serif.className, "lang-both")}>{initials[0]}<small>&amp;</small>{initials[1]}</span>}
    </span>
  );
}

/**
 * What is mounted in one half. A new print goes in behind the rim from its outer side, over
 * the old one, with the shade of its paper edge moving along with it (theme.css); the other
 * half has no part in it. When somebody chooses quickly, each print simply goes in over the
 * last one shown.
 */
function Mounted({ side, index, initials }: { side: Side; index: number | null; initials: string[] }) {
  const { shots } = usePhotographs();
  const [prints, setPrints] = useState({ now: index, under: undefined as number | null | undefined, count: 0 });
  if (prints.now !== index) setPrints({ now: index, under: prints.now, count: prints.count + 1 });
  const print = (i: number | null) => (i === null || !shots[i] ? <Plate initials={shots.length === 1 ? initials : undefined} /> : <Photo src={shots[i].src} alt={shots[i].alt} />);
  return (
    <span className="ps-oval">
      {prints.under !== undefined && <span aria-hidden className="ps-mounted">{print(prints.under)}</span>}
      <span key={prints.count} data-from={side ? "right" : "left"} onAnimationEnd={() => setPrints((p) => ({ ...p, under: undefined }))} className={cn("ps-mounted", prints.count > 0 && "ps-goes-in")}>{print(prints.now)}</span>
    </span>
  );
}

/**
 * The rose-gold locket, open: two halves on one hinge. The metal lies over the photographs and
 * never moves with them. `small`: the one on the table at the end, showing the same pair.
 */
export function Locket({ initials, small = false }: { initials: string[]; small?: boolean }) {
  const { pair } = usePhotographs();
  return (
    <span className={cn("ps-locket", small && "ps-locket-small")}>
      <span aria-hidden className="ps-locket-shadow" />
      {([0, 1] as const).map((side) => (
        <span key={side} data-half={side ? "right" : "left"} className="ps-half" style={{ "--way": side ? 1 : -1 } as CSSProperties}>
          <Mounted side={side} index={pair[side]} initials={initials} />
          <img src={side ? ART.locketRight : ART.locketLeft} width={618} height={708} alt="" aria-hidden loading="lazy" decoding="async" className="ps-rim" />
        </span>
      ))}
      <img src={ART.locketHinge} width={112} height={280} alt="" aria-hidden loading="lazy" decoding="async" className="ps-hinge" />
      {small && <span aria-hidden className="ps-clasp-light" />}
    </span>
  );
}
