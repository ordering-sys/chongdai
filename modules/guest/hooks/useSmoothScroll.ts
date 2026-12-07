"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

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
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: true,
      // Let bottom sheets (<dialog>) and map widgets scroll on their own.
      prevent: (node) => !!node.closest("dialog, .leaflet-container"),
    });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    if (paused) lenis.current?.stop();
    else lenis.current?.start();
  }, [paused]);
}
