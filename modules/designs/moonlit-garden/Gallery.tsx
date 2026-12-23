"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { useState } from "react";
import { cn } from "@/lib/cn";
import { GuestReveal } from "@/modules/guest/components/reveal";
import { ExpandMark, Photo, PhotoButton, type Shot } from "./Viewer";

/**
 * One photo above the water. It keeps its own shape within `min` and `max` (width
 * over height); the full photo is in the viewer. `mirror`: a narrow strip of its lowest
 * edge lies under it, so no face is ever shown upside down.
 */
function Print({ shot, index, min, max, mirror, className, onRatio }: { shot: Shot; index: number; min: number; max: number; mirror?: boolean; className?: string; onRatio?: (r: number) => void }) {
  const [ratio, setRatio] = useState(Math.min(max, 0.8));
  const [broken, setBroken] = useState(false);
  return (
    <div className={className}>
      <PhotoButton index={index} className="relative w-full overflow-hidden rounded-[6px]">
        <span className="block" style={{ aspectRatio: Math.min(max, Math.max(min, ratio)) }}>
          <Photo src={shot.src} alt={shot.alt} onRatio={(r) => { setRatio(r); onRatio?.(r); }} className="size-full object-cover object-[50%_32%]" />
        </span>
        <ExpandMark />
      </PhotoButton>
      {mirror && !broken && <span aria-hidden className="mg-mirror block"><img src={shot.src} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} /></span>}
    </div>
  );
}

/** A portrait and a smaller print beside it. If the first turns out to be a wide photo it takes the full width instead, so nobody in it is cut off. */
function Pair({ shots, at, flip }: { shots: Shot[]; at: number; flip: boolean }) {
  const [wide, setWide] = useState(false);
  return (
    <GuestReveal className={cn("flex gap-4", wide ? "flex-col" : "items-end", !wide && flip && "flex-row-reverse")}>
      <Print shot={shots[at]} index={at} min={0.62} max={wide ? 1.8 : 0.86} onRatio={(r) => setWide(r > 1.35)} className={wide ? "w-full" : "w-[59%]"} />
      <Print shot={shots[at + 1]} index={at + 1} min={0.7} max={wide ? 1.5 : 1.1} className={wide ? cn("w-[64%]", !flip && "self-end") : "mb-10 min-w-0 flex-1"} />
    </GuestReveal>
  );
}

/**
 * The photographs: one uninterrupted lead, then pairs (a portrait and a smaller
 * print beside it, taking turns) with a full-width photo between them. Two photos are
 * simply a pair, one stands alone, none leaves the section out.
 */
export function Gallery({ shots }: { shots: Shot[] }) {
  const rows: number[][] = [];
  for (let i = 0; i < shots.length; ) {
    // Pairs come second, fourth… and never leave one photo waiting alone in half a row.
    const pair = (rows.length % 2 === 1 || shots.length === 2) && shots.length - i >= 2;
    rows.push(pair ? [i, i + 1] : [i]);
    i += pair ? 2 : 1;
  }
  return (
    <div className="flex flex-col gap-9">
      {rows.map((row, r) => {
        if (row.length === 1) {
          return (
            <GuestReveal key={r}>
              <Print shot={shots[row[0]]} index={row[0]} min={0.72} max={1.8} mirror={r === 0} />
            </GuestReveal>
          );
        }
        return <Pair key={r} shots={shots} at={row[0]} flip={r % 4 === 3} />;
      })}
    </div>
  );
}
