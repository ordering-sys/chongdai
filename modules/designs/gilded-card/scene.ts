"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/**
 * Gilded Card's one scroll clock. Every scene on the page is a plain function of where the
 * page stands: no spring, no easing in time, no "once". So a guest who stops sees a finished
 * still, and scrolling up retraces exactly the way down. Lenis (from GuestShell) smooths the
 * scrolling itself; nothing here adds to it.
 *
 * One scroll listener reads every scene, then writes every scene, in the same frame. Where
 * the page can't drive it (server HTML, reduced motion, a preview box that scrolls by itself)
 * nothing is written and the stylesheet's default, the finished pose, stands.
 */

/** `y`: how far the page has scrolled, `max`: how far it can, `height`: the screen (steady while a phone's toolbars slide). */
export type PageAt = { y: number; max: number; height: number };
type Reader = (page: PageAt) => (() => void) | void;

const readers = new Set<Reader>();
let frame = 0;
let watch: ResizeObserver | undefined;

function run() {
  const html = document.documentElement;
  const page = { y: window.scrollY, max: html.scrollHeight - window.innerHeight, height: html.clientHeight };
  const writes = [...readers].map((read) => read(page));
  for (const write of writes) write?.();
}

/** Read the page again in the next frame. */
export function later() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(run);
}

/** Call `read` on every scroll, and whenever the page's size changes (fonts, photos, language, rotation). It returns what to write. */
export function onPage(read: Reader) {
  if (readers.size === 0) {
    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", later);
    watch = new ResizeObserver(later);
    watch.observe(document.body);
  }
  readers.add(read);
  later();
  return () => {
    readers.delete(read);
    if (readers.size > 0) return;
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", run);
    window.removeEventListener("resize", later);
    watch?.disconnect();
  };
}

/** True when no box between `el` and the page scrolls on its own (so the window does). */
export function scrollsWithWindow(el: HTMLElement | null) {
  for (let node = el?.parentElement; node && node !== document.body; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === "auto" || overflowY === "scroll") return false;
  }
  return !!el;
}

/**
 * Where an element stands on the page in the layout itself. Not getBoundingClientRect: that includes the
 * lean of the sheet around it, so a part would depend on how the page got there instead of where it is.
 */
function topOf(el: HTMLElement) {
  let y = el.offsetTop;
  for (let box = el.offsetParent; box instanceof HTMLElement; box = box.offsetParent) y += box.offsetTop + box.clientTop;
  return y;
}

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
/** How far `v` is from `a` to `b`, kept between 0 and 1. */
export const part = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

/** A line of the element (0 its top, 1 its foot) meeting a line of the screen (0 the top, 1 the foot). */
type Mark = readonly [element: number, screen: number];
/** The usual entrance: the element's top comes up from just above the tab bar to four fifths of the way down. */
const ENTER = { from: [0, 0.97], to: [0, 0.78] } as const;

/**
 * Writes how far an element has come (0 to 1) into a CSS variable on it, `--p` unless named.
 * Put the ref on an element that is never moved itself: its children read the variable.
 * A scene near the foot of the page ends where the page does, so it always finishes.
 */
export function useScene<T extends HTMLElement = HTMLDivElement>({ from = ENTER.from, to = ENTER.to, name = "--p", flat }: { from?: Mark; to?: Mark; name?: string; flat?: number } = {}) {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();
  const [f0, f1] = from;
  const [t0, t1] = to;
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !scrollsWithWindow(el)) return;
    let last = "";
    const stop = onPage(({ y, max, height }) => {
      const top = topOf(el);
      const tall = el.offsetHeight;
      const end = Math.min(top + t0 * tall - t1 * height, max - 1);
      const start = Math.min(top + f0 * tall - f1 * height, end - 1);
      const p = clamp((y - start) / (end - start));
      const text = p.toFixed(4);
      if (text === last) return;
      return () => {
        last = text;
        el.style.setProperty(name, text);
        // Past this point it lies flat: no transform at all, so the words are drawn sharp.
        if (flat !== undefined) el.toggleAttribute("data-flat", p >= flat);
      };
    });
    return () => {
      stop();
      el.style.removeProperty(name);
      el.removeAttribute("data-flat");
    };
  }, [reduce, f0, f1, t0, t1, name, flat]);
  return ref;
}
