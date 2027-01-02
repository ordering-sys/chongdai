"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { SKIP_OPENING_EVENT } from "@/modules/guest/lib/skip-opening";
import { going, wind } from "./film";
import { ART } from "./palette";
import { Photo, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { spend } from "./trip";

/**
 * The first scene, at the window seat: the couple's portrait stands in a brass frame on the sill while the land
 * goes by behind it (Journey.tsx), a sprig of lily of the valley in the wall vase, and the names on an enamel plate
 * let into the panelling. Without a photograph the window is simply clear. As the train sets off only the flower lags
 * behind and settles. Back at the top after a whole trip (./trip.ts) the punched stub slides into its clip once.
 */
export function Hero({ photo, alt, long, stub, heading, children }: { photo?: string; alt: string; long?: boolean; stub: ReactNode; heading: ReactNode; children: ReactNode }) {
  const reel = useRef<HTMLElement>(null);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion(), opened = useContext(DoorsOpenContext);
  /** `wait`: behind closed doors. `arrive`: they are opening. `rest`: in its place. */
  const [phase, setPhase] = useState<"wait" | "arrive" | "rest">(opened ? "rest" : "wait");
  if (opened && phase === "wait") setPhase("arrive");

  useEffect(() => {
    if (phase !== "arrive") return;
    const settle = () => setPhase("rest");
    // Only behind this design's own doors: the plain cover is gone at once. A skipped opening shows the finished scene.
    if (reduced || !document.querySelector(".lx-gate")) { const id = requestAnimationFrame(settle); return () => cancelAnimationFrame(id); }
    const id = window.setTimeout(settle, 4700);
    window.addEventListener(SKIP_OPENING_EVENT, settle);
    return () => { window.clearTimeout(id); window.removeEventListener(SKIP_OPENING_EVENT, settle); };
  }, [phase, reduced]);

  useEffect(() => {
    const el = reel.current;
    if (!el) return;
    return whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
  }, []);

  useEffect(() => {
    const el = reel.current;
    if (!el || reduced) return;
    // The portrait sits a little nearer than the glass: it goes up faster than the sill.
    const print = wind(el.querySelector(".lx-portrait"), [{ transform: "none" }, { transform: "translate3d(0, -9%, 0) scale(1.05)" }]);
    const lily = wind(el.querySelector(".lx-lily-sway"), [{ transform: "none" }, { transform: "rotate(5deg)", offset: 0.3 }, { transform: "rotate(-2deg)", offset: 0.6 }, { transform: "none" }]);
    let height = 1, greet: Animation | undefined;
    const stop = going(el, { from: 0, to: 0.3 }, {
      lag: 90,
      measure: () => { height = el.offsetHeight; },
      draw: (at, goal) => {
        print.to(at); lily.to(at);
        if (goal * height <= 24 && spend(el)) greet = el.querySelector(".lx-stub-slip")?.animate([{ transform: "translateY(6px)" }, { transform: "none" }], { duration: 350, easing: "cubic-bezier(0.3, 0, 0.2, 1.3)" });
      },
    });
    return () => { stop(); greet?.cancel(); print.end(); lily.end(); };
  }, [reduced]);

  return (
    <header ref={reel} data-ride="morning" className="lx-hero" data-long={long || undefined} data-phase={phase} data-plain={!photo || undefined}>
      <div className="lx-hero-view">
        {heading}
        {photo && <div className="lx-portrait"><button type="button" onClick={() => enlarge(0)} className="lx-fill"><Photo src={photo} alt={alt} eager className="lx-cover-photo" /></button><span aria-hidden className="lx-glint" /></div>}
      </div>
      <div className="lx-dado">
        <span aria-hidden className="lx-vase"><span className="lx-lily-sway"><img src={ART.lily} width={300} height={560} alt="" /></span><img src={ART.vase} width={140} height={294} alt="" /></span>
        <div className="lx-plate">{children}</div>
        {stub}
      </div>
    </header>
  );
}
