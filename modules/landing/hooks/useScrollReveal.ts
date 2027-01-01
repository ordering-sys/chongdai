"use client";

import { useEffect, type RefObject } from "react";

/**
 * Plays the entrance of each `data-reveal` part inside `root` once, when it scrolls into view (styles in
 * `app/globals.css`). Only parts still below the screen are hidden first, and only by this script: without
 * it, for search engines, with reduced motion, and for parts added later, everything simply shows.
 */
export function useScrollReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...root.current.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          // Also those already passed, after a jump down the page.
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          target.setAttribute("data-reveal", "in");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of waiting) {
      el.setAttribute("data-reveal", "wait");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of waiting) el.setAttribute("data-reveal", "");
    };
  }, [root]);
}
