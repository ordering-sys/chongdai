"use client";
/* eslint-disable @next/next/no-img-element -- signed private URLs */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { fanFilm, plan, type FanFilm } from "./fanFilm";
import { Photo, useNumerals, usePhotographs } from "./Photographs";
import { scroller } from "./watch";

/** A phone on its side is too low to hold a scene in: the photographs simply stand on the page. */
const LOW = "(max-height: 479px) and (min-width: 560px)";

/**
 * The photographs in front of a folding fan of ivory silk (./fanFilm.ts): it opens as the guest
 * arrives, and each print comes along a shallow arc, stands still and level, and makes way for
 * the next. A tap shows it on the full screen. Without the film (reduced motion, no canvas, a
 * phone on its side, a preview that scrolls by itself, before React) all prints stand on the page.
 */
export function Fan() {
  const { shots, index, arrive, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  const [near, setNear] = useState(false);
  const [filmed, setFilmed] = useState(false);
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<FanFilm | null>(null);
  const n = shots.length;
  // Each photograph is fetched a little before its turn, and then stays.
  const [reached, setReached] = useState(0);
  if (index > reached) setReached(index);

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced || n === 0 || scroller(whole)) return;
    if (!scene.querySelector("canvas")?.getContext("2d")) return;
    const low = window.matchMedia(LOW);
    let told = 0;
    const stop = () => { cancelAnimationFrame(told); film.current?.stop(); film.current = null; delete whole.dataset.film; };
    const start = () => {
      stop();
      if (low.matches) { told = requestAnimationFrame(() => setFilmed(false)); return; }
      whole.dataset.film = "";
      const playing = (film.current = fanFilm(whole, scene, n, arrive));
      told = requestAnimationFrame(() => setFilmed(true));
      // What had already come before the film began.
      for (const box of scene.querySelectorAll<HTMLElement>(".gl-shot")) {
        const img = box.querySelector("img");
        if (img?.complete && img.currentSrc) playing.ready(Number(box.dataset.i), img.naturalWidth ? img : null);
      }
    };
    start();
    low.addEventListener("change", start);
    return () => { low.removeEventListener("change", start); stop(); setFilmed(false); };
  }, [reduced, n, arrive]);

  useEffect(() => {
    if (!reel.current) return;
    const coming = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); coming.disconnect(); } }, { rootMargin: "200% 0px" });
    coming.observe(reel.current);
    return () => coming.disconnect();
  }, [n]);

  const came = useCallback((i: number, img: HTMLImageElement | null) => film.current?.ready(i, img), []);
  if (n === 0) return <div data-preview-section="gallery" />;
  // Reached with the Tab key, a photograph is brought to the middle.
  const reach = (e: FocusEvent<HTMLElement>, i: number) => { if (film.current && e.currentTarget.matches(":focus-visible") && !film.current.clear(i)) film.current.go(i); };

  return (
    <>
      <div data-preview-section="gallery" />
      <section ref={reel} id="gl-gallery" aria-labelledby="gl-gallery-title" className="gl-geo gl-fan" style={{ "--len": plan(n).long.toFixed(3) } as CSSProperties}>
        <div ref={stage} className="gl-fan-stage">
          <span aria-hidden className="gl-fan-light" />
          <h2 id="gl-gallery-title" className="gl-fan-title">
            <span lang="km" className="block font-moul leading-[1.95]">រូបភាពអនុស្សាវរីយ៍</span>
            <span lang="en" className="block font-serif leading-[1.35] italic">Our moments</span>
          </h2>
          <span aria-hidden className="gl-fan-line" />
          <canvas aria-hidden className="gl-fan-silk" />
          <div className="gl-shots">
            {shots.map((shot, i) => (
              <div key={shot.id} data-i={i} className="gl-shot">
                <i aria-hidden className="gl-shot-shadow" />
                <button type="button" aria-haspopup="dialog" aria-label={km ? `មើលរូបភាពទី${num(i + 1)} ពេញអេក្រង់` : `View photo ${i + 1} full screen`} onClick={() => enlarge(i)} onFocus={(e) => reach(e, i)} className="gl-open-photo">
                  {(filmed ? near && i <= reached + 2 : near || reduced) && <Photo src={shot.src} alt={shot.alt} eager={filmed} onReady={(img) => came(i, img)} className="block size-full" />}
                  {/* Without scripts every photograph still stands on the page. */}
                  {!near && <noscript><img src={shot.src} alt={shot.alt} className="block size-full" /></noscript>}
                  <i aria-hidden className="gl-shot-dim" />
                </button>
              </div>
            ))}
          </div>
          <p className="gl-fan-count"><span aria-hidden className={cn("lang-both", !km && "font-serif lining-nums")}>{num(index + 1)} / {num(n)}</span><span className="sr-only"><span lang="km">រូបទី{num(index + 1)} ក្នុងចំណោម {num(n)}</span><span lang="en">Photo {index + 1} of {n}</span></span></p>
        </div>
        <div aria-hidden className="gl-run" />
      </section>
    </>
  );
}
