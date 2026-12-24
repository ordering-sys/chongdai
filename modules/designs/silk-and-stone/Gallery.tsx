"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { animate, useMotionValue, useMotionValueEvent, type AnimationPlaybackControls } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { ChevronIcon, CloseIcon, GripIcon, IndexIcon } from "./icons";
import { ART } from "./palette";
import { Photo, PhotoButton, useHeldPage, useNumerals, usePhotographs, type Shot } from "./Photographs";
import { Lit } from "./Reveal";
import { Heading } from "./text";
import "./screen.css";

/** How far a panel must have been carried, as a share of its way, for the next photograph to take its place. */
const COMMIT = 1 / 3;
/** The mount's opening, width over height, and how much of a photo it may hide before the photo is shown whole instead. */
const OPENING = 0.8, HIDDEN = 0.2;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

type Drag = { id: number; x: number; y: number; from: number; way: number; on: boolean; seen: { x: number; t: number }[] };

/** A photograph in its marble mount: filling the opening, or whole in the middle of the stone when filling would hide too much of it. */
function Mounted({ shot, eager }: { shot: Shot; eager: boolean }) {
  // Unset until the photo has loaded, null when it can't be.
  const [ratio, setRatio] = useState<number | null>();
  const share = ratio ? Math.min(ratio, OPENING) / Math.max(ratio, OPENING) : 1;
  const whole = !!ratio && 1 - share > HIDDEN;
  return (
    <span className="ss-print" data-ready={ratio !== undefined || undefined} data-shape={whole ? (ratio > OPENING ? "wide" : "tall") : undefined} style={whole ? { aspectRatio: ratio } : undefined}>
      <Photo key={shot.src} src={shot.src} alt={shot.alt} eager={eager} onRatio={setRatio} className={cn("size-full object-cover", !whole && "object-[50%_30%]")} />
    </span>
  );
}

/**
 * "The Sliding Screen": photographs on marble panels that hang from a bronze rail. The
 * front one is held by its bronze grip and slid to the left, and the next one stands
 * still behind it the whole time. Two numbers place every panel (screen.css): `--at`,
 * how far the front has slid, in photographs, and `--seat`, which panel sits in the
 * middle of the opening. While a finger holds a panel only `--at` changes, which is what
 * keeps the photograph behind perfectly still.
 *
 * The chosen photograph lives in the provider, not here, so neither scrolling, language,
 * resizing nor a sheet can change it. Nothing listens to the wheel or the page's scroll.
 */
