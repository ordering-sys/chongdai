"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { SKIP_OPENING_EVENT } from "@/modules/guest/lib/skip-opening";
import { BasketBack, BasketFront, Canopy, Loop, Rabbit } from "./Basket";
import { clamp, drawn, ease, going, mix, part, wind } from "@/modules/designs/shared/film";
import { ART } from "./palette";
import { Balloons, Cords } from "./Party";
import { Photo, usePhotographs } from "./Photographs";
import { TIMES } from "./pose";
import { spare } from "./quality";
import { spend } from "./trip";

/** One slow dip and back, for the rabbit's head; the ears do the same about 90 ms of scroll later. */
const nod = (at: number) => Math.sin(clamp(at) * Math.PI);

/**
 * Inside the basket, as the guest first sees it: the balloons caught at both upper corners and the name in clear sky.
 * Scrolling lowers the near rail, and the portrait comes up from behind it between the two ropes; then the cloth
 * rabbit settles. Scrolling back restores the caught view, with no second tap. Without a portrait the name stays in
 * the open span and the scene is short.
 */
export function Hero({
  photo,
  alt,
  long,
  heading,
  children,
}: {
  photo?: string;
  alt: string;
  long?: boolean;
  heading: ReactNode;
  children: ReactNode;
}) {
  const box = useRef<HTMLElement>(null),
    ray = useRef<Animation>(undefined);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion(),
    opened = useContext(DoorsOpenContext);
  /** `wait`: behind the closed bunches. `arrive`: they are rising. `rest`: this view's own balloons stand in the same place. */
  const [phase, setPhase] = useState<"wait" | "arrive" | "rest">(opened ? "rest" : "wait");
  const [wide, setWide] = useState(false);
  if (opened && phase === "wait") setPhase("arrive");

  useEffect(() => {
    if (phase !== "arrive") return;
    const settle = () => setPhase("rest");
    // Only behind this design's own doors: the plain cover is gone at once.
    if (reduced || !document.querySelector(".bs-gate")) {
      const id = requestAnimationFrame(settle);
      return () => cancelAnimationFrame(id);
    }
    const id = window.setTimeout(settle, TIMES.end + 20);
    window.addEventListener(SKIP_OPENING_EVENT, settle);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(SKIP_OPENING_EVENT, settle);
    };
  }, [phase, reduced]);

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const one = (q: string) => el.querySelector<HTMLElement>(q),
      all = (q: string) => [...el.querySelectorAll(q)];
    const stage = one(".bs-stage")!,
      words = one(".bs-words")!,
      rig = one(".bs-near")!,
      canopy = one(".bs-canopy")!,
      mount = one(".bs-mount");
    const down = `translate3d(0, ${photo ? 13.1 : 6}%, 0)`;
    const films = {
      rigs: all(".bs-rig").map((r) => wind(r, [{ transform: "none" }, { transform: down }])),
      // Each bunch leans out round its own eye, out of the way of the name; its cord stays as long as it was.
      lean: all(".bs-lean").map((b) =>
        wind(b, [
          { transform: "none" },
          { transform: `rotate(${b.getAttribute("data-side") === "left" ? -17 : 17}deg)` },
        ]),
      ),
      rabbit: wind(one(".bs-rabbit"), [{ transform: "none" }, { transform: "translate3d(0, 3.6%, 0)" }]),
      head: wind(
        one(".bs-rabbit-head"),
        drawn((t) => ({ transform: `rotate(${(nod(t / 0.72) * 9 * (t < 0.72 ? 1 : 0)).toFixed(2)}deg)` })),
      ),
      earl: wind(
        one('[data-piece="earl"]'),
        drawn((t) => ({
          transform: `rotate(${(-62 * ease(0.16, 0.86, t) - 9 * nod((t - 0.2) / 0.8)).toFixed(2)}deg)`,
        })),
      ),
      earr: wind(
        one('[data-piece="earr"]'),
        drawn((t) => ({
          transform: `rotate(${(20 * ease(0.12, 0.9, t) + 12 * nod((t - 0.24) / 0.76)).toFixed(2)}deg)`,
        })),
      ),
    };
    let lift: ReturnType<typeof wind> | undefined,
      rise: ReturnType<typeof wind> | undefined,
      tall = 1,
      twitch: Animation | undefined,
      dropped = false;
    const stop = going(
      el,
      { from: 0, to: 1 },
      {
        lag: 70,
        measure: () => {
          tall = Math.max(1, el.offsetHeight - stage.offsetHeight);
          // The name stands in the middle of the clear sky first: between the canopy and the rabbit's ears.
          const top = canopy.offsetTop + canopy.offsetHeight,
            free = rig.offsetTop + rig.offsetHeight * 0.03 - top - words.offsetHeight;
          const from = Math.max(0, top + free * 0.66 - words.offsetTop);
          lift?.end();
          rise?.end();
          lift = wind(
            words,
            photo
              ? [{ transform: `translate3d(0, ${from}px, 0)` }, { transform: "none" }]
              : [{ transform: `translate3d(0, ${from}px, 0)` }, { transform: `translate3d(0, ${from * 0.82}px, 0)` }],
          );
          rise = wind(mount, [
            {
              transform: `translate3d(0, ${mount ? stage.offsetHeight - (mount.parentElement?.offsetTop ?? 0) - mount.offsetTop : 0}px, 0)`,
            },
            { transform: "none" },
          ]);
        },
        draw: (at, goal) => {
          const go = photo ? ease(0.2, 0.7, at) : ease(0.1, 0.9, at),
            settle = photo ? part(0.66, 1, at) : part(0.3, 1, at);
          for (const r of films.rigs) r.to(go);
          for (const r of films.lean) r.to(ease(0.06, 0.58, at));
          lift?.to(photo ? ease(0.16, 0.6, at) : go);
          rise?.to(go);
          films.rabbit.to(go);
          films.head.to(settle);
          films.earl.to(settle);
          films.earr.to(settle);
          if (at > 0.22 && !dropped && !spare()) {
            dropped = true;
            ray.current = one(".bs-ray")?.animate(
              drawn(
                (t) => ({
                  opacity: t < 0.9 ? 1 : mix(1, 0, (t - 0.9) * 10),
                  transform: `translate3d(${(Math.sin(t * 7) * 60 - t * 90).toFixed(1)}%, ${(t * t * 210 - t * 30).toFixed(1)}%, 0) rotate(${(-30 - t * 150).toFixed(1)}deg) rotateY(${(t * 200).toFixed(0)}deg)`,
                }),
                24,
              ),
              { duration: 850, easing: "linear" },
            );
          }
          if (at < 0.02) dropped = false;
          if (goal * tall <= 24 && spend(el))
            twitch = one(".bs-loop > img")?.animate(
              [{ transform: "none" }, { transform: "rotate(-13deg)", offset: 0.4 }, { transform: "none" }],
              { duration: 300, easing: "ease-out" },
            );
        },
      },
    );
    return () => {
      stop();
      twitch?.cancel();
      ray.current?.cancel();
      lift?.end();
      rise?.end();
      for (const f of Object.values(films).flat()) f.end();
    };
  }, [reduced, photo, wide]);

  return (
    <header
      ref={box}
      className="bs-hero"
      data-long={long || undefined}
      data-phase={phase}
      data-photo={photo ? "" : undefined}
      data-film={reduced ? undefined : ""}
    >
      <div className="bs-stage">
        <span className="bs-rig bs-far">
          <BasketBack />
        </span>
        <Canopy />
        {photo && (
          <div className="bs-berth">
            <div className="bs-mount" data-wide={wide || undefined}>
              <button type="button" onClick={() => enlarge(0)} className="bs-print">
                <Photo
                  src={photo}
                  alt={alt}
                  eager
                  className="bs-portrait"
                  onReady={(img) => setWide(!!img && img.naturalWidth > img.naturalHeight * 1.1)}
                />
              </button>
            </div>
          </div>
        )}
        <div className="bs-words">
          {heading}
          {children}
        </div>
        <span aria-hidden className="bs-rig bs-near">
          <Rabbit />
          <img src={ART.ray} alt="" className="bs-ray" />
          <BasketFront />
          <span className="bs-party">
            <Cords t={TIMES.end} />
            <Loop />
            <Balloons t={TIMES.end} />
          </span>
        </span>
      </div>
    </header>
  );
}
