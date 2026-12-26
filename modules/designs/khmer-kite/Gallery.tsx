"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { galleryFilm, lengthOf, type GalleryFilm } from "./galleryFilm";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { Kite, Picture } from "./Pictures";

/**
 * "The Paper Messengers": the photographs, printed on thin white paper, ride up the two kite
 * lines as the guest scrolls (./galleryFilm.ts). Each rests in front of the guest, large and
 * still, before the wind takes it on; at the end all of them stand on the lines together. A tap
 * shows one on the full screen. Without the film they stand clear on the page, one under the
 * other. Without any, only the editor's marker is left.
 */
export function Gallery() {
  const { shots, index, arrive, follow, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  // The first two are fetched as the gallery comes near, each other one when the one before it has its turn.
  const [near, setNear] = useState(false);
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<GalleryFilm | null>(null);
  const n = shots.length;

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced || n === 0) return;
    // A browser that can't draw keeps the still page.
    if (!scene.querySelector("canvas")?.getContext("2d")) return;
    whole.dataset.film = "";
    const playing = galleryFilm(whole, scene, n, arrive);
    film.current = playing;
    // What had already come before the film began.
    for (const box of scene.querySelectorAll<HTMLElement>(".kk-print")) {
      const img = box.querySelector("img");
      if (img?.complete && img.currentSrc && img.naturalWidth) playing.ready(Number(box.dataset.i), img);
    }
    follow((i) => { playing.go(i); scene.querySelector<HTMLElement>(`.kk-print[data-i="${i}"] button`)?.focus({ preventScroll: true }); });
    return () => { playing.stop(); film.current = null; follow(null); delete whole.dataset.film; };
  }, [reduced, n, arrive, follow]);

  useEffect(() => {
    if (!reel.current) return;
    const coming = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); coming.disconnect(); } }, { rootMargin: "200% 0px" });
    coming.observe(reel.current);
    return () => coming.disconnect();
  }, [n]);

  const [reached, setReached] = useState(1);
  if (index + 2 > reached) setReached(index + 2);
  const came = useCallback((i: number, img: HTMLImageElement | null) => { film.current?.ready(i, img); setReached((r) => Math.max(r, i + 1)); }, []);

  if (n === 0) return <div data-preview-section="gallery" />;
  // Reached with the Tab key, a photograph comes to the moment when it rests in front.
  const reach = (e: FocusEvent<HTMLElement>, i: number) => { if (film.current && e.currentTarget.matches(":focus-visible") && !film.current.clear(i)) film.current.go(i); };

  return (
    <>
      <div data-preview-section="gallery" />
      <section ref={reel} id="kk-gallery" aria-labelledby="kk-gallery-title" className="kk-geo kk-reel kk-gallery" style={{ "--len": lengthOf(n) } as CSSProperties}>
        {/* Where a link to a photo takes the page. */}
        <span id="kk-photos" className="kk-anchor" />
        {shots.map((shot, i) => <span key={shot.id} id={`kk-photo-${i}`} className="kk-anchor" />)}
        <div ref={stage} className="kk-stage kk-air">
          <div aria-hidden className="kk-air-sky"><Picture art="sky" /></div>
          <img src={ART.cloud} width={1000} height={642} alt="" aria-hidden loading="lazy" decoding="async" className="kk-cloud kk-air-cloud" />
          <img src={ART.cloud} width={1000} height={642} alt="" aria-hidden loading="lazy" decoding="async" className="kk-cloud kk-air-cloud" />
          <canvas aria-hidden className="kk-lines" />
          <Kite name="red" /><Kite name="white" />
          <h2 id="kk-gallery-title" className="kk-air-title">
            <span lang="km" className="block font-moul leading-[1.95]">រូបភាពអនុស្សាវរីយ៍</span>
            <span lang="en" className={cn(serif.className, "block leading-[1.25]")}>Photographs</span>
          </h2>
          <div className="kk-prints">
            {shots.map((shot, i) => (
              <div key={shot.id} data-i={i} className="kk-print">
                <span aria-hidden className="kk-spar" />
                <button type="button" aria-haspopup="dialog" aria-label={km ? `មើលរូបភាពទី${num(i + 1)} ពេញអេក្រង់` : `View photo ${i + 1} full screen`} onClick={() => enlarge(i)} onFocus={(e) => reach(e, i)} className="kk-open-photo kk-print-paper">
                  {((near && i <= reached) || reduced) && <Photo src={shot.src} alt={shot.alt} eager onReady={(img) => came(i, img)} />}
                </button>
                <i aria-hidden className="kk-clip" data-side="left" /><i aria-hidden className="kk-clip" data-side="right" />
              </div>
            ))}
          </div>
          <p aria-live="polite" className="kk-count-photos"><span aria-hidden className={cn("lang-both", !km && serif.className)}>{num(index + 1)} / {num(n)}</span><span className="sr-only"><span lang="km">រូបទី{num(index + 1)} ក្នុងចំណោម {num(n)}</span><span lang="en">Photo {index + 1} of {n}</span></span></p>
        </div>
        <div aria-hidden className="kk-run" />
      </section>
    </>
  );
}
