"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size; design art is sized by CSS */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ART } from "./palette";

/** Broader or taller than these, a photograph gets a velvet mat inside the frame instead of a sliver of a frame. */
const TALLEST = 0.62, BROADEST = 1.75;

/** The lotus crest with the sapphire that was the doors' clasp (`.sn-crown-jewel`: Doors.tsx brings it here). */
export function Crown({ eager = false, className }: { eager?: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn("sn-crown", className)}>
      <img src={ART.crest} width={640} height={180} alt="" loading={eager ? "eager" : "lazy"} />
      <span className="sn-crown-jewel"><img src={ART.jewel} width={320} height={368} alt="" loading={eager ? "eager" : "lazy"} /><i className="sn-spark" /></span>
    </span>
  );
}

/**
 * "The Sapphire Crown": the couple's photograph, whole and in its own proportions, in a gold and
 * pearl rim under the crown. The photograph itself never moves; only the light goes round the
 * rim (./heroFilm.ts). Its box keeps its size while the picture loads, so nothing shifts.
 * Without a photograph the names (`children`) lie on the velvet.
 */
export function Portrait({ src, alt, eager = true, children }: { src?: string; alt: string; eager?: boolean; children?: ReactNode }) {
  const [shape, setShape] = useState(1.3);
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // The browser may have the picture, or have given up on it, before React takes over the page.
  useEffect(() => {
    const el = img.current;
    if (!el) return;
    const look = () => { if (!el.complete) return; if (el.naturalWidth) setShape(el.naturalWidth / el.naturalHeight); else if (el.currentSrc) setFailed(true); };
    const first = requestAnimationFrame(look);
    return () => cancelAnimationFrame(first);
  }, [src]);
  const shown = src && !failed, ratio = shown ? Math.min(BROADEST, Math.max(TALLEST, shape)) : 1.15;
  return (
    <div className="sn-slot">
      <div className="sn-frame" style={{ "--r": ratio.toFixed(4) } as CSSProperties}>
        <Crown eager={eager} />
        <span aria-hidden className="sn-frame-shadow" />
        <div className="sn-pane">
          {shown
            ? <img ref={img} src={src} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} onLoad={(e) => setShape(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)} onError={() => setFailed(true)} />
            : <div className="sn-pane-names">{children}</div>}
        </div>
        <span aria-hidden className="sn-rim" />
        <span aria-hidden className="sn-rim-light"><i /></span>
      </div>
    </div>
  );
}
