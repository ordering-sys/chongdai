"use client";

import { useEffect, useRef } from "react";

/** "The last ray returns": how long the light takes along the window's stone. */
const RAY = 650;

/**
 * Listens to the scroll of whatever shows the page (the window, or a preview's box) for the two
 * things CSS can't do by itself: ambient motion holds still while the guest scrolls
 * (`data-ad-scrolling`), and one ray of light crosses the first window when the guest is back at
 * the top after reaching the end. It waits for the next whole trip before it does so again.
 */
export function DuskScroll() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0, armed = false, scrolling = false, ray: Animation | undefined;
    const onScroll = (e: Event) => {
      const box = e.target === document ? document.documentElement : (e.target as Element);
      if (!box.contains(root)) return;
      if (!scrolling) { scrolling = true; root.setAttribute("data-ad-scrolling", ""); }
      clearTimeout(timer);
      timer = window.setTimeout(() => { scrolling = false; root.removeAttribute("data-ad-scrolling"); }, 220);
      const left = box.scrollHeight - box.clientHeight - box.scrollTop;
      if (left < box.clientHeight * 0.12) armed = true;
      else if (armed && box.scrollTop <= 2) {
        armed = false;
        if (!still.matches) ray = root.querySelector(".ad-ray")?.animate([{ opacity: 0, transform: "translateX(-60%)" }, { opacity: 1, offset: 0.4 }, { opacity: 0, transform: "translateX(60%)" }], { duration: RAY, easing: "ease-in-out" });
      }
    };
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      clearTimeout(timer);
      ray?.cancel();
      root.removeAttribute("data-ad-scrolling");
    };
  }, []);
  return <span ref={ref} hidden />;
}
