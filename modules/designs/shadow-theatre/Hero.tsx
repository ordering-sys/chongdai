"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { SKIP_OPENING_EVENT } from "@/modules/guest/lib/skip-opening";
import { Pair } from "./Bird";
import { ease, going, wind } from "./film";
import { ART, BIRD, CLOTH } from "./palette";
import { Petals } from "./Petals";
import { Photo, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { spend } from "./trip";

/**
 * "The Carved Screen": the couple's portrait in a pierced arch before the lit cloth, two birds beak to beak
 * under it and a raised wing at each side. This very scene lies behind the doors: while they are closed the
 * screen is dark and the birds are out of sight; then they come in, touch once and raise their wings
 * (motion.css), so there is no cut between the opening and the page. As the guest scrolls the camera comes
 * nearer and the lamp throws the shadows larger, and it all goes back the same way. Back at the top after a
 * whole trip (./trip.ts) a line of amber runs along both wings to the middle.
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
    if (reduced || !document.querySelector(".st-gate")) { const id = requestAnimationFrame(settle); return () => cancelAnimationFrame(id); }
    const id = window.setTimeout(settle, 4500);
    window.addEventListener(SKIP_OPENING_EVENT, settle);
    return () => { window.clearTimeout(id); window.removeEventListener(SKIP_OPENING_EVENT, settle); };
  }, [phase, reduced]);

  useEffect(() => {
    const scene = stage.current;
    if (!scene) return;
    return whileSeen(scene, (seen) => scene.toggleAttribute("data-live", seen));
  }, []);

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    const all = (name: string) => [...scene.querySelectorAll(name)], find = (name: string) => scene.querySelector(name);
    const cloth = wind(find(".st-cloth"), [{ transform: "none" }, { transform: "scale(1.14)" }]);
    const set = wind(find(".st-set-move"), [{ transform: "none" }, { transform: "scale(1.42)" }]);
    const words = wind(find(".st-hero-words"), [{ transform: "none", opacity: 1 }, { transform: "translateY(22%)", opacity: 1, offset: 0.5 }, { transform: "translateY(46%)", opacity: 0 }]);
    // Held nearer to the lamp, a puppet throws a larger shadow.
    const shades = all(".st-throw > i").map((el) => wind(el, [{ transform: "none" }, { transform: "translate3d(-9%, -3%, 0) scale(1.3)" }]));
    const flower = wind(find(".st-hero-spray"), [{ transform: "none" }, { transform: "translate3d(-16%, 20%, 0) scale(1.5)" }]);
    let height = 1, lines: Animation[] = [];
    const stop = going(whole, { from: 0, to: 1 }, {
      lag: 60,
      measure: () => { height = whole.offsetHeight; },
      draw: (at, goal) => {
        const q = ease(0, 1, at) * 0.5 + at * 0.5;
        for (const w of [cloth, set, words, flower, ...shades]) w.to(q);
        if (goal * height <= 24 && spend(whole)) lines = all(".st-line").map((el) => el.animate([{ backgroundPosition: "-70% 0", opacity: 1 }, { backgroundPosition: "170% 0", opacity: 1 }], { duration: 650, easing: "cubic-bezier(0.4, 0, 0.5, 1)" }));
      },
    });
    return () => { stop(); lines.forEach((l) => l.cancel()); for (const w of [cloth, set, words, flower, ...shades]) w.end(); };
  }, [reduced]);

  return (
    <header ref={reel} className="st-hero" data-long={long || undefined} data-film={reduced ? undefined : ""} data-phase={phase}>
      <div ref={stage} className="st-hero-stage">
        <picture className="st-cloth"><source media="(min-width: 760px) and (max-height: 480px)" srcSet={CLOTH.wide} /><img src={CLOTH.tall} alt="" fetchPriority="high" /></picture>
        <span aria-hidden className="st-night" />
        <span aria-hidden className="st-wick" />
        <div className="st-set-move">
          <div className="st-set">
            <span aria-hidden className="st-throw" data-side="left"><i><img src={BIRD.shade} width={444} height={276} alt="" /></i></span>
            <span aria-hidden className="st-throw" data-side="right"><i><img src={BIRD.shade} width={444} height={276} alt="" /></i></span>
            <i aria-hidden className="st-arch-light" />
            <div className="st-portrait">
              {photo
                ? <button type="button" onClick={() => enlarge(0)} className="st-fill"><Photo src={photo} alt={alt} eager className="st-cover-photo" /></button>
                : <div className="st-fill st-plate">{plate}</div>}
            </div>
            <img src={ART.arch} width={860} height={889} alt="" className="st-arch" />
            <span aria-hidden className="st-meet"><Pair eager /><i className="st-line" data-side="left" /><i className="st-line" data-side="right" /></span>
            {initials && <span aria-hidden className="st-mono font-serif">{initials}</span>}
          </div>
        </div>
        <span aria-hidden className="st-shade" />
        <span aria-hidden className="st-lintel" />
        <Petals />
        <img src={ART.spray} width={620} height={562} alt="" className="st-hero-spray" />
        <div className="st-hero-words">{children}</div>
      </div>
    </header>
  );
}
