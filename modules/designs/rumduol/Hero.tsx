"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { going, wind } from "./film";
import { Frame } from "./Frame";
import { ART } from "./palette";
import { usePhotographs } from "./Photographs";
import { Print } from "./Print";
import { Header } from "./text";
import { spend } from "./trip";
import { scroller } from "./watch";

/**
 * "The First Sunbeam": the head of the letter. When the guest taps the cover (never before, however
 * long they wait) light comes between the valance's slats, a narrow shadow clears the woven band and
 * the light comes to rest beside the couple's names: 0.85 s, on a page that can already be read and
 * scrolled. Any scrolling ends it at once. Previews have no cover and a guest may ask for less
 * motion: both see the settled page.
 *
 * After a whole trip (./trip.ts) one strip of sunlight crosses the band, in 0.55 s. While the page
 * moves, light slides along the portrait's woven border and back.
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
    const play = (name: string, frames: Keyframe[], delay: number, duration: number) => el.querySelector(name)?.animate(frames, { delay, duration, easing: "cubic-bezier(0.35, 0.1, 0.25, 1)", fill: "backwards" });
    const films = [
      play(".rd-dawn", [{ opacity: 0 }, { opacity: 1 }], 0, 250),
      play(".rd-passing", [{ transform: "translateX(-20%)", opacity: 1 }, { transform: "translateX(120%)", opacity: 1 }], 250, 350),
      play(".rd-ray", [{ transform: "translate3d(-34%, -46%, 0)", opacity: 0 }, { opacity: 1, offset: 0.4 }, {}], 600, 250),
    ];
    const over = new AbortController(), root: EventTarget = scroller(el) ?? window;
    root.addEventListener("scroll", () => { for (const f of films) f?.finish(); over.abort(); }, { passive: true, signal: over.signal });
    return () => { over.abort(); for (const f of films) f?.cancel(); };
  }, [opened, reduced]);

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const glint = el.querySelector(".rd-glint"), gleam = wind(el.querySelector(".rd-gleam > i"), [{ transform: "translateX(-60%)" }, { transform: "translateX(60%)" }]);
    let far = 1, pass: Animation | undefined;
    const stop = going(el, { from: 0, to: 0 }, {
      lag: 90,
      measure: () => { far = el.offsetHeight; },
      draw: (at, goal) => {
        gleam.to(at * 1.2);
        // The letter starts a little way down the page, so its head has only just left the top here.
        if (goal * far > 4 || !glint || !spend(el)) return;
        pass = glint.animate([{ transform: "translateX(-110%)", opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.75 }, { transform: "translateX(430%)", opacity: 0 }], { duration: 550, easing: "ease-in-out" });
      },
    });
    return () => { stop(); pass?.cancel(); gleam.end(); };
  }, [reduced]);

  return (
    <header ref={box} className="rd-hero">
      <span aria-hidden className="rd-dawn" />
      <Header hung><i className="rd-passing" /><i className="rd-glint" /></Header>
      <div className="rd-hero-in">
        <div className="rd-heading">{heading}</div>
        {photo && (
          <div className="rd-portrait">
            <button type="button" onClick={() => enlarge(0)} className="rd-open"><Frame><Print src={photo} alt={alt} eager /></Frame></button>
            <img src={ART.sprig} width={1000} height={782} alt="" className="rd-sprig" />
          </div>
        )}
        <div className="rd-couple"><span aria-hidden className="rd-ray" />{children}</div>
      </div>
    </header>
  );
}
