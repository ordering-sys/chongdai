"use client";

import { useCallback, useRef } from "react";
import type Lenis from "lenis";
import { createSmoothScroll } from "./smooth-scroll";

/**
 * Lenis smooth scrolling inside one scroll box (an invitation preview card or
 * dialog), with the same feel as the guest page. The wheel over the box moves
 * only the box, never the page behind it, even at its top and bottom; lists
 * inside it (a dropdown) still scroll on their own. Off for "reduce motion":
 * the box then scrolls natively (give it `overscroll-contain` so the page stays put).
 *
 * Returns `ref` for the box, whose first child is the scrolling content (a
 * callback ref, so it also works for a box that appears later, like a dialog's);
 * `box`, to measure the box; and `scrollTo`, which glides it to a position.
 * `resetKey` rebuilds it, back at the top, when the content changes (another template).
 */
export function useSmoothScrollIn<T extends HTMLElement = HTMLDivElement>(resetKey?: unknown) {
  const box = useRef<T | null>(null);
  const lenis = useRef<Lenis | null>(null);

  const ref = useCallback(
    (wrapper: T | null) => {
      box.current = wrapper;
      const content = wrapper?.firstElementChild;
      if (!wrapper || !(content instanceof HTMLElement)) return;
      wrapper.scrollTop = 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const scroll = createSmoothScroll({ wrapper, content, overscroll: false, allowNestedScroll: true });
      lenis.current = scroll.lenis;
      return () => {
        scroll.destroy();
        lenis.current = null;
        box.current = null;
      };
    },
    // A new key gives a new ref, so React detaches the old scroller and attaches a fresh one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resetKey],
  );

  /** Glides the box to `top` (px), clamped to its length; jumps when there is no smooth scrolling. */
  const scrollTo = useCallback((top: number) => {
    if (lenis.current) lenis.current.scrollTo(top, { duration: 1.1 });
    else box.current?.scrollTo({ top });
  }, []);

  return { ref, box, scrollTo };
}
