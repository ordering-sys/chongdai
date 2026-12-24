"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useImperativeHandle, useRef, type Ref } from "react";
import { ART } from "./palette";

export type LinenHandle = {
  /** One stronger breath of air. */
  lift: (ms: number) => void;
  /** The light air that is always there, on or off. */
  breathe: (on: boolean) => void;
  still: () => void;
};

/** Rows the cloth is cut into. Enough that no step shows at three pixels to the point. */
const ROWS = 90;

/**
 * The curtain, gathered at its outer edge. The picture of the cloth is redrawn row by row,
 * each a little wider and later than the one above, so the free hem moves most and the
 * gathered edge not at all. While it breathes it is drawn thirty times a second; still, and
 * wherever a canvas can't be had, it is the plain picture.
 */
export function Linen({ ref }: { ref?: Ref<LinenHandle> }) {
  const box = useRef<HTMLSpanElement>(null);
  const cloth = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useImperativeHandle(ref, () => {
    let frame = 0, last = 0, start = 0, breathing = false, calm = 0, gust = { at: 0, for: 0 };
    const still = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      calm = 0;
      gust = { at: 0, for: 0 };
      box.current?.removeAttribute("data-moving");
    };
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const lifting = now < gust.at + gust.for;
      if (!lifting && now - last < 30) return;
      const img = cloth.current, c = canvas.current, g = c?.getContext("2d");
      if (!img?.complete || !img.naturalWidth || !c || !g || !img.clientWidth) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = img.clientWidth * dpr, h = img.clientHeight * dpr, sh = img.naturalHeight / ROWS;
      const cw = Math.round(w * 1.3), ch = Math.round(h);
      if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
      // It comes to life and to rest over a second or so, never at once.
      calm += ((breathing ? 1 : 0) - calm) * Math.min(1, (now - last || 16) / 900);
      last = now;
      if (!breathing && !lifting && calm < 0.01) return still();
      const s = (now - start) / 1000;
      // Rises quickly and falls back slowly; exactly nothing at both ends.
      const t = lifting ? Math.max(0, (now - gust.at) / gust.for) : 1;
      const air = Math.sin(Math.PI * t ** 0.7) + calm * (0.17 + 0.13 * Math.sin(s * 0.83) + 0.08 * Math.sin(s * 1.7 + 1));
      const tall = h * (1 - 0.022 * Math.min(1, air));
      g.clearRect(0, 0, cw, ch);
      for (let i = 0; i < ROWS; i++) {
        const v = i / ROWS;
        const swing = air * v ** 1.7 * (0.2 + 0.09 * Math.sin(v * 5 - (lifting ? t * 7 : 0) - s * 1.5));
        g.drawImage(img, 0, i * sh, img.naturalWidth, sh, 0, v * tall, w * (1 + swing), tall / ROWS + 0.8);
      }
      box.current?.setAttribute("data-moving", "");
    };
    const run = () => {
      if (frame) return;
      last = performance.now();
      start ||= last;
      frame = requestAnimationFrame(draw);
    };
    return {
      lift: (ms) => { gust = { at: performance.now(), for: ms }; run(); },
      breathe: (on) => { breathing = on; if (on) run(); },
      still: () => { breathing = false; still(); },
    };
  }, []);

  return (
    <span ref={box} aria-hidden className="lc-linen">
      <img ref={cloth} src={ART.linen} width={300} height={1356} alt="" />
      <canvas ref={canvas} />
    </span>
  );
}
