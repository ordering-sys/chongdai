"use client";

import { useEffect, useRef } from "react";

/**
 * A decorative layer whose CSS animations rest while it is off screen or the
 * tab is hidden, to spare a phone's battery: it sets `data-ov-paused`, which
 * ocean.css turns into `animation-play-state: paused`.
 */
export function PauseOffscreen({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = true;
    const sync = () => el.toggleAttribute("data-ov-paused", !visible || document.hidden);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);
  return <span ref={ref} aria-hidden className={className}>{children}</span>;
}
