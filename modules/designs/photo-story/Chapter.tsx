"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Flight } from "./Flier";
import { ART } from "./palette";
import { Photo, usePhotographs } from "./Photographs";
import { Scene } from "./Scene";

/** Across the foliage above the couple, never low enough to rest on a face. */
const OVER: Record<"left" | "right", [number, number][]> = { left: [[-14, 62], [-2, 32], [14, 11], [46, 7], [80, 12], [114, -4]], right: [[114, 66], [101, 34], [86, 12], [52, 7], [18, 12], [-14, -2]] };

/**
 * A full-width photograph with a chapter's words at its foot, and ivy that parts as the guest
 * arrives. Without the photograph it is a chapter of painted boards with a hellebore of its own,
 * so the story reads the same with none. `flower`: the bud beside the date.
 */
export function Chapter({ photo, alt, index, side, flower, labelledby, children }: { photo?: string; alt: string; index: number; side: "left" | "right"; flower?: boolean; labelledby: string; children: ReactNode }) {
  const { enlarge } = usePhotographs();
  const [r, setR] = useState(0.8);
  const out = side === "left" ? "-44,-26,-9" : "44,-26,9";
  return (
    <Scene air style={{ "--r": r.toFixed(3) } as CSSProperties} className={cn("jg-scene", !photo && "jg-boards")} aria-labelledby={labelledby}>
      {photo
        ? <button type="button" onClick={() => enlarge(index)} data-near className="jg-fill jg-scene-photo"><Photo src={photo} alt={alt} onReady={(img) => { if (img?.naturalHeight) setR(img.naturalWidth / img.naturalHeight); }} className="jg-cover-photo" /></button>
        : !flower && <img src={ART.spray} width={640} height={529} alt="" loading="lazy" data-move="0,-34" className="jg-scene-spray" />}
      {!photo && <div aria-hidden className="jg-beam"><span data-move="260,0" /></div>}
      <div aria-hidden className="jg-scene-ivy" data-side={side}><div data-part={out}><img src={ART.strand} width={460} height={966} alt="" loading="lazy" /></div></div>
      {flower && <div aria-hidden className="jg-scene-bud"><img src={ART.bud} width={420} height={333} alt="" loading="lazy" data-move="-10,-26,-7" /></div>}
      <Flight kind={side === "left" ? "emerald" : "lime"} path={OVER[side]} size={side === "left" ? 70 : 56} />
      <div className="jg-scene-words" data-dark={photo ? "" : undefined}>{children}</div>
    </Scene>
  );
}
