"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { drawn, ease, going, mix, roomFor, sized, wind } from "./film";
import { Flight } from "./Flier";
import { ART } from "./palette";
import { Photo, usePhotographs } from "./Photographs";
import { spend } from "./trip";

const LANDED: [number, number][] = [[57, -7], [66, -24], [88, -42], [70, -74], [26, -84], [-14, -110]];

/**
 * Chapter 01. The couple seen through an oval in a trellis. The scene is held for less than half a
 * screen while the guest walks through: the trellis grows past the edges and the photograph settles
 * into its whole width. Scrolling up brings the oval back round them. Without a photograph the
 * oval opens on painted boards and one hellebore. Back at the top after a whole trip (./trip.ts)
 * a light goes once round the oval.
 */
export function Hero({ photo, alt, children }: { photo?: string; alt: string; children: ReactNode }) {
  const reel = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    const find = (name: string) => scene.querySelector<HTMLElement>(name);
    const frame = wind(find(".jg-frame-move"), drawn((q) => ({ transform: `scale(${mix(1, 1.95, ease(0, 1, q))})` })));
    const picture = wind(find(".jg-photo-move"), [{ transform: "scale(1.1)" }, { transform: "none" }]);
    const light = find(".jg-round");
    let pass: Animation | undefined;
    // A scene taller than the screen is held by its lower edge, so all its words are seen.
    const unsize = sized([whole, scene], () => {
      const top = `${Math.min(0, Math.round(roomFor(whole) - scene.offsetHeight))}px`;
      if (whole.style.getPropertyValue("--hold") !== top) whole.style.setProperty("--hold", top);
    });
    let far = 1;
    const stop = going(whole, { from: 0, to: 1 }, {
      lag: 60,
      measure: () => { far = whole.offsetHeight; },
      draw: (at, goal) => {
        frame.to(at);
        picture.to(ease(0, 0.8, at));
        if (goal * far > 24 || !light || !spend(whole)) return;
        pass = light.animate([{ opacity: 0, strokeDashoffset: "0.15" }, { opacity: 1, offset: 0.4 }, { opacity: 0, strokeDashoffset: "-0.85" }], { duration: 620, easing: "ease-in-out" });
      },
    });
    return () => { stop(); unsize(); frame.end(); picture.end(); pass?.cancel(); whole.style.removeProperty("--hold"); };
  }, [reduced]);
  return (
    <header ref={reel} data-air className="jg-hero" data-film={reduced ? undefined : ""}>
      <div ref={stage} className="jg-hero-stage">
        <div className="jg-view">
          <div className="jg-view-photo">
            {photo
              ? <button type="button" onClick={() => enlarge(0)} className="jg-photo-move jg-fill"><Photo src={photo} alt={alt} eager className="jg-cover-photo" /></button>
              : <div aria-hidden className="jg-photo-move jg-fill jg-boards"><img src={ART.bloom} width={640} height={523} alt="" className="jg-view-bloom" /></div>}
          </div>
          <div aria-hidden className="jg-view-frame"><div className="jg-frame-move">
            <img src={ART.trellis} width={960} height={1120} alt="" fetchPriority="high" />
            <svg viewBox="0 0 200 233.4"><ellipse className="jg-round" cx="100" cy="116.7" rx="86" ry="103" pathLength={1} /></svg>
          </div></div>
        </div>
        <div className="jg-boards jg-hero-words">
          <img src={ART.bloom} width={640} height={523} alt="" className="jg-hero-bloom" />
          {children}
          <Flight kind="lime" path={LANDED} rest="start" size={60} />
        </div>
      </div>
    </header>
  );
}
