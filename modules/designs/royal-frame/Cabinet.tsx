"use client";
/* eslint-disable @next/next/no-img-element -- static design art and host photos, sized by CSS */

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cue } from "./film";
import { ART } from "./palette";
import { Photo, useNumerals, usePhotographs, type Shot } from "./Photographs";
import { Heading } from "./text";
import { lengthOf, momentOf, turnFilm } from "./turnFilm";

/** The mounts turn on the guest's own page, on a screen tall enough to hold them, in a browser that can turn things in space. Previews inside another page get the still collection. */
const canTurn = () => window.innerHeight >= 480 && CSS.supports("transform-style", "preserve-3d") && !!document.querySelector('[data-guest-controls="royal-frame"]');
const onResize = (done: () => void) => { window.addEventListener("resize", done); return () => window.removeEventListener("resize", done); };

/** One side of a mount: the ivory mat, and the prints that may be needed soon, laid on each other. */
function Face({ shots, near, className, rim }: { shots: Shot[]; near: number[]; className: string; rim?: boolean }) {
  return (
    <span className={cn("rf-face", className)}>
      {near.map((i) => <span key={shots[i].id} data-i={i} className="rf-laid"><Photo src={shots[i].src} alt="" eager /></span>)}
      {rim && <><i className="rf-gleam-box"><i className="rf-gleam" /></i><i className="rf-rim" /></>}
    </span>
  );
}

/** A mount in its bay. The bay, the pin and its two caps stand still; only `.rf-turn` moves. */
function Bay({ shots, near, beside }: { shots: Shot[]; near: number[]; beside: number }) {
  return (
    <div aria-hidden className="rf-bay" data-beside={beside}>
      <span className="rf-pin" />
      <Face shots={shots} near={near} className="rf-plane" /><span className="rf-plane-shade" />
      <span className="rf-cast" />
      <span className="rf-turn">
        <i className="rf-side" data-side="left" /><i className="rf-side" data-side="right" />
        <Face shots={shots} near={near} className="rf-front-face" rim /><Face shots={shots} near={near} className="rf-back-face" rim />
      </span>
      {(["top", "bottom"] as const).map((at) => <span key={at} className="rf-cap" data-at={at}><img src={ART.cap} width={110} height={154} alt="" />{at === "top" && <i className="rf-pin-light" />}</span>)}
    </div>
  );
}

/**
 * The photographs in a shallow lacquer cabinet. As the page goes by, the mount turns on its pin
 * and brings the next one round, both ways (./turnFilm.ts). From tablet width its two
 * neighbours turn beside it. Each photograph is one real button over the mount, also for
 * keyboards and screen readers; the pictures under it are decoration. Without the film
 * (reduced motion, a low screen, a preview, one photograph, no JavaScript) all of them hang framed.
 */
export function Cabinet() {
  const { shots, index, arrive, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  const able = useSyncExternalStore(onResize, canTurn, () => false);
  const reel = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const film = useRef<ReturnType<typeof turnFilm>>(null);
  const n = shots.length, turning = able && !reduced && n > 1;

  useEffect(() => {
    if (!turning || !reel.current || !stage.current) return;
    film.current = turnFilm(reel.current, stage.current, n, arrive);
    return () => { film.current?.stop(); film.current = null; };
  }, [turning, n, arrive]);

  // Only the prints near the one shown are in the page.
  const near = turning ? shots.map((_, i) => i).filter((i) => { const d = Math.abs(i - index); return Math.min(d, n - d) <= 3; }) : [];
  const there = near.map((i) => shots[i].id).join();
  useLayoutEffect(() => { film.current?.refresh(); }, [there]);
  if (n === 0) return null;

  const open = (shot: Shot, i: number, children?: React.ReactNode) => (
    <button
      type="button" aria-label={`${km ? "បើករូបពេញអេក្រង់" : "Open the photo"}: ${shot.alt}`} className="rf-open"
      onClick={() => enlarge(i)}
      onFocus={(e) => { if (turning && i !== index && e.currentTarget.matches(":focus-visible") && reel.current && stage.current) cue(reel.current, stage.current, momentOf(i, n)); }}
    >{children}</button>
  );
  return (
    <section ref={reel} id="rf-gallery" aria-labelledby="rf-gallery-title" className="rf-geo rf-cabinet" data-film={turning ? "" : undefined} style={{ "--len": lengthOf(n) } as CSSProperties}>
      <div ref={stage} className="rf-cabinet-stage">
        <span aria-hidden className="rf-cabinet-back rf-lacquered" />
        <Heading id="rf-gallery-title" km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" className="rf-cabinet-title" />
        {turning ? (
          <>
            <div className="rf-bays">
              {n > 2 && <Bay shots={shots} near={near} beside={-1} />}
              <div className="rf-main">
                <Bay shots={shots} near={near} beside={0} />
                <ul className="rf-opens">{shots.map((s, i) => <li key={s.id} data-shown={i === index}>{open(s, i)}</li>)}</ul>
              </div>
              {n > 2 && <Bay shots={shots} near={near} beside={1} />}
            </div>
            <p aria-hidden className="rf-count lang-both">{num(index + 1)} / {num(n)}</p>
          </>
        ) : (
          <ul className="rf-hung" data-one={n === 1 || undefined} data-many={n > 4 || undefined}>{shots.map((s, i) => <li key={s.id}>{open(s, i, <><Photo src={s.src} alt="" /><i aria-hidden className="rf-rim" /></>)}</li>)}</ul>
        )}
        <span aria-hidden className="rf-shelf" />
      </div>
      {turning && <div aria-hidden className="rf-run" />}
    </section>
  );
}