function Screen({ shots }: { shots: Shot[] }) {
  const { index, choose } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const last = shots.length - 1;
  const [start] = useState(index);
  const at = useMotionValue(start);
  const seat = useMotionValue(start);
  /** The photograph the screen is at or on its way to. */
  const aim = useRef(start);
  const running = useRef<AnimationPlaybackControls[]>([]);
  const drag = useRef<Drag | null>(null);
  /** When a drag was let go: a mouse sends a click with it, which must open nothing. A finger's drag sends none. */
  const letGo = useRef(-Infinity);
  const [near, setNear] = useState(false);

  // Only the panels that can be seen are drawn: the one in place, its neighbours, and those it passes on the way.
  const place = useCallback(() => {
    const el = box.current;
    if (!el) return;
    const p = at.get();
    el.style.setProperty("--at", p.toFixed(4));
    el.style.setProperty("--seat", seat.get().toFixed(4));
    for (const panel of el.querySelectorAll<HTMLElement>("[data-k]")) panel.hidden = Number(panel.dataset.k) < Math.floor(p) - 1 || Number(panel.dataset.k) > Math.ceil(p) + 1;
  }, [at, seat]);
  useMotionValueEvent(at, "change", place);
  useMotionValueEvent(seat, "change", place);

  const halt = () => { running.current.forEach((a) => a.stop()); running.current = []; };
  /** Stone on a rail: it glides to rest without a bounce, and only then draws the next print into the middle. */
  const settle = useCallback((to: number, velocity = 0) => {
    halt();
    if (reduced) { at.jump(to); seat.jump(to); return place(); }
    const far = Math.abs(at.get() - to) > 0.5;
    running.current = [
      animate(at, to, { type: "spring", stiffness: 118, damping: 24, mass: 1.1, velocity, restDelta: 0.0005 }),
      animate(seat, to, { duration: 0.6, delay: far ? 0.3 : 0.12, ease: [0.3, 0, 0.2, 1] }),
    ];
  }, [at, seat, reduced, place]);
  useEffect(() => halt, []);

  const go = useCallback((to: number, velocity = 0) => {
    aim.current = to;
    choose(to);
    settle(to, velocity);
  }, [choose, settle]);
  const step = (by: number) => { if (shots[aim.current + by]) go(aim.current + by); };

  // Chosen somewhere else (the index, the viewer): the screen is already most of the way there.
  useEffect(() => {
    if (index === aim.current) return place();
    const way = Math.sign(index - at.get()) || 1;
    aim.current = index;
    halt();
    if (Math.abs(index - at.get()) > 1) { at.jump(index - way * 0.45); seat.jump(index); }
    settle(index);
  }, [index, at, seat, settle, place]);

  // Its photographs are fetched when the guest is about a screen away, the chosen one and its neighbours first.
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "100% 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  function release(settled: boolean) {
    const d = drag.current;
    drag.current = null;
    box.current?.removeAttribute("data-held");
    if (!d?.on) return;
    if (!settled) return settle(aim.current);
    const first = d.seen[0], end = d.seen[d.seen.length - 1];
    // Photographs a second. A finger that was still moving carries the stone on a little way.
    const speed = end.t > first.t ? ((first.x - end.x) / d.way / (end.t - first.t)) * 1000 : 0;
    const moved = at.get() - aim.current + clamp(speed * 0.07, -0.18, 0.18);
    const to = clamp(aim.current + (moved > COMMIT ? 1 : moved < -COMMIT ? -1 : 0), 0, last);
    go(to, clamp(speed, -6, 6));
  }

  const hand = {
    onPointerDown(e: PointerEvent<HTMLDivElement>) {
      letGo.current = -Infinity;
      // A second finger is a pinch, not a drag.
      if (drag.current) return release(false);
      if (e.button !== 0) return;
      const panel = e.currentTarget.querySelector<HTMLElement>(`[data-k="${aim.current}"]`);
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, from: 0, way: Math.max(80, (panel?.offsetWidth ?? 300) - 10), on: false, seen: [] };
    },
    onPointerMove(e: PointerEvent<HTMLDivElement>) {
      const d = drag.current;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.on) {
        if (Math.hypot(dx, dy) < (e.pointerType === "mouse" ? 4 : 10)) return;
        // Not clearly sideways: it belongs to the page.
        if (Math.abs(dx) < Math.abs(dy) * 1.5) { drag.current = null; return; }
        d.on = true;
        d.x = e.clientX;
        d.from = at.get();
        halt();
        e.currentTarget.setPointerCapture(d.id);
        e.currentTarget.dataset.held = "";
      }
      d.seen = [...d.seen.filter((s) => e.timeStamp - s.t < 90), { x: e.clientX, t: e.timeStamp }];
      at.set(clamp(d.from - (e.clientX - d.x) / d.way, Math.max(0, aim.current - 1), Math.min(last, aim.current + 1)));
    },
    onPointerUp(e: PointerEvent<HTMLDivElement>) {
      if (drag.current?.id !== e.pointerId) return;
      if (drag.current.on) letGo.current = e.timeStamp;
      release(true);
    },
    onPointerCancel(e: PointerEvent<HTMLDivElement>) { if (drag.current?.id === e.pointerId) release(false); },
    onClickCapture(e: MouseEvent<HTMLDivElement>) {
      if (e.timeStamp - letGo.current < 60) {
        letGo.current = -Infinity;
        e.preventDefault();
        return e.stopPropagation();
      }
      // A tap on a grip, or on the edge of the print behind, slides one photograph. Anywhere else on the photo enlarges it.
      const target = e.target as Element, k = Number(target.closest<HTMLElement>("[data-k]")?.dataset.k);
      if (!target.closest("[data-grip]") && k === aim.current) return;
      e.stopPropagation();
      if (!Number.isNaN(k)) step(k < aim.current ? -1 : 1);
    },
    onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
      if ((e.key !== "ArrowRight" && e.key !== "ArrowLeft") || (e.target as Element).closest("dialog")) return;
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
    },
  };

  return (
    <div className="ss-screen" onKeyDown={hand.onKeyDown}>
      <Lit className="ss-hanging">
        <span aria-hidden className="ss-rail"><i /></span>
        <div
          ref={box}
          role="group"
          aria-label={km ? `រូបភាពទី${num(index + 1)} ក្នុងចំណោម ${num(last + 1)}` : `Photograph ${index + 1} of ${last + 1}`}
          onPointerDown={hand.onPointerDown}
          onPointerMove={hand.onPointerMove}
          onPointerUp={hand.onPointerUp}
          onPointerCancel={hand.onPointerCancel}
          onClickCapture={hand.onClickCapture}
          style={{ "--at": start, "--seat": start } as CSSProperties}
          className="ss-opening"
        >
          {shots.map((shot, k) => (
            <div key={k} data-k={k} hidden={Math.abs(k - start) > 1} className="ss-panel" style={{ "--k": k, zIndex: shots.length - k } as CSSProperties}>
              <span aria-hidden className="ss-hangers" />
              <PhotoButton index={k} inert={k !== index} className="ss-mount">
                <Mounted shot={shot} eager={near && Math.abs(k - index) <= 1} />
              </PhotoButton>
              <span aria-hidden className="ss-veil" />
              {k < last && <span aria-hidden data-grip className="ss-grip"><img src={ART.pullShadow} alt="" loading="lazy" /><img src={ART.pull} alt="" loading="lazy" /><i /></span>}
            </div>
          ))}
        </div>
        <span aria-hidden className="ss-guide" />
      </Lit>

      <div className="ss-controls">
        <p className="ss-hint">
          <GripIcon size={22} className="mt-0.5 flex-none" />
          <span lang="km" className="leading-[1.8] text-balance">{index < last ? "អូសដៃចាប់ទៅឆ្វេង ដើម្បីមើលរូបបន្ទាប់" : "អូសទៅស្ដាំ ដើម្បីត្រឡប់ទៅរូបមុន"}</span>
          <span lang="en" className="text-balance">{index < last ? "Slide the handle left for the next photo" : "Slide it right to see the one before"}</span>
        </p>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => step(-1)} aria-disabled={index === 0} aria-label={km ? "រូបមុន" : "Previous photo"} className="ss-square ss-square-olive"><ChevronIcon dir="left" size={22} /></button>
          <p aria-live="polite" className={cn("lang-both min-w-[min(72px,18cqw)] text-center text-[19px] tabular-nums", !km && serif.className)}>{num(index + 1)} / {num(last + 1)}</p>
          <button type="button" onClick={() => step(1)} aria-disabled={index === last} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className="ss-square ss-square-olive"><ChevronIcon dir="right" size={22} /></button>
        </div>
        <Index shots={shots} />
      </div>
    </div>
  );
}

