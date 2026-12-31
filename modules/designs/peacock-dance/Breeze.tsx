"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type CSSProperties } from "react";
import { ART } from "./palette";
import { whileSeen } from "./quiet";

/** Where each blossom falls (% across; never down the middle, where the words are, and on a phone only at the edges), its size (px), how long it takes and how far along it already is (s). */
const FALL = [[6, 25, 15, 3], [16, 17, 19, 12], [26, 21, 17, 7.5], [80, 16, 21, 17], [91, 24, 16, 9.5], [101, 19, 18, 1]] as const;

/**
 * The garden's breeze: plumbago blossoms let go and fall, turning, behind everything there is to read
 * or to look at. It also marks its scene as `data-live` while that is on screen and nothing covers the
 * page; the swaying flowers and the breathing fan (motion.css) move only then.
 */
export function Breeze({ few }: { few?: boolean }) {
  const layer = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const scene = layer.current?.parentElement;
    if (!scene) return;
    const stop = whileSeen(scene, (seen) => scene.toggleAttribute("data-live", seen));
    return () => { stop(); scene.removeAttribute("data-live"); };
  }, []);
  return (
    <span ref={layer} aria-hidden className="pd-air pd-fall">
      {FALL.filter((_, i) => !few || i % 2 === 0).map(([x, size, time, ago]) => (
        <span key={x} style={{ "--x": `${x}%`, "--size": `${size}px`, "--time": `${time}s`, "--ago": `-${ago}s` } as CSSProperties}><img src={ART.floret} width={132} height={132} alt="" /></span>
      ))}
    </span>
  );
}

/** One real feather that floats down beside the words with the guest's scrolling, and back up. */
export const Plume = ({ way }: { way: "letter" | "times" }) => <span aria-hidden className="pd-air pd-plume" data-way={way}><img src={ART.feather} width={330} height={780} alt="" loading="lazy" /></span>;
