"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, part, riding, wind } from "@/modules/designs/shared/film";
import { ART } from "./palette";

/**
 * The world outside the basket, one view behind the whole page: the sky, far clouds, the field far below with a tiny
 * quilt, a windsock and our own round shadow, and nearer clouds. At the date the near clouds part over the field.
 * On the way down the field grows, a cloud goes by, and behind it we are low over the meadow. All of it is worked out
 * from where the page stands: a jump shows the place arrived at, and scrolling up runs it backwards.
 */
export function World() {
  const box = useRef<HTMLDivElement>(null),
    reduced = useReducedMotion();
  // The landing field and the passing cloud (400 KB) are fetched at the first scroll: the closed cover doesn't wait for them.
  const [away, setAway] = useState(false);
  useEffect(() => {
    const over = new AbortController();
    window.addEventListener(
      "scroll",
      () => {
        setAway(true);
        over.abort();
      },
      { capture: true, passive: true, signal: over.signal },
    );
    return () => over.abort();
  }, []);
  useEffect(() => {
    const el = box.current,
      page = el?.closest<HTMLElement>(".bs-page");
    if (!el || !page) return;
    const one = (q: string) => el.querySelector(q),
      day = page.querySelector<HTMLElement>(".bs-date"),
      down = page.querySelector<HTMLElement>(".bs-descent");
    const low = (on: boolean) => el.toggleAttribute("data-low", on);
    if (reduced) {
      // No journey: only which of the two places the page has reached.
      return down
        ? going(down, { from: 0.5, to: 0.5, edge: "bottom" }, { lag: 1, always: true, draw: (at) => low(at > 0.5) })
        : undefined;
    }
    const films = {
      far: wind(one(".bs-bank"), [{ transform: "none" }, { transform: "translate3d(0, 3%, 0)" }]),
      nearA: wind(one('[data-cloud="a"]'), [{ transform: "none" }, { transform: "translate3d(0, 62%, 0)" }]),
      nearB: wind(one('[data-cloud="b"]'), [{ transform: "none" }, { transform: "translate3d(0, 74%, 0)" }]),
      left: wind(one('[data-part="left"]'), [{ transform: "none" }, { transform: "translate3d(-46%, 9%, 0)" }]),
      right: wind(one('[data-part="right"]'), [{ transform: "none" }, { transform: "translate3d(48%, 12%, 0)" }]),
      field: wind(one(".bs-field-in"), [
        { transform: "none" },
        { transform: "scale(1.22)" },
        { transform: "scale(2.5)" },
      ]),
      shade: wind(one(".bs-cloud-shade"), [
        { transform: "translate3d(-70%, 0, 0)" },
        { transform: "translate3d(150%, -12%, 0)" },
      ]),
      fog: wind(one(".bs-fog"), [{ transform: "translate3d(0, 100%, 0)" }, { transform: "translate3d(0, -100%, 0)" }]),
      meadow: wind(one(".bs-meadow > img"), [{ transform: "scale(1.16)" }, { transform: "none" }]),
      pole: wind(one(".bs-windsock"), [{ transform: "translate3d(0, 46%, 0)" }, { transform: "none" }]),
    };
    let seenDate = 0,
      gone = 0;
    const field = () => films.field.to(gone > 0 ? 0.5 + gone * 0.5 : seenDate * 0.5);
    const stops = [
      riding(page, {
        lag: 80,
        draw: (at) => {
          const t = part(0, 1.4, at);
          films.far.to(t);
          films.nearA.to(t);
          films.nearB.to(t);
        },
      }),
      day &&
        going(
          day,
          { from: 1, to: 0.34, edge: "top" },
          {
            lag: 80,
            draw: (at) => {
              seenDate = ease(0.3, 0.9, at);
              films.left.to(seenDate);
              films.right.to(seenDate);
              field();
            },
          },
        ),
      down &&
        going(
          down,
          { from: 1, to: 0.35 },
          {
            lag: 80,
            always: true,
            draw: (at) => {
              gone = ease(0, 0.62, at);
              field();
              films.shade.to(part(0.05, 0.6, at));
              films.fog.to(part(0.3, 0.9, at));
              low(at > 0.6);
              films.meadow.to(ease(0.58, 1, at));
              films.pole.to(ease(0.66, 1, at));
            },
          },
        ),
    ];
    return () => {
      for (const s of stops) s?.();
      for (const f of Object.values(films)) f.end();
    };
  }, [reduced]);
  return (
    <div ref={box} aria-hidden className="bs-world">
      <div className="bs-view">
        <img src={ART.sky} alt="" className="bs-sky" fetchPriority="high" />
        <div className="bs-high">
          <div className="bs-field">
            <div className="bs-field-in">
              <img src={ART.below} alt="" loading="lazy" className="bs-below" />
              <img src={ART.quilt} alt="" loading="lazy" className="bs-tiny-quilt" />
              <img src={ART.sock} alt="" loading="lazy" className="bs-tiny-sock" />
              <i className="bs-own-shadow" />
              <i className="bs-cloud-shade" />
            </div>
          </div>
          <img src={ART.bank} alt="" className="bs-bank" />
          <span data-part="left">
            <img src={ART.cloud2} alt="" data-cloud="a" />
          </span>
          <span data-part="right">
            <img src={ART.cloud0} alt="" data-cloud="b" />
          </span>
        </div>
        <div className="bs-meadow">
          <img src={away ? ART.meadow : undefined} alt="" />
          <span className="bs-windsock">
            <img src={ART.pole} alt="" loading="lazy" />
            <img src={ART.sock} alt="" loading="lazy" />
          </span>
        </div>
        <div className="bs-fog">
          {[ART.cloud0, ART.cloud2, ART.cloud0, ART.cloud2, ART.cloud1].map((c, i) => (
            <img key={i} src={away ? c : undefined} alt="" />
          ))}
        </div>
      </div>
    </div>
  );
}
