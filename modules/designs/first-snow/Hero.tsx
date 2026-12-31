"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { ART, frostStill } from "./palette";
import { Photo, usePhotographs } from "./Photographs";
import { spend } from "./trip";

/**
 * "The Cabin Window": the couple in one broad pane, with the forest in the narrower ones beside it and
 * a red amaryllis on the sill. As the guest scrolls the camera steps up to the window and its sill
 * passes under the letter. Back at the top after a whole trip (./trip.ts), a bead of meltwater runs
 * down the edge of the glass.
 */
export function Hero({ photo, alt, long, curtain, children }: { photo?: string; long?: boolean; alt: string; curtain: ReactNode; children: ReactNode }) {
  const reel = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    const find = (name: string) => scene.querySelector(name);
    const near = wind(find(".fs-window-move"), [{ transform: "none" }, { transform: "translateY(-3%) scale(1.13)" }]);
    const far = wind(find(".fs-window-land"), [{ transform: "scale(1.06)" }, { transform: "scale(1.16)" }]);
    const flower = wind(find(".fs-hero-flower"), [{ transform: "none" }, { transform: "translate(3%, -4%) scale(1.12)" }]);
    const words = wind(find(".fs-hero-words"), [{ transform: "none" }, { transform: "translateY(-14%)" }]);
    let pass: Animation | undefined, long = 1;
    const stop = going(whole, { from: 0, to: 1 }, {
      lag: 60,
      measure: () => { long = whole.offsetHeight; },
      draw: (at, goal) => {
        const q = ease(0, 1, at);
        near.to(q); far.to(at); flower.to(q); words.to(q);
        if (goal * long > 24 || !spend(whole)) return;
        pass = find(".fs-bead")?.animate([{ transform: "translateY(0)", opacity: 0 }, { opacity: 1, offset: 0.14 }, { opacity: 1, offset: 0.86 }, { transform: "translateY(var(--fs-run))", opacity: 0 }], { duration: 650, easing: "cubic-bezier(0.5, 0, 0.8, 0.7)" });
      },
    });
    return () => { stop(); near.end(); far.end(); flower.end(); words.end(); pass?.cancel(); };
  }, [reduced]);
  return (
    <header ref={reel} className="fs-hero" data-long={long || undefined} data-film={reduced ? undefined : ""}>
      <div ref={stage} className="fs-hero-stage">
        <div className="fs-window-move">
          <div className="fs-window">
            <picture className="fs-land fs-window-land"><source media="(min-width: 760px)" srcSet={ART.day.wide} /><img src={ART.day.tall} alt="" /></picture>
            <span aria-hidden className="fs-rime" style={{ backgroundImage: `url(${frostStill("d")})` }} />
            <div className="fs-pane-main">
              {photo
                ? <button type="button" onClick={() => enlarge(0)} className="fs-fill"><Photo src={photo} alt={alt} eager className="fs-cover-photo" /></button>
                : <div className="fs-fill fs-curtain">{curtain}</div>}
              <span aria-hidden className="fs-rime" data-rim="" style={{ backgroundImage: `url(${frostStill("c")})` }} />
              <span aria-hidden className="fs-bead" />
            </div>
            <span aria-hidden className="fs-mullion" /><span aria-hidden className="fs-mullion" data-right="" />
            <span aria-hidden className="fs-casing" />
          </div>
          <img src={ART.amaryllis} width={760} height={1076} alt="" className="fs-hero-flower" />
          <span aria-hidden className="fs-sill" />
        </div>
        <div className="fs-hero-words">{children}</div>
      </div>
    </header>
  );
}
