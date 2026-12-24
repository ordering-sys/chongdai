"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { Estate } from "./Estate";
import "./facade.css";
import { serif } from "./fonts";
import { CloseIcon, IndexIcon } from "./icons";
import { Photo, useHeldPage, useNumerals, usePhotographs } from "./Photographs";
import { walk } from "./walk";
import { Heading } from "./text";

/** One window of the house: a photograph fixed behind its stone, a pair of shutters, and its enamel number. */
function Window({ index }: { index: number }) {
  const { shots, enlarge, visit } = usePhotographs();
  const { km, num } = useNumerals();
  const shot = shots[index];
  return (
    <li className="lc-bay">
      <span className="lc-print">
        <Photo src={shot.src} alt={shot.alt} className="size-full object-cover object-[50%_28%]" />
        <i aria-hidden className="lc-cast" />
      </span>
      <span aria-hidden className="lc-surround" />
      <span aria-hidden className="lc-shutter" data-side="left" />
      <span aria-hidden className="lc-shutter" data-side="right" />
      <span aria-hidden className="lc-number">
        <span lang="km">{toKhmerNumerals(index + 1)}</span>
        <span lang="en" className={serif.className}>{index + 1}</span>
      </span>
      <button
        type="button"
        data-window={index}
        aria-haspopup="dialog"
        aria-label={km ? `មើលរូបភាពទី${num(index + 1)} ពេញអេក្រង់` : `View photo ${index + 1} full screen`}
        // Reached with the Tab key, the window is brought to the guest like any other.
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) visit(index); }}
        onClick={() => enlarge(index)}
        className="lc-press"
      />
    </li>
  );
}

/** Every photograph at once, small. Choosing one takes the camera to its window. */
function Index() {
  const { shots, index, visit } = usePhotographs();
  const { km, num } = useNumerals();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useHeldPage(open);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => { setOpen(true); dialog.current?.showModal(); }} className="lc-btn lc-btn-line">
        <IndexIcon size={22} />
        <span lang="km" className="leading-[1.75]">រូបភាពទាំងអស់</span>
        <span lang="en">All photos</span>
      </button>
      <dialog
        ref={dialog}
        aria-label={km ? "រូបភាពទាំងអស់" : "All photos"}
        data-lenis-prevent
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="lc-index lc-paper"
      >
        {open && (
          <div className="p-4 pb-6 sm:p-6">
            <div className="sticky top-0 z-1 -mx-4 -mt-4 mb-3 flex items-center justify-between gap-4 bg-[#FBF7EE] px-4 py-3 sm:-mx-6 sm:-mt-6 sm:px-6">
              <p>
                <span lang="km" className="block font-moul text-[17px] leading-[1.9]">រូបភាពទាំងអស់</span>
                <span lang="en" className={cn(serif.className, "block text-[24px] leading-[1.3]")}>All photos</span>
              </p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className="lc-key"><CloseIcon size={22} /></button>
            </div>
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {shots.map((shot, i) => (
                <li key={shot.id}>
                  <button type="button" autoFocus={i === index} aria-current={i === index || undefined} aria-label={km ? `រូបភាពទី${num(i + 1)}` : `Photo ${i + 1}`} // The page is let go of first (useHeldPage).
                    onClick={() => { dialog.current?.close(); requestAnimationFrame(() => requestAnimationFrame(() => visit(i, true))); }} className="lc-small">
                    <Photo src={shot.src} alt="" className="aspect-[4/5] w-full object-cover object-[50%_28%]" />
                    <span className={cn("lang-both block", !km && serif.className)}>{num(i + 1)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </dialog>
    </>
  );
}

/**
 * "The Shuttered Château": the garden, the walk up to the house, and its windows, each with
 * one photograph behind its shutters. The guest only scrolls; the film (./walk.ts) opens
 * the windows as they come, and does it again on the way back. A tap on a photograph shows
 * it whole. For less motion, and without a script, it is the garden and under it the same
 * windows standing open (facade.css).
 */
export function Gallery() {
  const { shots, index, choose, guideRef } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLSpanElement>(null);
  const n = shots.length;

  useEffect(() => {
    const whole = track.current, scene = stage.current;
    if (!whole || !scene || reduced || n === 0) return;
    whole.dataset.film = "";
    const film = walk(whole, scene, choose);
    whole.style.setProperty("--front", String(film.front));
    guideRef.current = film.to;
    return () => {
      film.stop();
      guideRef.current = null;
      delete whole.dataset.film;
      // Everything the film placed goes back to the stylesheet.
      for (const el of [whole, scene, ...scene.querySelectorAll<HTMLElement>("[style]")]) if (!el.closest(".lc-stars, .lc-drifting")) el.removeAttribute("style");
    };
  }, [n, reduced, choose, guideRef]);

  // Where the bar and the editor's preview come to: the front of the house, not the garden before it.
  const mark = <span ref={front} id={n ? "lc-photos" : undefined} data-preview-section="gallery" className="lc-front" />;
  if (n === 0) return mark;
  return (
    <section ref={track} aria-labelledby="lc-gallery-title" className="lc-geo lc-scene lc-behind lc-gallery" data-one={n === 1 || undefined}>
      <span id="lc-gallery" className="lc-seen" />
      {mark}
      <div ref={stage} className="lc-stage">
        <Estate />
        <Heading id="lc-gallery-title" km="រូបភាព" en="Photographs" className="lc-gallery-title" />
        <div className="lc-wall">
          <i aria-hidden className="lc-roof" />
          <i aria-hidden className="lc-face" />
          <i aria-hidden className="lc-cornice" />
          <i aria-hidden className="lc-foot" />
          <ul className="lc-facade" data-count={n}>
            {shots.map((shot, i) => <Window key={shot.id} index={i} />)}
          </ul>
        </div>
        <div className="lc-caption">
          {n > 1 && <p aria-live="polite" className={cn("lang-both min-w-[56px] text-center text-[18px] leading-[1.6] tabular-nums", !km && serif.className)}>{num(index + 1)} / {num(n)}</p>}
          {n > 1 ? <Index /> : null}
        </div>
      </div>
      <div aria-hidden className="lc-run" />
    </section>
  );
}
