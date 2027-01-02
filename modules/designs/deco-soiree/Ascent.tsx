"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { drawn, ease, going, mix, part, wind } from "./film";
import { ART } from "./palette";
import { spare } from "./quality";

/**
 * Heights in metres, from the 3D ballroom these pictures were made in (README, "The ballroom"). Looking up, the camera
 * starts 2.9 m over the floor; looking down, it ends at 10.35 m. A flat layer `d` away from it looks `d / (d - gone)`
 * times as large after it has come `gone` nearer, so every ring passes at its own true moment.
 */
const RINGS = [4.25, 4.85, 5.4], CEILING = 7.6, RISE = 4.55;
const CROWN = 2.95, FLOOR = 10.35, BELOW = 2.45;

/** Moments of the whole scene (0–1): the balcony, looking up, through the opening, the floor from above, the date. */
const TILT = [0.1, 0.3] as const, UP = [0.25, 0.58] as const, TURN = [0.52, 0.6] as const, OVER = [0.53, 0.84] as const, DANCE = [0.56, 0.86] as const, DATE = [0.8, 0.89] as const;

/** The dance's sheet of poses: each foot stays where it was set down, so the sheet itself never moves over the floor. */
const COLS = 6, ROWS = 6, POSES = COLS * ROWS;
const pose = (i: number): Keyframe => ({ transform: `translate3d(${(-(i % COLS) * 100) / COLS}%, ${(-Math.floor(i / COLS) * 100) / ROWS}%, 0)`, easing: "step-end", offset: i / POSES });
const POSED: Keyframe[] = [...Array.from({ length: POSES }, (_, i) => pose(i)), { ...pose(POSES - 1), offset: 1 }];

/** The other couples: where they turn (metres from the floor's middle), which picture, how far round they go and how they drift. */
const COUPLES = [
  { x: 1.15, y: -5.15, art: 0, from: 40, to: 250, dx: 0.5, dy: -0.35 },
  { x: -1.55, y: 5.05, art: 1, from: 190, to: -40, dx: -0.4, dy: 0.5 },
  { x: 3.35, y: -0.5, art: 2, from: 10, to: 190, dx: 0.35, dy: 1 },
  { x: -3.4, y: 0.7, art: 0, from: 300, to: 110, dx: -0.3, dy: -1.1 },
  { x: -2.5, y: -6.5, art: 2, from: 90, to: 260, dx: -0.5, dy: -0.4 },
] as const;

/** How much larger a layer looks, drawn finely enough that it never jumps. */
const nearer = (d: number, gone: number, turn = 0) => drawn((t) => ({ transform: `scale(${(d / Math.max(0.42, d - gone * t)).toFixed(4)}) rotate(${(turn * t).toFixed(2)}deg)` }), 60);
const further = (d: number, below: number, turn = 0) => drawn((t) => ({ transform: `scale(${(d / (d - below * (1 - t))).toFixed(4)}) rotate(${(turn * (1 - t)).toFixed(2)}deg)` }), 60);

/**
 * "Through the Chandelier". From the balcony the guest looks over the rail at the couples; the view lifts to the
 * crystal chandelier, goes up through its open middle, one ring after another, and turns to look down: the whole
 * ballroom from overhead. There the two dancers turn together, open out to one hand and part along the brass
 * inlays, and the date is free between them. The guest's own scrolling is the camera, both ways; a stop is a still.
 * Every layer is a flat picture moved by its true distance (see the heights above), never a film.
 *
 * With less motion it is one settled picture: the ballroom from above, with the date. `children`: what stands in the
 * middle of the floor. It repeats the date panel below, so it is hidden from screen readers.
 */
