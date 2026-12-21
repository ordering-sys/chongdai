"use client";

import { useEffect, useRef } from "react";

/**
 * While the guest scrolls, Angkor Dusk's ambient motion (lotuses bobbing, reflections
 * rippling, stars breathing, the rose light) holds still so the scroll itself stays
 * smooth: this marks the page with `data-ad-scrolling` (see app/globals.css). The
 * scroll-linked motion keeps running, since it is the scroll.
 */
export function AdCalmScroll() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return;
    // Replay on entry from either direction, without restarting while still visible.
    const blooms = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle("ad-opening", entry.isIntersecting);
      }
    });
    root.querySelectorAll(".ad-blossom").forEach(node => blooms.observe(node));
    let timer = 0;
    let scrolling = false;
    const onScroll = () => {
      if (!scrolling) { scrolling = true; root.setAttribute("data-ad-scrolling", ""); }
      clearTimeout(timer);
      timer = window.setTimeout(() => { scrolling = false; root.removeAttribute("data-ad-scrolling"); }, 220);
    };
    // Capture, so the scroll of a preview's own scroller counts as well as the page's.
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      blooms.disconnect();
      document.removeEventListener("scroll", onScroll, { capture: true });
      clearTimeout(timer);
      root.removeAttribute("data-ad-scrolling");
    };
  }, []);
  return <span ref={ref} hidden />;
}
