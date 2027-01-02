"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { ART } from "./palette";
import { spare } from "./quality";
import { draw, GONE, MARGIN, swarm } from "./swarm";

/**
 * The heart on the closed doors. While they wait it is one picture, with a few loose butterflies at its edge that
 * open and close their wings (CSS). On the tap a canvas as large as the doors takes the picture's place
 * and every paper butterfly leaves on its own curve. If the canvas can't be had, the picture simply fades.
 */
export function Heart({ opening }: { opening: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null), still = useRef<HTMLSpanElement>(null), sheet = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = canvas.current, box = still.current, wings = sheet.current, c = el?.getContext("2d");
    if (!opening || !el || !box || !c || !wings?.naturalWidth) return;
    const light = spare(), all = light ? swarm().filter((_, i) => i % 5 < 2) : swarm();
    const dpr = Math.min(window.devicePixelRatio || 1, light ? 1 : 1.5), room = el.getBoundingClientRect(), at = box.getBoundingClientRect();
    el.width = Math.round(room.width * dpr);
    el.height = Math.round(room.height * dpr);
    const s = at.width / (1 + 2 * MARGIN), x = at.left - room.left + s * MARGIN, y = at.top - room.top + s * MARGIN;
    let first = 0, id = 0;
    const step = (now: number) => {
      first ||= now;
      const t = (now - first) / 1000;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, el.width, el.height);
      if (t > GONE) return;
      c.setTransform(dpr, 0, 0, dpr, x * dpr, y * dpr);
      draw(c, wings, all, s, t);
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [opening]);
  return (
    <>
      <span ref={still} aria-hidden className="bw-heart">
        <img src={ART.heart} width={680} height={680} alt="" fetchPriority="high" />
        {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} data-loose={i}><b /><b /></i>)}
        <img ref={sheet} src={ART.paperWings} width={384} height={97} alt="" className="bw-heart-sheet" />
      </span>
      <canvas ref={canvas} aria-hidden className="bw-swarm" />
    </>
  );
}
