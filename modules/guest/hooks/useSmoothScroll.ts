"use client";

import { useEffect, useRef } from "react";
import type Lenis from "lenis";
import { createSmoothScroll } from "@/components/motion/smooth-scroll";

/**
 * Lenis smooth scrolling for the guest invitation (the window scrolls, so
 * motion's useScroll parallax keeps working). Paused while `paused` is true
 * (doors closed, a sheet open). Off for "reduce motion" and touch-only
 * phones keep their native momentum, which Lenis leaves alone by default.
 */
export function useSmoothScroll(paused: boolean) {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scroll = createSmoothScroll({
      anchors: true,
      // Bottom sheets (<dialog>) scroll on their own. The venue map does not zoom with the wheel, so the page glides over it.
      prevent: (node) => !!node.closest("dialog"),
    });
    lenis.current = scroll.lenis;
    return () => {
      scroll.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    if (paused) lenis.current?.stop();
    else lenis.current?.start();
  }, [paused]);
}