/** Every photograph at once, small, in the couple's own order. Choosing one closes the list and brings it into the opening. */
function Index({ shots }: { shots: Shot[] }) {
  const { index, choose } = usePhotographs();
  const { km, num } = useNumerals();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useHeldPage(open);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => { setOpen(true); dialog.current?.showModal(); }} className="ss-btn ss-btn-line">
        <IndexIcon size={22} />
        <span lang="km" className="leading-[1.75]">រូបទាំងអស់</span>
        <span lang="en">All photos</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="ss-index-title"
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="ss-index"
      >
        {open && (
          <>
            <div className="sticky top-0 z-1 flex items-center justify-between gap-3 bg-[#FAF8F3] px-5 pt-4 pb-3">
              <h3 id="ss-index-title">
                <span lang="km" className="block font-moul text-[17px] leading-[1.9]">រូបភាពទាំងអស់</span>
                <span lang="en" className={cn(serif.className, "block text-[25px] leading-tight")}>All photographs</span>
              </h3>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className="ss-square ss-square-olive"><CloseIcon size={21} /></button>
            </div>
            <ul className="grid grid-cols-3 gap-2.5 px-5 pt-1 pb-6 sm:grid-cols-4">
              {shots.map((shot, k) => (
                <li key={k}>
                  <button type="button" autoFocus={k === index} aria-current={k === index || undefined} aria-label={km ? `រូបភាពទី${num(k + 1)}` : `Photo ${k + 1}`} onClick={() => { choose(k); dialog.current?.close(); }} className="ss-thumb">
                    <Photo src={shot.src} alt="" className="aspect-[4/5] w-full object-cover object-[50%_30%]" />
                    <span className={cn("lang-both", !km && serif.className)}>{num(k + 1)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </dialog>
    </>
  );
}

/** One photograph: mounted on its own, in its own proportions, with no rail to slide on. */
function Single({ shot }: { shot: Shot }) {
  const [ratio, setRatio] = useState<number | null>();
  return (
    <div className="ss-single">
      <PhotoButton index={0} className="ss-mount">
        <span className="ss-print" data-ready={ratio !== undefined || undefined} style={{ aspectRatio: clamp(ratio || OPENING, 0.56, 1.9) }}>
          <Photo key={shot.src} src={shot.src} alt={shot.alt} onRatio={setRatio} className="size-full object-cover" />
        </span>
      </PhotoButton>
    </div>
  );
}

export function Gallery() {
  const { shots } = usePhotographs();
  if (shots.length === 0) return null;
  const one = shots.length === 1;
  return (
    <section id="ss-gallery" aria-labelledby="ss-gallery-title" data-one={one || undefined} className="ss-gallery">
      <Heading id="ss-gallery-title" km="រូបភាពរបស់យើង" en={one ? "Our photograph" : "Our photographs"} className="ss-gallery-title" />
      {one ? <Single shot={shots[0]} /> : <Screen shots={shots} />}
    </section>
  );
}
