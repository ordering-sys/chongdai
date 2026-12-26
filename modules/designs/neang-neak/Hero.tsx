"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { preload } from "react-dom";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { EventType } from "@/lib/event-types";
import { heroFilm } from "./heroFilm";
import { Legend } from "./Legend";
import { ART, areLong, type Names } from "./palette";
import { PhotoButton } from "./Photographs";
import { Medal, Pool } from "./Scene";
import { Couple } from "./text";
import { FirstWords } from "./Words";

/** Broader than this, a photo gets the low, wide arch: nobody at the edge of a group is cut off. */
const WIDE = 1.02;

/**
 * The first scene: the couple's portrait under the Twin Naga Arch in the pool, the way through
 * it and down into the water, and the legend of the golden cloth (./heroFilm.ts). `children`,
 * the letter, comes up after it with that cloth as its border.
 *
 * How the page rises out of the water is CSS (scene.css), for as long as the shared doors are
 * there. A page without them (previews, the Basic plan) is simply in the morning. Without a
 * photo, or with one that can't be loaded, the arch holds the names on pearl ivory.
 */
export function Hero({ names, date, type, photo, alt, greeted, children }: { names: Names; date: string; type: EventType; photo?: string; alt: string; greeted: boolean; children?: ReactNode }) {
  preload(ART.arch.tall, { as: "image", fetchPriority: "high" });
  const reduced = useReducedMotion();
  // The photo that could not be loaded, so that another one (in the editor) gets its own chance.
  const [failed, setFailed] = useState<string | null>(null);
  // The photo's own shape is known once it has loaded; until then the arch is not shown (scene.css). One
  // that takes too long finds the tall arch already standing, and is shown in that: it never changes shape in view.
  const [shape, setShape] = useState<{ ratio: number; late: boolean; tall: boolean } | null>(null);
  const reel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const hasPhoto = !!photo && failed !== photo;
  const wide = hasPhoto && !!shape && !shape.tall && shape.ratio > WIDE;

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    let timer = 0;
    const still = () => { window.clearTimeout(timer); delete scene.dataset.returns; };
    // "The Pearl Returns" (scene.css): once for each whole trip to the closing and back.
    const end = heroFilm(whole, scene, { away: still, home: () => { still(); scene.dataset.returns = ""; timer = window.setTimeout(still, 1100); } });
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
    const tall = getComputedStyle(img.closest(".nn-arch")!).visibility === "visible";
    setShape((was) => ({ ratio: img.naturalWidth / img.naturalHeight, late: was ? was.late : late, tall: was ? was.tall : tall }));
  }, []);

  return (
    <div ref={reel} className="nn-geo nn-reel nn-first" data-long={areLong(names)} data-greeted={greeted || undefined}>
      <section
        ref={stage}
        aria-label={`${names.groomEn} & ${names.brideEn}`}
        data-photo={!hasPhoto ? "none" : !shape ? "waiting" : shape.late ? "shown" : undefined}
        data-wide={wide || undefined}
        className="nn-stage"
      >
        <Pool
          wide={wide}
          medal={<Medal names={names} />}
          photo={hasPhoto ? (
            <PhotoButton index={0}>
              <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(photo)} />
            </PhotoButton>
          ) : <span aria-hidden className="nn-plate"><Couple names={names} size="calc(var(--aw) * 0.056)" sizeEn="calc(var(--aw) * 0.088)" room="var(--aw) * 0.46" floor={14} /></span>}
          words={<FirstWords type={type} names={names} date={date} />}
        >
          <Legend />
        </Pool>
      </section>
      <div aria-hidden className="nn-run" />
      {children}
    </div>
  );
}
