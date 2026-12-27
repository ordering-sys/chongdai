"use client";
/* eslint-disable @next/next/no-img-element -- signed private URLs */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { plan, prismFilm, type PrismFilm } from "./prismFilm";

/**
 * The photographs in "The Sapphire Prism" (./prismFilm.ts): one window in a large sapphire,
 * whose bevels part round each photograph as the guest scrolls. A tap shows it on the full
 * screen. Without the film (reduced motion, no canvas, before React) they all stand on the page
 * in gold frames, one under the other. Without any, only the editor's marker is left.
 */
export function Prism() {
  const { shots, index, arrive, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  const [near, setNear] = useState(false);
  const [filmed, setFilmed] = useState(false);
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<PrismFilm | null>(null);
  const n = shots.length;
  // Each photograph is fetched a little before its turn, and then stays.
  const [reached, setReached] = useState(0);
  if (index > reached) setReached(index);

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced || n === 0) return;
    if (!scene.querySelector("canvas")?.getContext("2d")) return;
    whole.dataset.film = "";
    const playing = prismFilm(whole, scene, n, arrive);
    film.current = playing;
    const told = requestAnimationFrame(() => setFilmed(true));
    // What had already come before the film began.
    for (const box of scene.querySelectorAll<HTMLElement>(".sn-shot")) {
      const img = box.querySelector("img");
      if (img?.complete && img.currentSrc) playing.ready(Number(box.dataset.i), img.naturalWidth ? img : null);
    }
    return () => { cancelAnimationFrame(told); setFilmed(false); playing.stop(); film.current = null; delete whole.dataset.film; };
  }, [reduced, n, arrive]);

  useEffect(() => {
    if (!reel.current) return;
    const coming = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); coming.disconnect(); } }, { rootMargin: "200% 0px" });
    coming.observe(reel.current);
    return () => coming.disconnect();
  }, [n]);

  const came = useCallback((i: number, img: HTMLImageElement | null) => film.current?.ready(i, img), []);
  if (n === 0) return <div data-preview-section="gallery" />;
  // Reached with the Tab key, a photograph is brought into the window.
  const reach = (e: FocusEvent<HTMLElement>, i: number) => { if (film.current && e.currentTarget.matches(":focus-visible") && !film.current.clear(i)) film.current.go(i); };

  return (
    <>
      <div data-preview-section="gallery" />
      <section ref={reel} id="sn-gallery" aria-labelledby="sn-gallery-title" className="sn-geo sn-prism" style={{ "--len": plan(n).long.toFixed(3) } as CSSProperties}>
        <div ref={stage} className="sn-prism-stage">
          <span aria-hidden className="sn-prism-hall" />
          <span aria-hidden className="sn-prism-dusk" />
          <h2 id="sn-gallery-title" className="sn-prism-title">
            <span lang="km" className="block font-moul leading-[1.95]">រូបភាពអនុស្សាវរីយ៍</span>
            <span lang="en" className="block font-serif leading-[1.35] italic">Our moments</span>
          </h2>
          <div className="sn-shots">
            {shots.map((shot, i) => (
              <div key={shot.id} data-i={i} className="sn-shot">
                <button type="button" aria-haspopup="dialog" aria-label={km ? `មើលរូបភាពទី${num(i + 1)} ពេញអេក្រង់` : `View photo ${i + 1} full screen`} onClick={() => enlarge(i)} onFocus={(e) => reach(e, i)} className="sn-open-photo">
                  {(filmed ? near && i <= reached + 2 : near || reduced) && <Photo src={shot.src} alt={shot.alt} eager={filmed} onReady={(img) => came(i, img)} className="block size-full" />}
                  {/* Without scripts every photograph still stands in its frame. */}
                  {!near && <noscript><img src={shot.src} alt={shot.alt} className="block size-full" /></noscript>}
                </button>
              </div>
            ))}
          </div>
          <canvas aria-hidden className="sn-facets" />
          <span aria-hidden className="sn-prism-edge" />
          <p aria-live="polite" className="sn-prism-count"><span aria-hidden className={cn("lang-both", !km && "font-serif lining-nums")}>{num(index + 1)} / {num(n)}</span><span className="sr-only"><span lang="km">រូបទី{num(index + 1)} ក្នុងចំណោម {num(n)}</span><span lang="en">Photo {index + 1} of {n}</span></span></p>
        </div>
        <div aria-hidden className="sn-run" />
      </section>
    </>
  );
}
