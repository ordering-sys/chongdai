"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion/react";

/**
 * Click handler for a page's root: `#section` links inside it glide to their section instead of jumping.
 * The wheel, a touch or a key stops the glide, so the visitor always stays in control. With reduced
 * motion the browser's own jump is left alone.
 */
export function useAnchorScroll() {
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);

  return (e: React.MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const hash = (e.target as Element).closest('a[href^="#"]')?.getAttribute("href");
    const section = hash && document.getElementById(hash.slice(1));
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    stop.current?.();

    const from = window.scrollY;
    // Measured on every frame: images that load on the way can move the section.
    const goal = () => {
      const top = section.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(section).scrollMarginTop);
      return Math.max(0, Math.min(top, document.documentElement.scrollHeight - window.innerHeight));
    };
    const glide = animate(0, 1, {
      // Longer for a longer way, between 0.7 and 1.3 seconds.
      duration: Math.min(1.3, 0.7 + Math.abs(goal() - from) / 8000),
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (p) => window.scrollTo(0, from + (goal() - from) * p),
      onComplete: () => finish(),
    });
    const events = ["wheel", "touchstart", "keydown"] as const;
    const finish = () => {
      glide.stop();
      events.forEach((name) => window.removeEventListener(name, finish));
      stop.current = null;
    };
    events.forEach((name) => window.addEventListener(name, finish, { passive: true }));
    stop.current = finish;

    // What a normal jump does too: the address changes, and Tab continues from the section.
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    section.tabIndex = -1;
    section.style.outline = "none";
    section.focus({ preventScroll: true });
  };
}
