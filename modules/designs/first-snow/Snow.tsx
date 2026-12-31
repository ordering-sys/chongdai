"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { whileSeen } from "./quiet";

type Flake = { x: number; y: number; z: number; sway: number };

/** The same first snowfall every time: a small fixed random row. */
const seeded = (n: number) => { let s = 41; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: n }, (_, i): Flake => ({ x: r(), y: r(), z: i % 3 === 0 ? 1 : i % 3 === 1 ? 0.6 : 0.34, sway: r() * 6.28 })); };

/**
 * Sparse snow outdoors, at three depths: near flakes are larger, and move further than far ones,
 * both as they fall and as the guest scrolls. It rests off screen, under sheets and in hidden tabs;
 * a guest who asked for less motion sees it lie still.
 */
export function Snow({ count = 42, className = "fs-snow" }: { count?: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = canvas.current, pen = el?.getContext("2d");
    if (!el || !pen) return;
    const flakes = seeded(count);
    let w = 0, h = 0, id = 0, last = 0, slow = 0, use = flakes.length, top = el.getBoundingClientRect().top;
    const paint = () => {
      pen.clearRect(0, 0, w, h);
      pen.fillStyle = "#fff";
      for (let i = 0; i < use; i++) {
        const f = flakes[i];
        pen.globalAlpha = 0.35 + 0.5 * f.z;
        pen.beginPath();
        pen.arc(((((f.x + Math.sin(f.sway) * 0.012) % 1) + 1) % 1) * w, f.y * h, 0.8 + 2.1 * f.z, 0, 6.29);
        pen.fill();
      }
    };
    const size = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      w = el.offsetWidth; h = el.offsetHeight;
      el.width = Math.round(w * scale); el.height = Math.round(h * scale);
      pen.setTransform(scale, 0, 0, scale, 0, 0);
      paint();
    };
    const step = (now: number) => {
      id = requestAnimationFrame(step);
      const ms = now - last;
      if (ms < 30) return; // thirty pictures a second are plenty for snow
      // A phone that can't keep up gets fewer flakes, not slower ones.
      if (last && ms > 60 && ++slow > 12 && use > 14) { use = Math.round(use * 0.7); slow = 0; }
      last = now;
      const t = Math.min(ms, 60) / 1000, now2 = el.getBoundingClientRect().top, moved = h ? (now2 - top) / h : 0;
      top = now2;
      for (const f of flakes) {
        f.sway += t * (0.5 + f.z * 0.5);
        f.x += t * 0.008 * f.z;
        f.y = (((f.y + t * (0.026 + 0.062 * f.z) + moved * 0.22 * f.z) % 1.04) + 1.04) % 1.04;
      }
      paint();
    };
    const sizes = new ResizeObserver(size);
    sizes.observe(el);
    const stop = reduced ? undefined : whileSeen(el, (seen) => { cancelAnimationFrame(id); last = 0; if (seen) { top = el.getBoundingClientRect().top; id = requestAnimationFrame(step); } });
    return () => { cancelAnimationFrame(id); sizes.disconnect(); stop?.(); };
  }, [count, reduced]);
  return <canvas ref={canvas} aria-hidden className={className} />;
}
