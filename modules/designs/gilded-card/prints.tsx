"use client";

/* eslint-disable @next/next/no-img-element -- the host's photos from Supabase Storage (signed URLs) */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { clamp, later, onPage, part, scrollsWithWindow } from "./scene";
import { GcViewerButton } from "./viewer";
import "./scene.css";

type Shot = { src: string; alt: string };

/** Each photograph's own stretch of scroll, as shares of it: the sheet lifts, the print rests, the next one takes its place. */
const LIFT = [0.12, 0.38] as const;
const LEAVE = 0.76;
/** That stretch in screens: shorter for long collections. */
const stretch = (n: number) => (n <= 6 ? 1 : n <= 10 ? 0.75 : 0.55);
/** Too low a screen to hold a print and the tab bar together. */
const LOW = "(max-height: 540px)";

const two = (n: number) => String(n).padStart(2, "0");
const smooth = (v: number) => v * v * (3 - 2 * v);

/**
 * The Gilder's Prints: the wedding photographs on heavy ivory mats, one at a time on the navy
 * cloth. A sheet of glassine lies over each. As the guest scrolls it lifts from one corner,
 * and behind the moving fold the border pressed into the mat turns to gold leaf; the print then
 * rests, whole and still, before it moves up off the next. All of it hangs on one number (where
 * the fold is), so scrolling up lowers the same corner along the same line.
 *
 * The photographs themselves are never tinted, bent or cut. Where the page can't hold them still
 * (server HTML, a preview box, reduced motion, a single photo, a low screen) the finished prints
 * stand one under another.
 */
export function GilderPrints({ photos }: { photos: Shot[] }) {
  const probe = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const low = window.matchMedia(LOW);
    const decide = () => setHeld(!reduce && photos.length > 1 && !low.matches && scrollsWithWindow(probe.current));
    // Deferred a tick, so the first paint matches the server's.
    const timer = setTimeout(decide);
    low.addEventListener("change", decide);
    return () => {
      clearTimeout(timer);
      low.removeEventListener("change", decide);
    };
  }, [reduce, photos.length]);
  return (
    <div ref={probe}>
      {held ? <Bench photos={photos} /> : (
        <ul className="gc-prints">
          {photos.map((p, i) => <li key={p.src + i}><Print shot={p} index={i} count={photos.length} load front /></li>)}
        </ul>
      )}
    </div>
  );
}

