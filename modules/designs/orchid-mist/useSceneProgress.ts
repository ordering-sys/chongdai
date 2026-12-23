"use client";

import { useEffect, type RefObject } from "react";
import { useMotionValue } from "motion/react";

/** The box the invitation scrolls in, or null when the page itself scrolls. */
function scrollerOf(el: HTMLElement) {
  let box = el.parentElement;
  while (box && box !== document.body && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement;
  return box === document.body ? null : box;
}

/**
 * How far `target` has crossed the view, from 0 to 1: from its top reaching the
 * view's top edge (`from: "top"`) or bottom edge ("bottom") until it has gone.
 * For a guest the page scrolls. In the previews (landing page, picker, editor)
 * the invitation scrolls in a box of its own, which motion's useScroll misses:
 * it reads the window, or measures past a box that isn't positioned.
 */
export function useSceneProgress(target: RefObject<HTMLElement | null>, from: "top" | "bottom") {
  const progress = useMotionValue(0);
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const box = scrollerOf(el);
    const measure = () => {
      const { top, height } = el.getBoundingClientRect();
      const view = box?.getBoundingClientRect() ?? { top: 0, height: window.innerHeight };
      const room = from === "bottom" ? view.height : 0;
      progress.set(Math.min(1, Math.max(0, (view.top + room - top) / (height + room))));
    };
    measure();
    const source = box ?? window;
    source.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      source.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [target, from, progress]);
  return progress;
}
