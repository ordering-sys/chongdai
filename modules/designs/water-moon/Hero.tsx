"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { SKIP_OPENING_EVENT } from "@/modules/guest/lib/skip-opening";
import { going, wind } from "./film";
import { Flame } from "./Flame";
import { ART } from "./palette";
import { Photo, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { River } from "./River";
import { spend } from "./trip";

/** The fish's frame sheet: how many frames, across and down, the time of one (ms), and when it swims after the tap. */
const FISH = { frames: 30, across: 6, down: 5, ms: 74, after: 2250 };

/**
 * "The Floating Leaf Lantern": the couple's oval portrait before a fan of folded banana leaves, afloat in
 * the moon's path. This very scene lies behind the doors: while they are closed the lantern waits far
 * downstream, and as they open it drifts up to its place, so there is no cut between the opening and the
 * page. As the guest scrolls the camera comes nearer, and goes back the same way. Back at the top after a
 * whole trip (./trip.ts) one silver ripple spreads round the lantern.
 */
export function Hero({ photo, alt, long, initials, plate, children }: { photo?: string; alt: string; long?: boolean; initials: string; plate: ReactNode; children: ReactNode }) {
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
    if (reduced || !document.querySelector(".wm-gate")) { const id = requestAnimationFrame(settle); return () => cancelAnimationFrame(id); }
    const id = window.setTimeout(settle, 4600);
    window.addEventListener(SKIP_OPENING_EVENT, settle);
    return () => { window.clearTimeout(id); window.removeEventListener(SKIP_OPENING_EVENT, settle); };
  }, [phase, reduced]);

  // One fish turns under the light while the lantern arrives. It always swims forwards, once, and is gone into deeper water.
  useEffect(() => {
    const fish = stage.current?.querySelector(".wm-fish > i");
    if (phase !== "arrive" || reduced || !fish) return;
    const at = (i: number) => `${((i % FISH.across) / (FISH.across - 1)) * 100}% ${(Math.floor(i / FISH.across) / (FISH.down - 1)) * 100}%`;
    const time = { duration: FISH.frames * FISH.ms, delay: FISH.after, fill: "both" as const };
    const swim = fish.animate([...Array.from({ length: FISH.frames }, (_, i) => ({ backgroundPosition: at(i), offset: i / FISH.frames, easing: "steps(1, end)" })), { backgroundPosition: at(FISH.frames - 1), offset: 1 }], time);
    const depth = fish.animate([{ opacity: 0 }, { opacity: 0.85, offset: 0.22 }, { opacity: 0.85, offset: 0.7 }, { opacity: 0 }], time);
    return () => { swim.cancel(); depth.cancel(); };
  }, [phase, reduced]);

  useEffect(() => {
    const scene = stage.current;
    if (!scene) return;
    return whileSeen(scene, (seen) => scene.toggleAttribute("data-live", seen));
  }, []);

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    const find = (name: string) => scene.querySelector(name);
    const far = wind(find(".wm-cam"), [{ transform: "none" }, { transform: "scale(1.16)" }]);
    const near = wind(find(".wm-float-move"), [{ transform: "none" }, { transform: "scale(1.5)" }]);
    const words = wind(find(".wm-hero-words"), [{ transform: "none", opacity: 1 }, { transform: "translateY(26%)", opacity: 1, offset: 0.5 }, { transform: "translateY(52%)", opacity: 0 }]);
    let height = 1, ring: Animation | undefined;
    const stop = going(whole, { from: 0, to: 1 }, {
      lag: 60,
      measure: () => { height = whole.offsetHeight; },
      draw: (at, goal) => {
        far.to(at); near.to(at); words.to(at);
        if (goal * height <= 24 && spend(whole)) {
          ring = find(".wm-ring")?.animate([{ opacity: 0, transform: "scale(0.5)" }, { opacity: 0.95, offset: 0.2 }, { opacity: 0, transform: "scale(1.5)" }], { duration: 800, easing: "cubic-bezier(0.2, 0.6, 0.4, 1)" });
        }
      },
    });
    return () => { stop(); ring?.cancel(); for (const w of [far, near, words]) w.end(); };
  }, [reduced]);

  return (
    <header ref={reel} className="wm-hero" data-long={long || undefined} data-film={reduced ? undefined : ""} data-phase={phase}>
      <div ref={stage} className="wm-hero-stage">
        <div className="wm-cam"><River scene="river" eager /></div>
        <span aria-hidden className="wm-fish"><i /><b /></span>
        <div className="wm-float-move">
          <div className="wm-float">
            <div className="wm-bob">
              <i aria-hidden className="wm-glint" />
              <i aria-hidden className="wm-contact" />
              <i aria-hidden className="wm-ring" />
              <div className="wm-portrait">
                {photo
                  ? <button type="button" onClick={() => enlarge(0)} className="wm-fill"><Photo src={photo} alt={alt} eager className="wm-cover-photo" /></button>
                  : <div className="wm-fill wm-plate">{plate}</div>}
              </div>
              <img src={ART.crown} width={900} height={938} alt="" className="wm-crown" />
              <span aria-hidden className="wm-candle"><img src={ART.candle} width={200} height={272} alt="" /><Flame beat={0.4} /></span>
              <img src={ART.florets} width={480} height={321} alt="" className="wm-tucked" />
              <img src={ART.rim} width={1000} height={300} alt="" className="wm-rim" />
              {initials && <span aria-hidden className="wm-mono font-serif">{initials}</span>}
            </div>
          </div>
        </div>
        <span aria-hidden className="wm-shade" />
        <div className="wm-hero-words">{children}</div>
      </div>
    </header>
  );
}
