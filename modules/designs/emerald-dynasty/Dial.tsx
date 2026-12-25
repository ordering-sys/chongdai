"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from "react";
import { animate } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { angleAt, between, DEGREES, DETENTS, photoAt, settle } from "./detents";
import { serif } from "./fonts";
import type { GalleryFilm } from "./galleryFilm";
import { ART } from "./palette";
import { useNumerals, usePhotographs } from "./Photographs";
import { ringOf } from "./ring";

/** How far a finger goes along the ring before it is a turn (px), and how near the middle its angle means nothing (share of the dial). */
const INTENT = 6, HUB = 0.13;

type Drag = { pointer: number; x: number; y: number; angle: number; turned: number; from: number; place: number; speed: number; at: number; on: boolean };

/**
 * The jade medallion. The engraved ring carries the photographs, one to a detent, and the
 * pointer at twelve o'clock marks the one in the frame; the middle stands still and says which
 * it is. Clockwise is the next photo.
 *
 * It turns by itself with the page (./galleryFilm.ts). A guest who likes to can also take hold
 * of it, or of its gold grip where that is on screen, and turn it: only once the finger has
 * clearly gone sideways, because `touch-action: pan-y` leaves every vertical swipe to the page.
 * Turning it moves the page through the same film, so the two never disagree. Without the film
 * (less motion) it changes the photo when it is let go.
 */
export function Dial({ film, className }: { film: RefObject<GalleryFilm | null>; className?: string }) {
  const { shots, index, choose } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  const n = shots.length, last = n - 1;
  const [turning, setTurning] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const home = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (!film.current && box.current) ringOf(box.current)(index);
  }, [film, index, n]);
  useEffect(() => () => home.current?.stop(), []);

  const sway = (degrees: number) => { if (grip.current) grip.current.style.transform = `rotate(${degrees}deg)`; };
  const angleOf = (e: PointerEvent) => {
    const b = box.current!.getBoundingClientRect(), dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height / 2;
    return { angle: angleAt(dx, dy), near: Math.hypot(dx, dy) < b.width * HUB };
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag.current = { pointer: e.pointerId, x: e.clientX, y: e.clientY, angle: angleOf(e).angle, turned: 0, from: index, place: index, speed: 0, at: e.timeStamp, on: false };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    const { angle, near } = angleOf(e);
    if (!d.on) {
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (Math.hypot(dx, dy) < INTENT) return;
      if (e.pointerType !== "mouse" && Math.abs(dy) > Math.abs(dx) * 1.2) { drag.current = null; return; }
      home.current?.stop();
      Object.assign(d, { on: true, angle, from: index, turned: 0 });
      e.currentTarget.setPointerCapture(e.pointerId);
      setTurning(true);
      return;
    }
    if (near) { d.angle = angle; return; }
    const step = between(d.angle, angle), time = Math.max(1, e.timeStamp - d.at);
    d.angle = angle;
    d.turned += step;
    d.speed = d.speed * 0.6 + (step / DEGREES / time) * 1000 * 0.4;
    d.at = e.timeStamp;
    d.place = Math.min(last, Math.max(0, d.from + d.turned / DEGREES));
    sway(d.turned);
    if (film.current) film.current.drag(d.place);
    else ringOf(box.current!)(d.place);
  };
  const end = (e: PointerEvent<HTMLDivElement>, kept: boolean) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    drag.current = null;
    if (!d.on) return;
    setTurning(false);
    // Let go at a detent's edge while still moving: it falls the way it was going, and never further than one.
    const carry = e.timeStamp - d.at > 90 ? 0 : Math.max(-0.3, Math.min(0.3, d.speed * 0.05));
    const to = kept ? settle(d.place + carry, last) : d.from;
    if (!film.current) ringOf(box.current!)(to);
    choose(to);
    // The grip works like a ratchet: it goes back to six o'clock while the ring clicks into place.
    home.current = reduced ? null : animate(between(0, d.turned), 0, { type: "spring", stiffness: 190, damping: 27, onUpdate: sway });
    if (reduced) sway(0);
  };
  const key = (e: KeyboardEvent) => {
    const to = { ArrowRight: index + 1, ArrowUp: index + 1, ArrowLeft: index - 1, ArrowDown: index - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    choose(settle(to, last));
  };
  const hold = { onPointerDown: down, onPointerMove: move, onPointerUp: (e: PointerEvent<HTMLDivElement>) => end(e, true), onPointerCancel: (e: PointerEvent<HTMLDivElement>) => end(e, false) };

  return (
    <div ref={box} data-turning={turning || undefined} className={cn("ed-dial", className)}>
      <div className="ed-dial-ring" {...hold}>
        <img src={ART.ring} width={900} height={900} alt="" aria-hidden draggable={false} loading="lazy" decoding="async" />
        <img src={ART.ring} width={900} height={900} alt="" aria-hidden draggable={false} loading="lazy" decoding="async" />
        {Array.from({ length: DETENTS }, (_, s) => {
          const i = photoAt(s, index, last);
          return (
            <span key={s} className="ed-detent">
              <span>
                {i === null ? <i aria-hidden className="ed-blank" /> : (
                  <button type="button" tabIndex={-1} aria-hidden data-aim={i === index || undefined} onClick={() => choose(i)} className={cn("lang-both", !km && serif.className)}>{num(i + 1)}</button>
                )}
              </span>
            </span>
          );
        })}
      </div>
      <img src={ART.bezel} width={900} height={900} alt="" aria-hidden loading="lazy" decoding="async" className="ed-dial-bezel" />
      <span aria-hidden className="ed-bezel-light"><i /></span>
      <div className="ed-dial-core">
        <img src={ART.core} width={640} height={640} alt="" aria-hidden loading="lazy" decoding="async" />
        <p aria-hidden className={cn("lang-both", !km && serif.className)}><b key={index} className="ed-tick">{num(index + 1)}</b> / {num(n)}</p>
      </div>
      <div
        ref={grip}
        role="slider"
        tabIndex={0}
        aria-label={km ? "បង្វិលថាស ដើម្បីជ្រើសរូបភាព" : "Turn the dial to choose a photo"}
        aria-valuemin={1}
        aria-valuemax={n}
        aria-valuenow={index + 1}
        aria-valuetext={km ? `រូបទី${num(index + 1)} ក្នុងចំណោម ${num(n)}` : `Photo ${index + 1} of ${n}`}
        onKeyDown={key}
        {...hold}
        className="ed-grip"
      >
        <span><img src={ART.grip} width={420} height={245} alt="" aria-hidden draggable={false} loading="lazy" decoding="async" /></span>
      </div>
    </div>
  );
}
