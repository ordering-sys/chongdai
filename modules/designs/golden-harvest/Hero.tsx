"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { EventType } from "@/lib/event-types";
import { clamp } from "./film";
import { heroFilm } from "./heroFilm";
import { ART, areLong, type Names } from "./palette";
import { PhotoButton } from "./Photographs";
import { Shelter } from "./Scene";
import { Couple } from "./text";
import { FirstWords } from "./Words";

/** Broader than this, a photo gets the low, wide frame, in its own shape: nobody at the edge of a group is cut off. */
const WIDE = 0.92;

/**
 * The first scene: the couple's portrait in a woven frame, hanging in the shade of the field
 * shelter, and the walk from there through the rice to the letter (./heroFilm.ts). `children`,
 * the letter, comes up on the paper behind the rice.
 *
 * How the sun comes up is CSS (scene.css), for as long as the shared doors are there. A page
 * without them (previews, the Basic plan) is simply in the morning. Without a photo, or with
 * one that can't be loaded, the frame holds the names, over the field.
 */
export function Hero({ names, date, type, photo, alt, greeted, children }: { names: Names; date: string; type: EventType; photo?: string; alt: string; greeted: boolean; children?: ReactNode }) {
  preload(ART.near, { as: "image" });
  const reduced = useReducedMotion();
  // The photo that could not be loaded, so that another one (in the editor) gets its own chance.
  const [failed, setFailed] = useState<string | null>(null);
  // The photo's own shape is known once it has loaded; until then the frame is empty, so it never changes shape in view.
  const [shape, setShape] = useState<{ ratio: number; late: boolean } | null>(null);
  const reel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const hasPhoto = !!photo && failed !== photo;
  const wide = hasPhoto && !!shape && shape.ratio > WIDE;

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    let timer = 0;
    const still = () => { window.clearTimeout(timer); delete scene.dataset.wind; };
    // "The Wind Across the Field" (scene.css): once for each time the guest comes back to the top.
    const end = heroFilm(whole, scene, { away: still, home: () => { still(); scene.dataset.wind = ""; timer = window.setTimeout(still, 1250); } });
    return () => { end(); still(); delete whole.dataset.film; };
  }, [reduced]);

  // An ornament that can't be loaded leaves nothing behind, not the browser's broken-image box.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const hide = (img: EventTarget | null) => { if (img instanceof HTMLImageElement && !img.alt) img.style.display = "none"; };
    for (const img of el.querySelectorAll("img")) if (img.complete && !img.naturalWidth && img.currentSrc) hide(img);
    const over = new AbortController();
    el.addEventListener("error", (e) => hide(e.target), { capture: true, signal: over.signal });
    return () => over.abort();
  }, []);

  const measure = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    // A photo that failed before React took over the page never fires `error` again.
    if (!img.naturalWidth) return setFailed(img.getAttribute("src"));
    const late = Number(getComputedStyle(img.closest("button")!).opacity) < 0.1;
    setShape((was) => ({ ratio: img.naturalWidth / img.naturalHeight, late: was ? was.late : late }));
  }, []);

  return (
    <div ref={reel} className="gh-geo gh-reel gh-first" data-long={areLong(names)} data-greeted={greeted || undefined}>
      <section
        ref={stage}
        aria-label={`${names.groomEn} & ${names.brideEn}`}
        data-photo={!hasPhoto ? "none" : !shape ? "waiting" : shape.late ? "shown" : undefined}
        data-wide={wide || undefined}
        className="gh-stage"
        style={wide ? ({ "--ratio": clamp(shape!.ratio, WIDE, 1.9) } as CSSProperties) : undefined}
      >
        <Shelter
          film
          photo={hasPhoto ? (
            <PhotoButton index={0}>
              <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(photo)} />
            </PhotoButton>
          ) : <span aria-hidden className="gh-plate"><Couple names={names} size="calc(var(--ow) * 0.105)" sizeEn="calc(var(--ow) * 0.15)" room="var(--ow) * 0.86" floor={15} /></span>}
          words={<FirstWords type={type} names={names} date={date} />}
        />
      </section>
      <div aria-hidden className="gh-run" />
      {children}
    </div>
  );
}
