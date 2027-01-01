"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Breeze } from "./Breeze";
import { fan, type Fan } from "./fan";
import { ease, going, sized, wind } from "./film";
import { ART } from "./palette";
import { Photo, usePhotographs } from "./Photographs";
import { spend } from "./trip";

/**
 * "The Peacock Fan": three rows of feathers open behind the couple's oval portrait, where the real
 * bird's train stood a moment before. As the guest scrolls the camera comes nearer and the fan opens
 * its last few degrees; scrolling back closes them. Back at the top after a whole trip (./trip.ts) a
 * copper light runs over the feathers' eyes, from the outer ones to the middle.
 */
export function Hero({ photo, alt, long, initials, plate, children }: { photo?: string; alt: string; long?: boolean; initials: string; plate: ReactNode; children: ReactNode }) {
  const reel = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), field = useRef<HTMLCanvasElement>(null);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = reel.current, scene = stage.current, canvas = field.current;
    if (!whole || !scene || !canvas) return;
    let feathers: Fan | null = null, open = 0, gone = false, id = 0, shown = -1;
    const paint = (light: number | null = null) => { feathers?.draw(open, light); shown = open; };
    void fan(canvas).then((f) => { if (!f || gone) return; feathers = f; paint(); canvas.dataset.ready = ""; });
    const watch = sized([canvas], () => paint());
    if (reduced) { open = 1; return () => { gone = true; watch(); }; }
    const find = (name: string) => scene.querySelector(name);
    const near = wind(find(".pd-fan-move"), [{ transform: "none" }, { transform: "scale(1.2)" }]);
    const far = wind(find(".pd-haze"), [{ transform: "scale(1.04)" }, { transform: "scale(1.12)" }]);
    const flower = wind(find(".pd-hero-flower"), [{ transform: "none" }, { transform: "translate(-7%, 5%) scale(1.22) rotate(-3deg)" }]);
    const words = wind(find(".pd-hero-words"), [{ transform: "none" }, { transform: "translateY(-16%)" }]);
    let height = 1;
    const ripple = () => {
      let begun = 0;
      const step = (now: number) => {
        begun ||= now;
        const t = (now - begun) / 700;
        paint(t < 1 ? t : null);
        id = t < 1 ? requestAnimationFrame(step) : 0;
      };
      id = requestAnimationFrame(step);
    };
    const stop = going(whole, { from: 0, to: 1 }, {
      lag: 60,
      measure: () => { height = whole.offsetHeight; },
      draw: (at, goal) => {
        const q = ease(0, 1, at);
        near.to(q); far.to(at); flower.to(q); words.to(q);
        open = Math.round(ease(0, 0.75, at) * 80) / 80;
        if (open !== shown && !id) paint();
        if (goal * height <= 24 && spend(whole) && feathers) ripple();
      },
    });
    return () => { gone = true; cancelAnimationFrame(id); watch(); stop(); near.end(); far.end(); flower.end(); words.end(); };
  }, [reduced]);
  return (
    <header ref={reel} className="pd-hero" data-long={long || undefined} data-film={reduced ? undefined : ""}>
      <div ref={stage} className="pd-hero-stage">
        <picture className="pd-haze"><source media="(min-width: 760px)" srcSet={ART.haze.wide} /><img src={ART.haze.tall} alt="" /></picture>
        <span aria-hidden className="pd-mist" />
        <Breeze />
        <div className="pd-fan-move">
          <span aria-hidden className="pd-fan"><img src={ART.fan} width={920} height={920} alt="" /><canvas ref={field} /></span>
          <div className="pd-portrait">
            {photo
              ? <button type="button" onClick={() => enlarge(0)} className="pd-fill"><Photo src={photo} alt={alt} eager className="pd-cover-photo" /></button>
              : <div className="pd-fill pd-plate">{plate}</div>}
          </div>
          <img src={ART.oval} width={900} height={1098} alt="" className="pd-ring" />
          {initials && <span aria-hidden className="pd-mono font-serif">{initials}</span>}
          <img src={ART.spray} width={640} height={968} alt="" className="pd-hero-flower" />
        </div>
        <div className="pd-hero-words">{children}</div>
      </div>
    </header>
  );
}
