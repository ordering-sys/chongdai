"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { animate, type AnimationPlaybackControls } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { AlbumIndex } from "./AlbumIndex";
import { serif } from "./fonts";
import { galleryFilm, lengthOf, restOf, type GalleryFilm } from "./galleryFilm";
import { ChevronIcon, EnlargeIcon, IndexIcon, UnrollIcon } from "./icons";
import { ART } from "./palette";
import { Photo, PhotoButton, useNumerals, usePhotographs } from "./Photographs";
import { layOut, PAINTED, placeOf, pulled, riverPath, settleAt } from "./strip";
import { Thread } from "./Thread";
import "./gallery.css";

/** How long the paper takes from one photograph to the next (s). */
const STEP = 0.5;

type Pull = { id: number; x: number; y: number; from: number; by: number; decided: boolean; tab: boolean; last: number; when: number; speed: number };

/** One of the two black rollers at the window's sides, with the paper wound on it. */
function Post({ side }: { side: "left" | "right" }) {
  return (
    <span aria-hidden className={cn("sp-post", `sp-post-${side}`)}>
      <span className="sp-coil"><i /></span>
      <span className="sp-post-rod"><i /><i /><i /><b /></span>
    </span>
  );
}

/**
 * "The Painted Handscroll": the photographs mounted along one ink landscape, which unrolls
 * sideways between two lacquer rollers as the guest scrolls, and winds back (./galleryFilm.ts). The rollers belong to the window and stay
 * still; the painting goes by behind them, with everything on it as one sheet.
 *
 * Nothing has to be tapped. A guest may also pull the silk tab or the painting itself: a short
 * pull shows a little more of the river and goes back; a deliberate one goes on to the next
 * photograph, as the buttons do. Only a finger that clearly goes sideways pulls, so the page
 * keeps its own scrolling. With less motion there is no film, and these are how it is turned.
 */
