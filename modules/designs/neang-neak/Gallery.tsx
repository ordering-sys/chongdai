"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { galleryFilm, plan, type GalleryFilm } from "./galleryFilm";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { Picture } from "./Pictures";

/** The leaves on the pool. Each comes nearer on its own side as the page goes by, and none lies over a face (./galleryFilm.ts). */
const LEAVES = [0, 1, 2, 3, 0, 3];

/**
 * "The Rising Reflections": one pool at first light, and the photographs come up out of it as
 * the guest scrolls, each over its own reflection (./galleryFilm.ts). A tap on a photograph
 * shows it on the full screen. Without the film, all of them stand clear on the page, one under
 * the other or side by side. Without any, only the editor's marker is left.
 */
export function Gallery() {
  const { shots, index, arrive, follow, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  // The photographs are fetched when the gallery comes near: their shapes decide which of them stand side by side.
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
    for (const box of scene.querySelectorAll<HTMLElement>(".nn-shot")) {
      const img = box.querySelector("img");
      if (img?.complete && img.currentSrc) playing.ready(Number(box.dataset.i), img.naturalWidth ? img : null);
    }
    follow((i) => { playing.go(i); scene.querySelector<HTMLElement>(`.nn-shot[data-i="${i}"] button`)?.focus({ preventScroll: true }); });
    return () => { playing.stop(); film.current = null; follow(null); delete whole.dataset.film; };
  }, [reduced, n, arrive, follow]);

  useEffect(() => {
    if (!reel.current) return;
    const coming = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); coming.disconnect(); } }, { rootMargin: "220% 0px" });
    coming.observe(reel.current);
    return () => coming.disconnect();
  }, [n]);

  const came = useCallback((i: number, img: HTMLImageElement | null) => film.current?.ready(i, img), []);

  if (n === 0) return <div data-preview-section="gallery" />;
  const open = (i: number) => { if (film.current && film.current.risen(i) < 0.6) film.current.go(i); else enlarge(i); };
  // Reached with the Tab key, a photograph comes to the moment when it is clear.
  const reach = (e: FocusEvent<HTMLElement>, i: number) => { if (film.current && e.currentTarget.matches(":focus-visible") && film.current.risen(i) < 0.98) film.current.go(i); };
  const start = plan(Array.from({ length: n }, () => 0.8), false);

  return (
    <>
      <div data-preview-section="gallery" />
      <section ref={reel} id="nn-gallery" aria-labelledby="nn-gallery-title" className="nn-geo nn-reel nn-gallery" style={{ "--len": start.long } as CSSProperties}>
        {/* Where a link to a photo takes the page. */}
        <span id="nn-photos" className="nn-anchor" />
        {shots.map((shot, i) => <span key={shot.id} id={`nn-photo-${i}`} className="nn-anchor" />)}
        <div ref={stage} className="nn-stage nn-garden">
          <span aria-hidden className="nn-garden-sky" />
          <div aria-hidden className="nn-bank"><Picture art="bank" /></div>
          <h2 id="nn-gallery-title" className="nn-garden-title">
            <span lang="km" className="block font-moul leading-[1.95]">រូបភាពអនុស្សាវរីយ៍</span>
            <span lang="en" className={cn(serif.className, "block leading-[1.25]")}>Photographs</span>
          </h2>
          <div className="nn-shots">
            {shots.map((shot, i) => (
              <div key={shot.id} data-i={i} className="nn-shot">
                <button type="button" aria-haspopup="dialog" aria-label={km ? `មើលរូបភាពទី${num(i + 1)} ពេញអេក្រង់` : `View photo ${i + 1} full screen`} onClick={() => open(i)} onFocus={(e) => reach(e, i)} className="nn-open-photo">
                  {(near || reduced) && <Photo src={shot.src} alt={shot.alt} eager onReady={(img) => came(i, img)} className="block size-full object-cover" />}
                </button>
              </div>
            ))}
          </div>
          <div aria-hidden className="nn-pool-water"><Picture art="water" /><span className="nn-depth" /></div>
          <canvas aria-hidden className="nn-reflections" />
          <span aria-hidden className="nn-water-line"><i /><i /></span>
          <span aria-hidden className="nn-leaves">{LEAVES.map((leaf, i) => <img key={i} src={ART.leaves[leaf]} width={leaf % 2 ? 520 : 760} height={[323, 222, 411, 252][leaf]} alt="" loading="lazy" decoding="async" />)}</span>
          <span aria-hidden className="nn-floating"><i /><i /><img src={ART.pearl} width={360} height={369} alt="" loading="lazy" decoding="async" /></span>
          <p aria-live="polite" className="nn-count-photos"><span aria-hidden className={cn("lang-both", !km && serif.className)}>{num(index + 1)} / {num(n)}</span><span className="sr-only"><span lang="km">រូបទី{num(index + 1)} ក្នុងចំណោម {num(n)}</span><span lang="en">Photo {index + 1} of {n}</span></span></p>
        </div>
        <div aria-hidden className="nn-run" />
      </section>
    </>
  );
}
