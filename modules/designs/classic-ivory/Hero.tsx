"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { going } from "./film";
import { Mount } from "./Mount";
import { usePhotographs } from "./Photographs";
import { Print } from "./Print";
import { scroller } from "./watch";
import { Binding } from "./text";
import { spend } from "./trip";

/**
 * "The First Line": the head of the letter. When the guest taps the cover (never before, however
 * long they wait) the paper clears the roller, the first stitch is drawn, the heading comes down
 * and the portrait's mount settles: 0.95 s, on a page that can already be read and scrolled. Any
 * scrolling ends it at once. Previews have no cover and a guest may ask for less motion: both see
 * the settled page.
 *
 * After a whole trip (./trip.ts) one glint passes between the two holes, in half a second.
 */
export function Hero({ photo, alt, heading, children }: { photo?: string; alt: string; heading: ReactNode; children: ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const opened = useContext(DoorsOpenContext), waiting = useRef(!opened);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || !opened || !waiting.current) return;
    waiting.current = false;
    if (reduced) return;
    const ease = "cubic-bezier(0.3, 0.7, 0.2, 1)";
    const play = (name: string, from: Keyframe, delay: number, duration: number) => el.querySelector(name)?.animate([from, {}], { delay, duration, easing: ease, fill: "backwards" });
    const films = [
      el.querySelector(".ci-lip")?.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-100%)", opacity: 1 }], { duration: 250, easing: "ease-in-out" }),
      play(".ci-spray", { transform: "translateY(-16px) rotate(-7deg)" }, 60, 560),
      play(".ci-stitch", { clipPath: "inset(0 100% 0 0)" }, 250, 340),
      play(".ci-heading", { transform: "translateY(-18px)", clipPath: "inset(0 0 100% 0)" }, 280, 370),
      play(".ci-mount", { transform: "translateY(12px) rotate(-1.3deg) scale(1.035)" }, 520, 430),
    ];
    const over = new AbortController(), root: EventTarget = scroller(el) ?? window;
    root.addEventListener("scroll", () => { for (const f of films) f?.finish(); over.abort(); }, { passive: true, signal: over.signal });
    return () => { over.abort(); for (const f of films) f?.cancel(); };
  }, [opened, reduced]);

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const glint = el.querySelector(".ci-glint > i");
    let far = 1, pass: Animation | undefined;
    const stop = going(el, { from: 0, to: 0 }, {
      measure: () => { far = el.offsetHeight; },
      draw: (_, goal) => {
        // The letter starts a little way down the page, so its head has only just left the top here.
        if (goal * far > 4 || !glint || !spend(el)) return;
        pass = glint.animate([{ transform: "translateX(-110%)", opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.75 }, { transform: "translateX(330%)", opacity: 0 }], { duration: 500, easing: "ease-in-out" });
      },
    });
    return () => { stop(); pass?.cancel(); };
  }, [reduced]);

  return (
    <header ref={box} className="ci-hero">
      <span aria-hidden className="ci-lip" />
      <Binding><span className="ci-glint"><i /></span></Binding>
      <div className="ci-heading">{heading}</div>
      {photo && <button type="button" onClick={() => enlarge(0)} className="ci-open ci-portrait"><Mount><Print src={photo} alt={alt} eager /></Mount></button>}
      {children}
    </header>
  );
}
