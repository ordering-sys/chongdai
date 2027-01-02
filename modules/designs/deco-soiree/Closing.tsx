"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, part, wind } from "./film";
import { ART } from "./palette";
import { spare } from "./quality";
import { whileSeen } from "./quiet";
import { arm } from "./trip";

/** Where each firework opens (shares of the sky), how large it gets and its turn in the round (s). */
const SPARKS = [{ x: 27, y: 15, s: 1, d: 0 }, { x: 72, y: 11, s: 1.25, d: 2.1 }, { x: 51, y: 25, s: 0.8, d: 3.9 }, { x: 84, y: 29, s: 0.7, d: 5.2 }] as const;

/**
 * The roof over the ballroom: its two doors slide open on the real city at night, two distant searchlights move with
 * the scroll, and small golden fireworks open far away. On the parapet a card with the host's thanks lies under a
 * brass arm; the arm lifts, the card comes forward, a calla lies behind it. Scrolling up puts everything back.
 * Arriving also arms the small greeting at the top (./trip.ts).
 */
export function Closing({ long, end, children }: { long?: boolean; end: ReactNode; children: ReactNode }) {
  const box = useRef<HTMLElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const one = (q: string) => el.querySelector(q);
    const films = {
      left: wind(one('.ds-roof-leaf[data-side="left"]'), [{ transform: "none" }, { transform: "translate3d(-101%, 0, 0)" }]),
      right: wind(one('.ds-roof-leaf[data-side="right"]'), [{ transform: "none" }, { transform: "translate3d(101%, 0, 0)" }]),
      city: wind(one(".ds-city"), [{ transform: "scale(1.14)" }, { transform: "none" }]),
      beamA: wind(one('.ds-beam[data-beam="a"]'), [{ transform: "rotate(-30deg)" }, { transform: "rotate(9deg)" }]),
      beamB: wind(one('.ds-beam[data-beam="b"]'), [{ transform: "rotate(28deg)" }, { transform: "rotate(-15deg)" }]),
      arm: wind(one(".ds-arm"), [{ transform: "none" }, { transform: "rotate(-13deg)" }]),
      card: wind(one(".ds-card"), [{ transform: "translate3d(0, -12px, 0) scale(0.975)" }, { transform: "none" }]),
      gleam: wind(one(".ds-card-gleam"), [{ transform: "translate3d(-110%, 0, 0)" }, { transform: "translate3d(110%, 0, 0)" }]),
      last: wind(one(".ds-end"), [{ opacity: 0, visibility: "hidden" }, { opacity: 1, visibility: "visible" }]),
    };
    const stop = going(el, { from: 0.7, to: 1 }, {
      lag: 110,
      draw: (at) => {
        const open = ease(0.1, 0.5, at);
        films.left.to(open); films.right.to(open); films.city.to(part(0.1, 1, at));
        films.beamA.to(part(0.25, 1, at)); films.beamB.to(part(0.25, 1, at));
        films.arm.to(ease(0.5, 0.68, at)); films.card.to(ease(0.64, 0.84, at)); films.gleam.to(part(0.8, 1, at));
        films.last.to(ease(0.76, 0.92, at));
        el.toggleAttribute("data-open", open > 0.5);
        if (at > 0.95) arm(el);
      },
    });
    const quiet = spare() ? undefined : whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
    return () => { stop(); quiet?.(); for (const f of Object.values(films)) f.end(); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="ds-closing" className="ds-closing" data-long={long || undefined} data-film={reduced ? undefined : ""}>
      <div className="ds-roof">
        <span aria-hidden className="ds-night">
          <img src={ART.city} alt="" loading="lazy" className="ds-city" />
          <i className="ds-beam" data-beam="a" /><i className="ds-beam" data-beam="b" />
          {SPARKS.map((s) => <i key={s.d} className="ds-spark" style={{ "--x": `${s.x}%`, "--y": `${s.y}%`, "--s": s.s, "--d": `${s.d}s` } as CSSProperties} />)}
        </span>
        <span aria-hidden className="ds-roof-leaf" data-side="left" /><span aria-hidden className="ds-roof-leaf" data-side="right" />
        <div className="ds-parapet">
          <img src={ART.callaLying} alt="" aria-hidden loading="lazy" className="ds-lying" />
          <div className="ds-hold">
            <div className="ds-card"><div className="ds-card-stock"><span aria-hidden className="ds-card-gleam" /><div className="ds-closing-words">{children}</div></div></div>
            <img src={ART.arm} alt="" aria-hidden loading="lazy" className="ds-arm" />
          </div>
          <img src={ART.ledge} alt="" aria-hidden loading="lazy" className="ds-ledge" />
          <div className="ds-end">{end}</div>
        </div>
      </div>
    </section>
  );
}
