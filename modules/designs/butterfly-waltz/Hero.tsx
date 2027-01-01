"use client";

import { useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { SKIP_OPENING_EVENT } from "@/modules/guest/lib/skip-opening";
import { clamp, ease, going, wind } from "./film";
import { Photo, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { Ring } from "./Ring";
import { spend } from "./trip";
import { facing, perch } from "./flight";

/** What Ring.tsx wrote on a butterfly's place. `nose`: one step the way its head points. */
function placeOf(spot: HTMLElement) {
  const s = getComputedStyle(spot), v = (name: string) => Number(s.getPropertyValue(name)), head = v("--head"), r = (head * Math.PI) / 180;
  return { x: v("--x"), y: v("--y"), from: [v("--fx"), v("--fy")], wait: v("--w"), head, nose: [Math.sin(r), -Math.cos(r)] };
}

/**
 * The first scene, in the morning meadow: the couple's portrait, and their names on a sheet of paper in front of
 * it. It lies behind the doors: while they are closed the air is empty, then the butterflies come in one by one and the
 * wreath closes round the portrait (motion.css). As the guest scrolls they leave it again in turn, and come
 * back the same way. Back at the top after a whole trip (./trip.ts) the cream one opens and closes its wings once.
 */
export function Hero({ photo, alt, long, plate, children }: { photo?: string; alt: string; long?: boolean; plate: ReactNode; children: ReactNode }) {
  const reel = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion(), opened = useContext(DoorsOpenContext);
  /** `wait`: behind closed doors. `arrive`: they are opening. `rest`: in its place. */
  const [phase, setPhase] = useState<"wait" | "arrive" | "rest">(opened ? "rest" : "wait");
  if (opened && phase === "wait") setPhase("arrive");

  useEffect(() => {
    if (phase !== "arrive") return;
    const settle = () => setPhase("rest");
    // Only behind this design's own doors: the plain cover is gone at once. A skipped opening shows the finished scene.
    if (reduced || !document.querySelector(".bw-gate")) { const id = requestAnimationFrame(settle); return () => cancelAnimationFrame(id); }
    const id = window.setTimeout(settle, 5400);
    window.addEventListener(SKIP_OPENING_EVENT, settle);
    return () => { window.clearTimeout(id); window.removeEventListener(SKIP_OPENING_EVENT, settle); };
  }, [phase, reduced]);

  // In from outside and round behind its flower, so that it comes down the way its head points at rest.
  useLayoutEffect(() => {
    const scene = stage.current;
    if (phase !== "arrive" || reduced || !scene || !document.querySelector(".bw-gate")) return;
    const films = [...scene.querySelectorAll<HTMLElement>('.bw-spot:not([data-kind="folded"])')].map((spot) => {
      const { from, head, nose, wait } = placeOf(spot), last = [0, 0];
      const frames = perch([from, [from[0] * 0.45, from[1] * 0.45 - 0.3], [nose[0] * -1.05, nose[1] * -1.05], last], head, { unit: "var(--u)", size: (t) => 1 + 0.5 * (1 - t), ease: (t) => 1 - (1 - t) ** 1.7 });
      const film = spot.querySelector(".bw-come")!.animate(frames.map((f, i) => ({ ...f, opacity: Math.min(1, i / 3) })), { duration: 1500, delay: 2150 + wait * 1000, fill: "both" });
      return film;
    });
    return () => films.forEach((f) => f.cancel());
  }, [phase, reduced]);

  useEffect(() => {
    const scene = stage.current;
    if (!scene) return;
    return whileSeen(scene, (seen) => scene.toggleAttribute("data-live", seen));
  }, []);

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    // Each leaves on its own curve, off the way its head points and then up; the first to go are the last that came.
    const lifts = [...scene.querySelectorAll<HTMLElement>('.bw-spot:not([data-kind="folded"])')].map((spot, i, all) => {
      const { x, y, head, nose } = placeOf(spot), side = x < 0 ? -1 : 1, end = [x * 1.5 + side * 0.9, y * 0.8 - 2.4];
      return { face: facing([spot]), start: 0.1 + 0.42 * ((all.length - 1 - i) / all.length), film: wind(spot.querySelector(".bw-lift"), perch([[0, 0], [nose[0] * 0.8, nose[1] * 0.8], [end[0] - side * 0.4, end[1] + 1.2], end], head, { unit: "var(--u)", size: (t) => 1 + 0.3 * t })) };
    });
    const set = wind(scene.querySelector(".bw-set"), [{ transform: "none" }, { transform: "translate3d(0, -7%, 0) scale(0.94)" }]);
    const words = wind(scene.querySelector(".bw-hero-words"), [{ transform: "none" }, { transform: "translate3d(0, -14%, 0)" }]);
    let height = 1, greet: Animation[] = [];
    const stop = going(whole, { from: 0, to: 0.5 }, {
      lag: 70,
      measure: () => { height = whole.offsetHeight; },
      draw: (at, goal) => {
        set.to(at); words.to(at);
        for (const l of lifts) { const t = clamp((at - l.start) / 0.42); l.face.look(at, t > 0.02); l.film.to(ease(0, 1, t)); }
        if (goal * height <= 24 && spend(whole)) greet = [...scene.querySelectorAll<HTMLElement>("[data-first] .bw-wing")].map((w) => { const d = w.dataset.side ? -1 : 1; return w.animate([{ transform: `rotateY(${d * 18}deg)` }, { transform: `rotateY(${d * 76}deg)`, offset: 0.42 }, { transform: `rotateY(${d * 18}deg)` }], { duration: 700, easing: "ease-in-out" }); });
      },
    });
    return () => { stop(); greet.forEach((g) => g.cancel()); for (const l of lifts) l.film.end(); set.end(); words.end(); };
  }, [reduced]);

  return (
    <header ref={reel} className="bw-hero" data-long={long || undefined} data-film={reduced ? undefined : ""} data-phase={phase} data-plain={!photo || undefined}>
      <div ref={stage} className="bw-hero-stage">
        <span aria-hidden className="bw-rays" />
        <div className="bw-set">
          <Ring>
            {photo
              ? <button type="button" onClick={() => enlarge(0)} className="bw-fill"><Photo src={photo} alt={alt} eager className="bw-cover-photo" /></button>
              : <div className="bw-fill bw-plate">{plate}</div>}
          </Ring>
        </div>
        <span aria-hidden className="bw-dew"><i /><i /><i /><i /><i /></span>
        <div className="bw-hero-words bw-sheet">{children}</div>
      </div>
    </header>
  );
}
