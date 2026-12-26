"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { Eave, Ground, Trees } from "./Field";
import { serif } from "./fonts";
import { galleryFilm, plan, type GalleryFilm } from "./galleryFilm";
import { Photo, useNumerals, usePhotographs } from "./Photographs";

/**
 * The gallery, in the shade of the shelter in the afternoon: every photograph lies under a
 * woven mat, which opens over it as the guest scrolls (./galleryFilm.ts, ./mat.ts). A tap on a
 * photograph shows it on the full screen. Without the film, all of them stand clear in woven
 * borders, one under the other or side by side. One photograph has no last mat; without any,
 * only the editor's marker is left.
 */
export function Gallery() {
  const { shots, index, arrive, follow, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  // How many photographs to fetch ahead of the one that is there, once the gallery comes near: the next one, or the next three where they hang side by side.
  const [ahead, setAhead] = useState(0);
  const [seen, setSeen] = useState<Record<string, number>>({});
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
    for (const box of scene.querySelectorAll<HTMLElement>(".gh-mat[data-i]")) {
      const img = box.querySelector("img");
      if (img?.complete && img.currentSrc) playing.ready(Number(box.dataset.i), img.naturalWidth ? img.naturalWidth / img.naturalHeight : null);
    }
    follow((i) => { playing.go(i); scene.querySelector<HTMLElement>(`.gh-mat[data-i="${i}"] button`)?.focus({ preventScroll: true }); });
    return () => { playing.stop(); film.current = null; follow(null); delete whole.dataset.film; };
  }, [reduced, n, arrive, follow]);

  useEffect(() => {
    if (!reel.current) return;
    const coming = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setAhead(window.innerWidth >= 760 ? 3 : 1); coming.disconnect(); } }, { rootMargin: "110% 0px" });
    coming.observe(reel.current);
    return () => coming.disconnect();
  }, [n]);

  const came = useCallback((i: number, id: string, img: HTMLImageElement | null) => {
    const shape = img ? img.naturalWidth / img.naturalHeight : null;
    if (shape) setSeen((was) => (was[id] === shape ? was : { ...was, [id]: shape }));
    film.current?.ready(i, shape);
  }, []);

  if (n === 0) return <div data-preview-section="gallery" />;
  const open = (i: number, mat: number | "all") => { if (film.current && film.current.openness(mat) < 0.6) film.current.go(mat); else enlarge(i); };
  // Reached with the Tab key, a photograph comes to the moment when it is clear.
  const reach = (e: FocusEvent<HTMLElement>, mat: number | "all") => { if (film.current && e.currentTarget.matches(":focus-visible") && film.current.openness(mat) < 0.98) film.current.go(mat); };
  const label = (i: number) => (km ? `មើលរូបភាពទី${num(i + 1)} ពេញអេក្រង់` : `View photo ${i + 1} full screen`);
  const wanted = (i: number) => ahead > 0 && (reduced || i <= index + ahead || !!seen[shots[i].id]);
  const start = plan(n, false);

  return (
    <>
      <div data-preview-section="gallery" />
      <section ref={reel} id="gh-gallery" aria-labelledby="gh-gallery-title" className="gh-geo gh-reel gh-gallery" style={{ "--len": start.long } as CSSProperties}>
        {/* Where a link to a photo takes the page. */}
        <span id="gh-photos" className="gh-mark" />
        {shots.map((shot, i) => <span key={shot.id} id={`gh-photo-${i}`} className="gh-mark" />)}
        <div ref={stage} className="gh-stage gh-room">
          <div aria-hidden className="gh-room-field">
            <span className="gh-sky" />
            <span className="gh-at"><Trees /><Ground hour="late" /></span>
          </div>
          <span aria-hidden className="gh-room-shade" />
          <div aria-hidden className="gh-roof"><Eave /></div>
          <h2 id="gh-gallery-title" className="gh-room-title">
            <span lang="km" className="block font-moul leading-[1.95]">រូបភាពអនុស្សាវរីយ៍</span>
            <span lang="en" className={cn(serif.className, "block leading-[1.25]")}>Photographs</span>
          </h2>
          <div className="gh-mats">
            {shots.map((shot, i) => (
              <div key={shot.id} data-i={i} className="gh-mat">
                <button type="button" aria-haspopup="dialog" aria-label={label(i)} onClick={() => open(i, i)} onFocus={(e) => reach(e, i)} className="gh-open-photo">
                  {wanted(i) && <Photo src={shot.src} alt={shot.alt} eager onReady={(img) => came(i, shot.id, img)} className="block size-full object-contain" />}
                </button>
                <canvas aria-hidden />
              </div>
            ))}
            {n > 1 && (
              <div className="gh-mat gh-mat-all">
                {shots.map((shot, i) => (
                  <button key={shot.id} type="button" aria-haspopup="dialog" aria-label={label(i)} onClick={() => open(i, "all")} onFocus={(e) => reach(e, "all")} className="gh-open-photo">
                    {!reduced && !!seen[shot.id] && <Photo src={shot.src} alt="" className="block size-full object-cover object-[50%_30%]" />}
                  </button>
                ))}
                <canvas aria-hidden />
              </div>
            )}
          </div>
          <p aria-live="polite" className="gh-count-photos"><span aria-hidden className={cn("lang-both", !km && serif.className)}>{num(index + 1)} / {num(n)}</span><span className="sr-only"><span lang="km">រូបទី{num(index + 1)} ក្នុងចំណោម {num(n)}</span><span lang="en">Photo {index + 1} of {n}</span></span></p>
        </div>
        <div aria-hidden className="gh-run" />
      </section>
    </>
  );
}
