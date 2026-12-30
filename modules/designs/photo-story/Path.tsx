"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { toKhmerNumerals } from "@/lib/khmer";
import { drawn, ease, going, mix, roomFor, sized, wind } from "./film";
import { Flight } from "./Flier";
import { ART } from "./palette";
import { usePhotographs } from "./Photographs";
import { Print } from "./Print";
import { scroller } from "./watch";

const LIME: [number, number][] = [[108, 150], [78, 118], [30, 132], [10, 96], [44, 60], [88, 74], [94, 34], [52, 16], [14, 40], [6, 88], [40, 150], [86, 142], [96, 90], [70, 20], [24, 14], [-12, 44]];
const EMERALD: [number, number][] = [[-14, 60], [16, 24], [60, 30], [92, 62], [84, 120], [36, 146], [8, 120], [20, 70], [70, 14], [112, 40]];

/**
 * The gallery (chapter 04): the photographs the first three chapters left over, along the garden
 * path. The garden stays behind the page and slowly comes nearer. Each photograph is held in the
 * middle of the screen for half a screen of scrolling: it opens from an oval, as the gate did, to its
 * whole width and shape, lies quite still in its ivory mat, and steps back as the next one comes.
 * It opens by itself, and everything is a place in the scroll, so the way back is the same way.
 * Without motion (or JavaScript) the photographs simply stand on the path, whole.
 */
export function Path({ from, children }: { from: number; children: ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const { shots, enlarge } = usePhotographs();
  const reduced = useReducedMotion();
  const prints = shots.slice(from);
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    // In a preview's box the "screen" is that box.
    const unsize = scroller(el) ? sized([scroller(el)!], () => { const v = `${roomFor(el)}px`; if (el.style.getPropertyValue("--view") !== v) el.style.setProperty("--view", v); }) : () => {};
    const walk = wind(el.querySelector(".jg-walk > img"), [{ transform: "scale(1.02)" }, { transform: `scale(${mix(1.35, 1.8, Math.min(1, prints.length / 4))})` }]);
    const ends = [unsize, going(el, { from: 1, to: 0 }, { lag: 110, draw: (q) => walk.to(q) }), walk.end];
    for (const li of el.querySelectorAll<HTMLElement>(".jg-step")) {
      const last = !li.nextElementSibling, find = (name: string) => li.querySelector(name);
      const open = [
        wind(find(".jg-mount-photo"), drawn((q) => { const t = ease(0.12, 0.9, q); return { clipPath: `ellipse(${mix(27, 74, t)}% ${mix(30, 74, t)}% at 50% ${mix(44, 50, t)}%)` }; })),
        wind(find(".jg-print > img"), drawn((q) => ({ transform: `scale(${mix(1.26, 1, ease(0, 1, q))})` }))),
        wind(find(".jg-rim"), drawn((q) => { const t = ease(0.12, 0.9, q); return { opacity: 1 - ease(0.82, 0.95, q), transform: `translate3d(0, ${mix(-4, 0, t)}%, 0) scale(${mix(27, 74, t) / 74}, ${mix(30, 74, t) / 74})` }; })),
        wind(find(".jg-mat"), drawn((q) => { const t = ease(0.62, 1, q); return { opacity: t, transform: `scale(${mix(0.93, 1, t)})` }; })),
      ];
      const back = wind(find(".jg-mount"), last ? [{ transform: "none" }, { transform: "none" }] : drawn((q) => ({ transform: `perspective(1200px) translate3d(0, ${ease(0, 1, q) * -5}%, 0) rotateX(${ease(0, 1, q) * 13}deg) scale(${1 - ease(0, 1, q) * 0.14})`, opacity: 1 - ease(0.35, 1, q) * 0.75 })));
      ends.push(
        going(li, { from: 0.78, to: 0.1, edge: "top" }, { lag: 90, draw: (q) => { for (const f of open) f.to(q); } }), ...open.map((f) => f.end),
        going(find(".jg-leave") as HTMLElement, { from: 0.4, to: -0.15, edge: "top" }, { lag: 90, draw: (q) => back.to(q) }), back.end,
      );
    }
    return () => { for (const end of ends) end(); };
  }, [reduced, prints.length]);
  return (
    <section ref={box} aria-labelledby="jg-gallery" className="jg-path" data-film={reduced ? undefined : ""} data-air>
      <div aria-hidden className="jg-walk"><img src={ART.garden} width={960} height={1702} alt="" loading="lazy" /><Flight kind="lime" path={LIME} size={62} /><Flight kind="emerald" path={EMERALD} size={76} /></div>
      <div className="jg-path-in">
        {children}
        <ol>
          {prints.map((shot, i) => {
            const n = from + i + 1;
            return (
              <li key={shot.id} className="jg-step">
                <div className="jg-hold">
                  <div className="jg-mount">
                    <span aria-hidden className="jg-mat" />
                    <button type="button" onClick={() => enlarge(n - 1)} className="jg-mount-photo"><Print src={shot.src} alt={shot.alt} /></button>
                    <span aria-hidden className="jg-rim-box"><span className="jg-rim" /></span>
                    <p aria-hidden className="jg-mount-number"><span lang="km">{toKhmerNumerals(n)} / {toKhmerNumerals(shots.length)}</span><span lang="en" className="font-serif">{n} / {shots.length}</span></p>
                  </div>
                </div>
                <span aria-hidden className="jg-leave" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
