"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { RIVER, type RiverScene } from "./palette";
import { whileSeen } from "./quiet";
import { scroller } from "./watch";

/** Only a phone on its side has the whole window; every other screen has the column, and the tall river. */
const WIDE = "(min-width: 760px) and (max-height: 480px)";

/**
 * The river: a still, and over it a loop of the same water as soon as that can play. The loop has whole
 * wave periods, so it has no seam, and it begins with the still's own moment. It runs only on screen and
 * under nothing. Previews in a box, less motion and saved data keep the still.
 */
export function River({ scene, eager, className }: { scene: RiverScene; eager?: boolean; className?: string }) {
  const box = useRef<HTMLSpanElement>(null), film = useRef<HTMLVideoElement>(null), reduced = useReducedMotion(), art = RIVER[scene];
  useEffect(() => {
    const el = box.current, video = film.current;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!el || !video || reduced || saving || scroller(el)) return;
    const over = new AbortController();
    video.addEventListener("playing", () => { el.dataset.film = ""; }, { signal: over.signal });
    let seen = false;
    const run = () => { if (seen && video.src) video.play().catch(() => {}); else video.pause(); };
    // Fetched one screen ahead, and never before the page itself has come.
    const load = () => { if (video.src || over.signal.aborted) return; video.src = matchMedia(WIDE).matches ? art.film.wide : art.film.tall; run(); };
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      if (document.readyState === "complete") load();
      else window.addEventListener("load", load, { once: true, signal: over.signal });
    }, { rootMargin: "100% 0px" });
    near.observe(el);
    const calm = whileSeen(el, (s) => { seen = s; run(); });
    return () => { over.abort(); near.disconnect(); calm(); delete el.dataset.film; video.pause(); video.removeAttribute("src"); video.load(); };
  }, [art, reduced]);
  return (
    <span ref={box} aria-hidden data-scene={scene} className={cn("wm-river", className)}>
      <span className="wm-river-set">
        <picture><source media={WIDE} srcSet={art.wide} /><img src={art.tall} alt="" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} /></picture>
        <video ref={film} muted loop playsInline preload="none" tabIndex={-1} />
      </span>
    </span>
  );
}