function Bench({ photos }: { photos: Shot[] }) {
  const track = useRef<HTMLDivElement>(null);
  const n = photos.length;
  const step = stretch(n);
  const [front, setFront] = useState(0);
  // Photographs already asked for: the one in front and its neighbours, then kept.
  const [loaded, setLoaded] = useState(1);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const prints = [...el.querySelectorAll<HTMLElement>(".gc-print")];
    const thread = el.querySelector<HTMLElement>(".gc-thread")!;
    const piles = [...el.querySelectorAll<HTMLElement>(".gc-pile")];
    let last = -1;
    // A mat takes its photograph's shape when that arrives: measure the fold again.
    const shape = new ResizeObserver(() => { last = -1; later(); });
    prints.forEach((print) => shape.observe(print));
    const stop = onPage(({ height }) => {
      const box = el.getBoundingClientRect();
      // Off the screen, both ways: leave the poses at their ends.
      const at = clamp(-box.top / (height * step), 0, n - 1 + LEAVE);
      if (at === last) return;
      const sizes = prints.map((p) => [p.offsetWidth, p.offsetHeight]);
      const now = Math.min(n - 1, Math.floor(at));
      const u = at - now;
      const go = now < n - 1 ? part(u, LEAVE, 1) : 0;
      const showing = go > 0.5 ? now + 1 : now;
      return () => {
        last = at;
        prints.forEach((print, i) => {
          const near = i === now || i === now + 1;
          print.style.visibility = near ? "visible" : "hidden";
          if (!near) return;
          const [w, h] = sizes[i];
          const lift = i === now ? smooth(part(u, ...LIFT)) : 0;
          // At rest the corner already stands a hair off the mat; it ends past the opposite corner.
          const q = 95 - lift * 101;
          print.style.setProperty("--q", `${q.toFixed(3)}%`);
          print.style.setProperty("--k", `${((q / 100) * (w + h)).toFixed(2)}px`);
          print.style.setProperty("--lift", clamp(lift * 12).toFixed(3));
          print.style.setProperty("--flap", (part(lift, 1, 0.72)).toFixed(3));
          print.toggleAttribute("data-lifting", lift < 1);
          // The one leaving moves up; the next comes out of the shade under it, a little low and small, and takes its place.
          print.style.opacity = i === now ? "" : clamp(go * 3).toFixed(3);
          print.style.transform = i === now
            ? `translate3d(0, ${(-go * (h / 2 + height * 0.5 + 10)).toFixed(2)}px, 0)`
            : `translate3d(0, ${((1 - go) * 26).toFixed(2)}px, 0) scale(${(0.955 + go * 0.045).toFixed(4)})`;
        });
        thread.style.setProperty("--p", (at / (n - 1 + LEAVE)).toFixed(4));
        piles.forEach((pile, i) => pile.style.setProperty("--pile", smooth(clamp(at - i - LEAVE + 0.2)).toFixed(4)));
        setFront(showing);
        setLoaded((v) => Math.max(v, showing + 1));
      };
    });
    return () => {
      shape.disconnect();
      stop();
    };
  }, [n, step]);

  return (
    <div ref={track} className="relative" style={{ height: `${100 + (n - 1 + LEAVE) * step * 100}svh` }}>
      <div className="gc-stage">
        <span aria-hidden className="gc-pile" /><span aria-hidden className="gc-pile" />
        {photos.map((p, i) => (
          <Print key={p.src + i} shot={p} index={i} count={n} load={i <= loaded} front={i === front} veil style={{ zIndex: n - i, visibility: i > 1 ? "hidden" : undefined }} />
        ))}
        <span aria-hidden className="gc-thread"><i /></span>
      </div>
    </div>
  );
}

function Print({ shot, index, count, load, front, veil, style }: { shot: Shot; index: number; count: number; load: boolean; front: boolean; veil?: boolean; style?: CSSProperties }) {
  // The mat is cut to the photograph: tall for tall, wide for wide.
  const [ratio, setRatio] = useState<number>();
  const measure = (img: HTMLImageElement | null) => {
    if (img?.naturalWidth) setRatio(Math.round((img.naturalWidth / img.naturalHeight) * 1000) / 1000);
  };
  return (
    <figure className="gc-print" aria-hidden={!front || undefined} style={{ ...style, ...(ratio ? ({ "--r": clamp(ratio, 0.5, 2.2) } as CSSProperties) : undefined) }}>
      <span aria-hidden className="gc-print-mat" />
      <span aria-hidden className="gc-print-rule" />
      <span aria-hidden className="gc-print-foil" />
      <GcViewerButton index={index} tabIndex={front ? 0 : -1} className="relative">
        <span className="gc-print-photo">
          {load && <img ref={measure} src={shot.src} alt={shot.alt} loading={veil ? "eager" : "lazy"} decoding="async" draggable={false} onLoad={(e) => measure(e.currentTarget)} />}
        </span>
      </GcViewerButton>
      <figcaption className="gc-print-count">
        <span lang="km" className="text-[14px] leading-[1.8]">{toKhmerNumerals(two(index + 1))} / {toKhmerNumerals(two(count))}</span>
        <span lang="en" className={cn("font-serif text-[16px] italic tabular-nums")}>{two(index + 1)} / {two(count)}</span>
      </figcaption>
      {veil && <><span aria-hidden className="gc-print-flash" /><span aria-hidden className="gc-veil" /><span aria-hidden className="gc-veil-shade" /><span aria-hidden className="gc-veil-flap" /></>}
    </figure>
  );
}
