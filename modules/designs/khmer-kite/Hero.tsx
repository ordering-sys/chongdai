"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { preload } from "react-dom";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { heroFilm, type HeroFilm } from "./heroFilm";
import { ART, areLong, type Names } from "./palette";
import { PhotoButton } from "./Photographs";
import { HighSky, Tag } from "./Scene";
import { Couple } from "./text";
import { FirstWords } from "./Words";

/** Broader than this, a photo gets the wide frame: nobody at the edge of a group is cut off. */
const WIDE = 1.2;
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The first scene: two kites, their lines crossing once, and the couple's portrait above the
 * crossing; then the way down through the clouds, whose white is the paper of the letter
 * (./heroFilm.ts). `children`, the letter, comes up through that white.
 *
 * Before the tap the kites wait by CSS (scene.css), for as long as the shared doors are there.
 * A page without them (previews, the Basic plan) is simply the settled sky. Without a photo, or
 * with one that can't be loaded, the names stand on the paper.
 */
export function Hero({ names, date, type, photo, alt, children }: { names: Names; date: string; type: EventType; photo?: string; alt: string; children?: ReactNode }) {
  for (const src of [ART.kite.white, ART.kite.red]) preload(src, { as: "image", fetchPriority: "high" });
  const reduced = useReducedMotion();
  const opened = useContext(DoorsOpenContext);
  // The photo that could not be loaded, so that another one (in the editor) gets its own chance.
  const [failed, setFailed] = useState<string | null>(null);
  // The photo's own shape is known once it has loaded: until then the frame waits below the screen or keeps its upright shape.
  const [ratio, setRatio] = useState(0.8);
  const reel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const film = useRef<HeroFilm | null>(null);
  const before = useRef(!opened);
  const hasPhoto = !!photo && failed !== photo;
  const wide = hasPhoto && ratio > WIDE;

  useBeforePaint(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene) return;
    if (!reduced) whole.dataset.film = "";
    const playing = heroFilm(whole, scene, { still: !!reduced, waiting: before.current });
    film.current = playing;
    return () => { playing.stop(); film.current = null; delete whole.dataset.film; };
  }, [reduced]);

  // In the same frame as the doors: the kites set off from just where they waited.
  useBeforePaint(() => {
    if (!opened || !before.current) return;
    before.current = false;
    film.current?.open();
  }, [opened]);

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
    setRatio(img.naturalWidth / img.naturalHeight);
  }, []);

  return (
    <div ref={reel} className="kk-geo kk-reel kk-first" data-long={areLong(names)}>
      <section ref={stage} aria-label={`${names.groomEn} & ${names.brideEn}`} data-photo={hasPhoto ? undefined : "none"} data-wide={wide || undefined} className="kk-stage">
        <HighSky
          tag={<Tag names={names} />}
          photo={hasPhoto ? (
            <PhotoButton index={0}>
              <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(photo)} />
            </PhotoButton>
          ) : <span aria-hidden className="kk-plate"><Couple names={names} size="calc(var(--fw) * 0.1)" sizeEn="calc(var(--fw) * 0.15)" room="var(--fw) * 0.72" floor={14} /></span>}
          words={<FirstWords type={type} names={names} date={date} />}
        >
          <img src={ART.cloud} width={1000} height={642} alt="" aria-hidden data-cloud="left" className="kk-cloud kk-near" />
          <img src={ART.cloud} width={1000} height={642} alt="" aria-hidden data-cloud="right" className="kk-cloud kk-near" />
          <span aria-hidden className="kk-white"><img src={ART.bank} width={2000} height={700} alt="" /></span>
        </HighSky>
      </section>
      <div aria-hidden className="kk-run" />
      {children}
    </div>
  );
}
