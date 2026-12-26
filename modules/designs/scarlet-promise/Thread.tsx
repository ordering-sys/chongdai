"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { wayThrough, type Route } from "./routes";
import { drawThread } from "./cord";

/** The twisted cord that every stretch of the thread is painted with. Drawn once, at the top of the page. */
export function ThreadPaint() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <pattern id="sp-cord" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="5" height="5" fill="#a5262e" />
          <rect width="5" height="1.5" fill="#da5a53" />
          <rect y="3.7" width="5" height="1.3" fill="#6d141b" />
        </pattern>
        {/* The same cord where it lies on red silk: lit, with one gold strand, so that it is never lost there. */}
        <pattern id="sp-cord-lit" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="5" height="5" fill="#d9473f" />
          <rect width="5" height="1.7" fill="#f4c27c" />
          <rect y="3.9" width="5" height="1.1" fill="#7a141c" />
        </pattern>
      </defs>
    </svg>
  );
}

/**
 * The red thread through one section: a direct child of the section's box (./routes.ts has its
 * way, ./cord.ts draws it). It sits behind the words, takes no taps, and is only there to be
 * followed: nothing is said by it that isn't also said in words.
 */
export function Thread({ route, onMeasure, onDraw }: { route: Route; onMeasure?: () => void; onDraw?: (y: number) => void }) {
  const svg = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = svg.current, host = el?.parentElement;
    if (!el || !host) return;
    return drawThread(el, host, { still: reduced, onMeasure, onDraw, build: (w, h) => wayThrough(route, host, w, h) });
  }, [route, reduced, onMeasure, onDraw]);
  return (
    <svg ref={svg} aria-hidden data-route={route} className="sp-thread">
      <path data-line="" className="sp-thread-shade" />
      <path data-line="" className="sp-thread-cord" />
      <path data-glint="" className="sp-thread-glint" />
    </svg>
  );
}