function Window() {
  const { shots, index, choose, arrive, follow } = usePhotographs();
  const { km } = useNumerals();
  const reduced = useReducedMotion();
  const n = shots.length;
  const view = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const [near, setNear] = useState(false);
  const [shapes, setShapes] = useState<Record<string, number>>({});
  const strip = useMemo(() => layOut(size ?? { width: 360, height: 470 }, shots.map((s) => shapes[s.id])), [size, shots, shapes]);

  const film = useRef<GalleryFilm | null>(null), measures = useRef({ strip, width: 0 });
  /** Where the strip is just now, and what is moving it. */
  const at = useRef<number | null>(null), moving = useRef<AnimationPlaybackControls | null>(null), pull = useRef<Pull | null>(null), dragged = useRef(false);

  const put = useCallback((x: number) => {
    const el = view.current?.parentElement;
    if (!el) return;
    at.current = x;
    const { strip, width } = measures.current, first = placeOf(strip, 0, width), last = placeOf(strip, strip.mounts.length - 1, width);
    const gone = first === last ? 0 : Math.min(1, Math.max(0, (first - x) / (first - last)));
    for (const s of el.querySelectorAll<HTMLElement>("[data-strip]")) s.style.transform = `translate3d(${x}px, 0, 0)`;
    // The rollers turn with the paper: their window light travels round, and what one gives the other takes up.
    el.style.setProperty("--turn", `${(((x * 0.4) % 26) + 26) % 26}px`);
    el.style.setProperty("--wound", `${gone}`);
  }, []);

  useLayoutEffect(() => {
    const el = view.current;
    if (!el) return;
    const sizes = new ResizeObserver(() => setSize((was) => (was?.width === el.clientWidth && was.height === el.clientHeight ? was : { width: el.clientWidth, height: el.clientHeight })));
    sizes.observe(el);
    return () => sizes.disconnect();
  }, []);

  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const coming = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); coming.disconnect(); } }, { rootMargin: "110% 0px" });
    coming.observe(el);
    return () => coming.disconnect();
  }, []);

  /** Unrolls to the chosen photograph from wherever the paper is. */
  const settle = useCallback((to: number, seconds: number) => {
    const goal = placeOf(strip, to, view.current?.clientWidth ?? 0);
    moving.current?.stop();
    moving.current = null;
    if (at.current === null || seconds === 0 || Math.abs(at.current - goal) < 0.5) return put(goal);
    moving.current = animate(at.current, goal, { duration: seconds, ease: [0.3, 0, 0.18, 1], onUpdate: put, onComplete: () => { moving.current = null; } });
  }, [strip, put]);

  // A photograph that has just said its shape moves the ones after it along; the paper moves with them, so nothing
  // jumps in the window. A new size of the window puts the chosen one back in the middle, without a journey.
  const was = useRef({ strip, index, width: 0 });
  useLayoutEffect(() => {
    const before = was.current, width = view.current?.clientWidth ?? 0;
    was.current = { strip, index, width };
    measures.current = { strip, width };
    if (film.current) return film.current.redraw();
    if (before.width !== width || at.current === null) return settle(index, 0);
    const shift = placeOf(strip, before.index, width) - placeOf(before.strip, before.index, width);
    const busy = !!moving.current || before.index !== index;
    if (shift) { put(at.current + shift); if (pull.current) pull.current.from += shift; }
    if (!pull.current?.decided) settle(index, reduced || !busy ? 0 : STEP);
  }, [index, strip, settle, put, reduced]);
  useEffect(() => () => moving.current?.stop(), []);
  // A guest whose focus was on the photograph that has just gone (arrow keys, or back from the viewer) has it on the new one.
  useLayoutEffect(() => {
    if (document.activeElement?.closest(".sp-print:not([data-on])")) view.current?.querySelector<HTMLElement>(".sp-print[data-on] button")?.focus({ preventScroll: true });
  }, [index]);

  // Times are the finger's own (`timeStamp`), so a busy phone that handles the moves late still reads a flick as one.
  const release = (going: boolean, when = 0) => {
    const p = pull.current;
    pull.current = null;
    view.current?.parentElement?.style.setProperty("--tab", "0px");
    if (!p?.decided) return;
    delete view.current!.parentElement!.dataset.pulling;
    const to = going ? settleAt(index, n, p.by, when - p.when > 90 ? 0 : p.speed, view.current!.clientWidth) : index;
    film.current?.pull(null);
    if (to !== index || film.current) choose(to);
    else settle(index, reduced ? 0 : 0.42);
  };
  const hand = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      dragged.current = false;
      // A second finger is a pinch, never a pull.
      if (pull.current || !e.isPrimary) return release(false);
      if (e.button !== 0 || n < 2) return;
      pull.current = { id: e.pointerId, x: e.clientX, y: e.clientY, from: at.current ?? 0, by: 0, decided: false, tab: !!(e.target as Element).closest(".sp-pull"), last: e.clientX, when: e.timeStamp, speed: 0 };
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const p = pull.current;
      if (!p || p.id !== e.pointerId) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      if (!p.decided) {
        if (Math.abs(dy) > 9 && Math.abs(dy) >= Math.abs(dx) * 0.75) { pull.current = null; return; }
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
        p.decided = dragged.current = true;
        moving.current?.stop();
        p.from = at.current ?? p.from;
        p.x = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
        view.current!.parentElement!.dataset.pulling = "";
        return;
      }
      const now = e.timeStamp;
      if (now > p.when) p.speed = 0.6 * p.speed + 0.4 * ((e.clientX - p.last) / (now - p.when));
      p.last = e.clientX;
      p.when = now;
      p.by = dx;
      if (film.current) film.current.pull(dx);
      else put(pulled(strip, p.from, dx, view.current!.clientWidth));
      if (p.tab) view.current!.parentElement!.style.setProperty("--tab", `${Math.max(-46, Math.min(8, dx * 0.45))}px`);
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => { if (pull.current?.id === e.pointerId) release(true, e.timeStamp); },
    onPointerCancel: (e: PointerEvent<HTMLElement>) => { if (pull.current?.id === e.pointerId) release(false); },
    // The tap that ends a pull is not a tap.
    onClickCapture: (e: MouseEvent) => { if (dragged.current && e.detail) { e.preventDefault(); e.stopPropagation(); } dragged.current = false; },
  };

  /** A photograph beside the chosen one can be tapped to come to the middle. */
  const pick = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as Element).closest("button")) return;
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left - (at.current ?? 0), i = strip.mounts.findIndex((m) => Math.abs(x - m.middle) < m.width / 2);
    if (i >= 0 && i !== index) choose(i);
  };

  // The page's own scroll unrolls the paper, once the window has its size.
  const sized = size !== null;
  useEffect(() => {
    const whole = view.current?.closest<HTMLElement>(".sp-gallery"), scene = view.current?.closest<HTMLElement>(".sp-room");
    if (!whole || !scene || !sized || reduced) return;
    whole.dataset.film = "";
    moving.current?.stop();
    const playing = galleryFilm(whole, scene, { count: n, measures: () => measures.current, put, arrive });
    film.current = playing;
    follow(playing.go);
    return () => { playing.stop(); film.current = null; follow(null); delete whole.dataset.film; };
  }, [reduced, sized, n, put, arrive, follow]);

  const height = size?.height ?? 470, part = (PAINTED.width / PAINTED.parts) * (height / PAINTED.height), parts = Math.ceil(strip.length / part) + 1;
  return (
    <div className="sp-window" data-one={n === 1 || undefined} {...hand}>
      <div ref={view} onClick={pick} className="sp-view">
        <div data-strip="" aria-hidden className="sp-sheet">
          {near && Array.from({ length: parts }, (_, k) => (
            <span key={k} className="sp-ink" style={{ left: Math.round(k * part), width: Math.ceil(part) + 1, backgroundImage: `url("${ART.ink[k % PAINTED.parts]}")` }} />
          ))}
        </div>
        <span aria-hidden className="sp-mist" />
        <span aria-hidden className="sp-daylight" />
        <div aria-hidden className="sp-river"><svg data-strip="" className="sp-sheet"><path d={riverPath(strip.length, height)} className="sp-thread-shade" /><path d={riverPath(strip.length, height)} className="sp-thread-cord" /></svg></div>
        <ul data-strip="" className="sp-sheet">
          {shots.map((shot, i) => {
            const m = strip.mounts[i];
            return (
              <li key={shot.id} aria-hidden={i !== index || undefined} inert={i !== index} data-on={i === index || undefined} className="sp-print" style={{ left: m.middle - m.width / 2, width: m.width, height: m.height }}>
                <PhotoButton index={i} className="size-full">
                  {(shapes[shot.id] !== undefined || i === index || (near && Math.abs(i - index) < 3)) && (
                    <Photo src={shot.src} alt={i === index ? shot.alt : ""} eager={near} onReady={(img) => setShapes((was) => ({ ...was, [shot.id]: img ? img.naturalWidth / img.naturalHeight : 0 }))} className="size-full object-cover" />
                  )}
                  <span aria-hidden className="sp-enlarge"><EnlargeIcon size={20} /></span>
                </PhotoButton>
              </li>
            );
          })}
        </ul>
        <span aria-hidden className="sp-view-edge" />
      </div>
      <Post side="left" />
      <Post side="right" />
      {n > 1 && (
        <button type="button" onClick={() => choose(index + 1)} aria-disabled={index === n - 1} aria-label={km ? "ទាញក្រណាត់សូត្រ ដើម្បីមើលរូបបន្ទាប់" : "Pull the silk tab for the next photo"} className="sp-pull">
          <span className="sp-pull-silk"><UnrollIcon size={22} /></span>
        </button>
      )}
    </div>
  );
}

