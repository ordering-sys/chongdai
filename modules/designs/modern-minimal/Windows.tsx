"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { drawn, ease, enter, going, wind } from "./film";
import { ART } from "./palette";
import { usePhotographs } from "./Photographs";
import { Print } from "./Print";

/** How `n` photographs are laid: right and tall, left and lower, then one wide; a last one over is always wide. */
function place(i: number, n: number) {
  const step = i % 3;
  if (n === 1) return "one";
  return step === 2 || (step === 0 && i === n - 1) ? "wide" : step === 0 ? "right" : "left";
}

/**
 * "Three Windows of Light". The photographs lie on the page in the host's order and in their own
 * shapes, each in its own opening of white paper. While one goes by, the sunlight of the window
 * leaves its paper (20–40% of the way), leaves it clear (40–80%) and comes into the next margin
 * (80–100%); upwards it runs back the same way. The light stays behind the photographs.
 * Each photograph is uncovered from the outer edge of the page as it comes up the screen, and then
 * lies still: whole, in its own colours. `from`: the first one shown
 * here; the portrait above is not repeated when there are others. A tap shows one whole (./Photographs.tsx).
 */
export function Windows({ from, captions }: { from: number; captions: ReactNode[] }) {
  const { shots: all, enlarge } = usePhotographs(), shots = all.slice(from);
  const box = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const ids = shots.map((s) => s.id).join();
  useEffect(() => {
    if (!box.current || reduced) return;
    const stops = [...box.current.querySelectorAll<HTMLElement>(".jm-window")].map((el) => {
      const side = el.dataset.at === "left" ? 1 : -1;
      const bars = wind(el.querySelector(".jm-mat-bars"), drawn((at) => {
        const off = ease(0.2, 0.42, at), back = ease(0.8, 1, at);
        return { transform: `translate3d(${(side * off * 46).toFixed(2)}%, ${(back * 58 - off * 30).toFixed(2)}%, 0)`, opacity: Math.min(1, 1 - off + back * 0.9) };
      }));
      const stop = going(el, { from: 1, to: 0 }, { lag: 80, draw: (at) => bars.to(at) });
      // Part of it is always uncovered, so a guest who stops anywhere sees a photograph and not a gap.
      const at = el.dataset.at, print = el.querySelector<HTMLElement>(".jm-print"), when = { by: el, from: 0.96, to: 0.56 };
      const shut = at === "right" ? "inset(0 0 0 62%)" : at === "left" ? "inset(0 62% 0 0)" : "inset(34% 14% 0 14%)";
      const ends = [
        print && enter(print, [{ clipPath: shut, transform: "translate3d(0, 36px, 0)" }, { clipPath: "inset(-40px)", transform: "none" }], when),
        print?.firstElementChild && enter(print.firstElementChild as HTMLElement, [{ transform: "scale(1.16)" }, { transform: "none" }], when),
        ...[...el.querySelectorAll<HTMLElement>(".jm-caption > *")].map((e) => enter(e, [{ transform: "translate3d(0, 26px, 0)" }, { transform: "none" }])),
      ];
      return () => { stop(); bars.end(); for (const end of ends) if (end) end(); };
    });
    return () => { for (const stop of stops) stop(); };
  }, [reduced, ids]);

  return (
    <ul ref={box} className="jm-windows">
      {shots.map((shot, i) => {
        const at = place(i, shots.length);
        return (
          <li key={shot.id} className="jm-window" data-at={at}>
            <span aria-hidden className="jm-mat">
              <img src={ART.sunlight} width={700} height={900} alt="" loading="lazy" className="jm-mat-bars" />
            </span>
            <button type="button" onClick={() => enlarge(from + i)} className="jm-open"><Print src={shot.src} alt={shot.alt} /></button>
            {captions[i] && <div className="jm-caption">{captions[i]}</div>}
          </li>
        );
      })}
    </ul>
  );
}