export function Ascent({ children }: { children: ReactNode }) {
  const box = useRef<HTMLElement>(null), reduced = useReducedMotion(), opened = useContext(DoorsOpenContext);
  const isOpen = useRef(opened), nudge = useRef<() => void>(undefined);
  useEffect(() => { isOpen.current = opened; nudge.current?.(); }, [opened]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const one = (name: string) => el.querySelector(`[data-layer="${name}"]`), all = (name: string) => [...el.querySelectorAll(`[data-layer="${name}"]`)];
    let gone = false, timer = 0;
    /** Fetches the pictures once, a view after the other; each shows itself when it is ready. */
    const load = async () => {
      for (const view of reduced ? ["down"] : ["balcony", "up", "down"]) {
        if (gone) return;
        await Promise.allSettled([...el.querySelectorAll<HTMLImageElement>(`[data-view="${view}"] img`)].map((img) => { if (!img.getAttribute("src")) img.src = img.dataset.src!; return img.decode().then(() => { if (!gone) img.toggleAttribute("data-on", true); }); }));
      }
    };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); void load(); } }, { rootMargin: "60% 0px" });
    near.observe(el);
    nudge.current = () => { if (isOpen.current && !spare()) timer ||= window.setTimeout(load, document.querySelector(".ds-gate") ? 3200 : 500); };
    nudge.current();
    const end = () => { gone = true; near.disconnect(); window.clearTimeout(timer); nudge.current = undefined; };
    if (reduced) return end;

    const show = (from: number): Keyframe[] => [{ opacity: from, visibility: "visible" }, { opacity: 1 - from, visibility: from ? "hidden" : "visible" }];
    const hidden: Keyframe[] = [{ opacity: 0, visibility: "hidden" }, { opacity: 0.02, visibility: "visible", offset: 0.02 }, { opacity: 1, visibility: "visible" }];
    const films = {
      balcony: wind(el.querySelector('[data-view="balcony"]'), show(1)),
      hall: wind(one("hall"), drawn((t) => ({ transform: `translate3d(0, ${(ease(0.25, 1, t) * 7.3).toFixed(2)}%, 0) scale(${mix(1, 1.42, t).toFixed(4)})` }), 40)),
      lamp: wind(one("lamp"), drawn((t) => ({ transform: `translate3d(0, ${(ease(0.25, 1, t) * 7.3).toFixed(2)}%, 0) scale(${mix(1, 2.1, ease(0, 1, t)).toFixed(4)})` }), 40)),
      rail: wind(one("rail"), [{ transform: "none", visibility: "visible" }, { transform: "translate3d(0, 62%, 0) scale(1.7)", visibility: "visible", offset: 0.99 }, { transform: "translate3d(0, 62%, 0) scale(1.7)", visibility: "hidden" }]),
      up: wind(el.querySelector('[data-view="up"]'), hidden),
      ceiling: wind(one("ceiling"), nearer(CEILING, RISE, 22)),
      down: wind(el.querySelector('[data-view="down"]'), hidden),
      room: wind(one("room"), further(FLOOR, BELOW, -26)),
      crown: wind(one("crown"), further(CROWN, BELOW, -26)),
      dance: wind(one("dance"), POSED),
      date: wind(one("date"), [{ opacity: 0, transform: "scale(0.94)" }, { opacity: 1, transform: "none" }]),
      gleam: wind(one("gleam"), [{ opacity: 0 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }]),
      glow: wind(one("glow"), [{ opacity: 0 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }]),
    };
    // A ring that is nearly at the eye is out of focus and gone, like anything held before a lens.
    const rings = all("ring").map((ring, i) => { const d = RINGS[i]; return wind(ring, drawn((t) => { const left = d - RISE * t; return { transform: `scale(${(d / Math.max(0.42, left)).toFixed(4)}) rotate(${(22 * t).toFixed(2)}deg)`, opacity: part(0.45, 0.95, left), visibility: left > 0.45 ? "visible" : "hidden" }; }, 80)); });
    const couples = all("couple").map((c, i) => { const q = COUPLES[i]; return wind(c, drawn((t) => ({ transform: `translate3d(${(q.dx * t * 43.5).toFixed(2)}%, ${(q.dy * t * 43.5).toFixed(2)}%, 0) rotate(${mix(q.from, q.to, t).toFixed(1)}deg)` }), 24)); });
    const stop = going(el, { from: 0, to: 1 }, {
      lag: 90,
      draw: (at) => {
        const tilt = part(0, TILT[1] + 0.03, at), rise = part(UP[0], UP[1], at), fall = ease(OVER[0] - 0.05, OVER[1], at), dance = part(DANCE[0], DANCE[1], at);
        films.hall.to(tilt); films.lamp.to(tilt);
        films.rail.to(part(0, 0.17, at));
        films.balcony.to(part(TILT[1], TILT[1] + 0.03, at));
        films.up.to(part(TILT[1] - 0.04, TILT[1], at));
        films.ceiling.to(rise);
        for (const r of rings) r.to(rise);
        films.glow.to(part(TURN[0] - 0.05, TURN[1] + 0.05, at));
        films.down.to(part(TURN[0], TURN[1], at));
        films.room.to(fall); films.crown.to(fall);
        films.dance.to(Math.min(dance, 0.9999));
        for (const c of couples) c.to(part(0.5, 1, at));
        films.gleam.to(part(0.68, 0.94, at));
        films.date.to(ease(DATE[0], DATE[1], at));
      },
    });
    return () => { end(); stop(); for (const f of [...Object.values(films), ...rings, ...couples]) f.end(); };
  }, [reduced]);

  return (
    <section ref={box} aria-hidden className="ds-ascent" data-film={reduced ? undefined : ""}>
      <div className="ds-sky">
        <div data-view="balcony" className="ds-set">
          <img data-layer="hall" data-src={ART.hall} alt="" />
          <img data-layer="lamp" data-src={ART.lamp} alt="" />
          <img data-layer="rail" data-src={ART.rail} alt="" />
        </div>
        <div data-view="up" className="ds-set">
          <img data-layer="ceiling" data-src={ART.ceiling} alt="" />
          {/* The lowest ring is the nearest to the guest. */}
          {[0, 1, 2].map((i) => <img key={i} data-layer="ring" data-src={ART.rings[i]} alt="" style={{ zIndex: 3 - i }} />)}
        </div>
        <div data-view="down" className="ds-set">
          <div data-layer="room">
            <img data-src={ART.floor} alt="" className="ds-floor" />
            <span data-layer="gleam" />
            {COUPLES.map((c, i) => <span key={i} data-layer="couple" data-couple={i}><img data-src={ART.pairs[c.art]} alt="" /></span>)}
            <span className="ds-dance"><img data-layer="dance" data-src={ART.dance} alt="" /></span>
          </div>
          <img data-layer="crown" data-src={ART.crown} alt="" />
        </div>
        <span data-layer="glow" />
        <div data-layer="date" className="ds-floor-date">{children}</div>
      </div>
    </section>
  );
}