/** The gallery: one scene as high as the screen, held while the paper unrolls. One photograph is a single framed print; without any, only the editor's marker is left. */
export function Handscroll() {
  const { shots, index, choose } = usePhotographs();
  const { km, num } = useNumerals();
  const [all, setAll] = useState(false);
  const n = shots.length;
  if (n === 0) return <div data-preview-section="gallery" />;
  return (
    <>
      <div data-preview-section="gallery" />
      <section
        id="sp-gallery"
        aria-labelledby="sp-gallery-title"
        className="sp-geo sp-reel sp-gallery"
        style={{ "--len": lengthOf(n) } as CSSProperties}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") choose(index + 1);
          else if (e.key === "ArrowLeft") choose(index - 1);
        }}
      >
        {/* Where going to a photo takes the page. */}
        {shots.map((shot, i) => <span key={shot.id} id={`sp-photo-${i}`} className="sp-mark" style={{ "--at": restOf(i, n) } as CSSProperties} />)}
        <div className="sp-ground sp-cinnabar sp-room">
          <Thread route="gallery" />
          <h2 id="sp-gallery-title" className="sp-room-title">
            <span lang="km" className="block font-moul text-[21px] leading-[1.95]">រូបភាពអនុស្សាវរីយ៍</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(32px,9.6cqw,42px)] leading-[1.2]")}>Photographs</span>
          </h2>
          <Window />
          {n > 1 && (
            <div className="sp-gallery-foot">
              <button type="button" aria-label={km ? "រូបមុន" : "Previous photo"} onClick={() => choose(index - 1)} aria-disabled={index === 0} className="sp-key"><ChevronIcon dir="left" size={22} /></button>
              <p aria-hidden className={cn("lang-both min-w-22 text-center text-[21px] leading-[1.6] lining-nums tabular-nums", !km && serif.className)}>{num(index + 1)} / {num(n)}</p>
              <button type="button" aria-label={km ? "រូបបន្ទាប់" : "Next photo"} onClick={() => choose(index + 1)} aria-disabled={index === n - 1} className="sp-key"><ChevronIcon dir="right" size={22} /></button>
              <button type="button" aria-haspopup="dialog" onClick={() => setAll(true)} className="sp-btn sp-btn-line sp-all">
                <IndexIcon size={20} />
                <span lang="km" className="leading-[1.75]">រូបទាំងអស់</span>
                <span lang="en">All photos</span>
              </button>
              <p aria-live="polite" className="sr-only"><span lang="km">រូបទី{num(index + 1)} ក្នុងចំណោម {num(n)}</span><span lang="en">Photo {index + 1} of {n}</span></p>
            </div>
          )}
        </div>
        <div aria-hidden className="sp-run" />
      </section>
      {n > 1 && <AlbumIndex open={all} onClose={() => setAll(false)} />}
    </>
  );
}
