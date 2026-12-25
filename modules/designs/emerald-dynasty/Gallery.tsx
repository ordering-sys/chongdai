"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { AlbumIndex } from "./AlbumIndex";
import { Dial } from "./Dial";
import { serif } from "./fonts";
import { galleryFilm, lengthOf, restOf, type GalleryFilm } from "./galleryFilm";
import { ChevronIcon, EnlargeIcon, IndexIcon } from "./icons";
import { Photo, PhotoButton, useNumerals, usePhotographs } from "./Photographs";

/** A photo of nearly the frame's shape fills it; one much broader or taller is shown whole on a silk mount, so nobody is cut off. */
const BROAD = 1.3, TALL = 0.7;

/**
 * The photographs on their wheel, of which the frame shows one. Only the one in the frame and
 * its neighbours are fetched, and those once the gallery comes near; what has been seen stays.
 */
function Wheel({ near }: { near: boolean }) {
  const { shots, index } = usePhotographs();
  const box = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState(1);
  const [shapes, setShapes] = useState<Record<string, number>>({});
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const sizes = new ResizeObserver(() => setFrame(Math.round((el.offsetWidth / (el.offsetHeight || 1)) * 50) / 50));
    sizes.observe(el);
    return () => sizes.disconnect();
  }, []);

  return (
    <span ref={box} className="ed-stage-photo">
      {shots.map((shot, i) => {
        const shape = shapes[shot.id], fit = shape ? shape / frame : 1;
        const whole = fit > BROAD ? "broad" : fit < TALL ? "tall" : undefined;
        return (
          <span key={shot.id} data-on={i === index || undefined} data-whole={whole} aria-hidden={i !== index || undefined} className="ed-print">
            <span className="ed-move">
              {(shape !== undefined || i === index || (near && Math.abs(i - index) < 2)) && (
                <Photo src={shot.src} alt={i === index ? shot.alt : ""} eager={near} onReady={(img) => setShapes((was) => ({ ...was, [shot.id]: img ? img.naturalWidth / img.naturalHeight : 0 }))} className={!whole ? "size-full object-cover object-[50%_30%]" : whole === "broad" ? "h-auto w-full" : "h-full w-auto"} />
              )}
            </span>
          </span>
        );
      })}
      <span aria-hidden className="ed-sheen" />
    </span>
  );
}

/**
 * The gallery: one scene as high as the screen, with the photographs in a jade frame and the
 * medallion that carries their numbers under it (beside it, on a wide screen). It plays by
 * itself as the guest scrolls, both ways (./galleryFilm.ts). A tap on the photo shows it on
 * the full screen; Previous, Next, the numbers and All photos are there for whoever wants
 * them, and all the guest needs for less motion. One photo has no medallion; without photos
 * only the editor's marker is left.
 */
export function Gallery() {
  const { shots, index, choose, arrive, follow } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  const [all, setAll] = useState(false);
  const [near, setNear] = useState(false);
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<GalleryFilm | null>(null);
  const n = shots.length;

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced || n === 0) return;
    whole.dataset.film = "";
    const playing = galleryFilm(whole, scene, n, arrive);
    film.current = playing;
    follow(playing.go);
    return () => { playing.stop(); film.current = null; follow(null); delete whole.dataset.film; };
  }, [reduced, n, arrive, follow]);

  useEffect(() => {
    if (!reel.current) return;
    const coming = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); coming.disconnect(); } }, { rootMargin: "120% 0px" });
    coming.observe(reel.current);
    return () => coming.disconnect();
  }, [n]);

  if (n === 0) return <div data-preview-section="gallery" />;
  return (
    <>
      <div data-preview-section="gallery" />
      <section ref={reel} id="ed-gallery" aria-labelledby="ed-gallery-title" className="ed-geo ed-reel ed-gallery" style={{ "--len": lengthOf(n) } as CSSProperties}>
        {/* Where a link to a photo takes the page. */}
        <span id="ed-photos" className="ed-mark" />
        {shots.map((shot, i) => <span key={shot.id} id={`ed-photo-${i}`} className="ed-mark" style={{ "--at": restOf(i, n) } as CSSProperties} />)}
        <div ref={stage} className={cn("ed-stage ed-room", n === 1 && "ed-room-one")}>
          <span aria-hidden className="ed-room-stone" />
          <span aria-hidden className="ed-room-glow" />
          <h2 id="ed-gallery-title" className="ed-room-title">
            <span lang="km" className="block font-moul leading-[1.95]">រូបភាពអនុស្សាវរីយ៍</span>
            <span lang="en" className={cn(serif.className, "block leading-[1.2]")}>Photographs</span>
          </h2>
          {n > 1 && (
            <div className="ed-instrument">
              <div className="ed-dial-place">
                <span aria-hidden className="ed-index-line" />
                <Dial film={film} />
              </div>
              <button type="button" aria-label={km ? "រូបមុន" : "Previous photo"} onClick={() => choose(index - 1)} aria-disabled={index === 0} className="ed-key ed-step ed-step-back"><ChevronIcon dir="left" size={22} /></button>
              <button type="button" aria-label={km ? "រូបបន្ទាប់" : "Next photo"} onClick={() => choose(index + 1)} aria-disabled={index === n - 1} className="ed-key ed-step ed-step-on"><ChevronIcon dir="right" size={22} /></button>
            </div>
          )}
          <div className="ed-frame-place">
            <div className="ed-frame">
              <PhotoButton index={index} className="size-full">
                <Wheel near={near} />
                <span aria-hidden className="ed-enlarge"><EnlargeIcon size={20} /></span>
              </PhotoButton>
              {n > 1 && (
                <button type="button" aria-haspopup="dialog" onClick={() => setAll(true)} className="ed-all">
                  <IndexIcon size={19} />
                  <span lang="km">រូបទាំងអស់ ({num(n)})</span>
                  <span lang="en">All photos ({n})</span>
                </button>
              )}
            </div>
          </div>
          <p aria-live="polite" className="sr-only"><span lang="km">រូបទី{num(index + 1)} ក្នុងចំណោម {num(n)}</span><span lang="en">Photo {index + 1} of {n}</span></p>
          <span aria-hidden className="ed-room-shade" />
        </div>
        <div aria-hidden className="ed-run" />
      </section>
      {n > 1 && <AlbumIndex open={all} onClose={() => setAll(false)} />}
    </>
  );
}
