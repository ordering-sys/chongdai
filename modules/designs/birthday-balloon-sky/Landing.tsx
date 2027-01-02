"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, mix, part, wind } from "@/modules/designs/shared/film";
import { LoopIcon } from "./icons";
import { ART } from "./palette";
import { arm } from "./trip";

const FLAPS = [ART.flap0, ART.flap1, ART.flap2, ART.flap3];
/** The basket's four ropes, going on up from the top of its picture (757 × 865) to the balloon overhead, which is out of sight. */
const ROPES = "M87.500 4 172-1400M173.500 4 227-1400M608 4 541-1400M640 4 562-1400";
/** When the basket's base meets the grass (share of this scene). */
const DOWN = 0.7;
/** The mooring line from the basket's rim to its peg: taut until the base is down, then lying in a shallow S. In hundredths of the scene's width. */
const line = (slack: number, height: number) => {
  const a = [33, 31 - height],
    b = [59, 45],
    s = ease(0, 1, slack);
  const c = [mix(a[0] + 8, 31, s), mix(a[1] + 5, 49, s)],
    d = [mix(b[0] - 8, 50, s), mix(b[1] - 4, 41, s)];
  return `M${a.join(" ")}C${[...c, ...d, ...b].map((v) => v.toFixed(2)).join(" ")}`;
};

/**
 * The landing beside the quilt seen from the sky. The shadow comes to the basket's base; only when they meet does the
 * mooring line go slack. On the way the quilt's corner turns back and shows a stitched birthday cake. Scrolling up
 * takes up the slack first, then lifts. Arriving arms the small twitch of the loop at the top (./trip.ts).
 */
export function Landing({ end, children }: { end: ReactNode; children: ReactNode }) {
  const box = useRef<HTMLElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const one = (q: string) => el.querySelector(q),
      rope = one("[data-mooring]"),
      flaps = [...el.querySelectorAll(".bs-flap")];
    const films = {
      basket: wind(one(".bs-landed"), [{ transform: "translate3d(0, -62%, 0)" }, { transform: "none" }]),
      shadow: wind(one(".bs-ground-shadow"), [
        { opacity: 0.25, transform: "translate3d(16%, 20%, 0) scale(1.35)" },
        { opacity: 1, transform: "none" },
      ]),
      ear: wind(one(".bs-landed-ear"), [{ transform: "none" }, { transform: "rotate(24deg)" }]),
    };
    let flap = -1;
    const stop = going(
      el,
      { from: 0.45, to: 1 },
      {
        lag: 90,
        draw: (at) => {
          const fall = ease(0, DOWN, at);
          films.basket.to(fall);
          films.shadow.to(fall);
          films.ear.to(ease(DOWN, 0.94, at));
          rope?.setAttribute("d", line(part(DOWN, 0.97, at), (1 - fall) * 19));
          const now = Math.min(3, Math.floor(part(0.34, 0.66, at) * 4));
          if (now !== flap) {
            flap = now;
            flaps.forEach((f, i) => f.toggleAttribute("data-on", i === now));
          }
          if (at > 0.95) arm(el);
        },
      },
    );
    return () => {
      stop();
      for (const f of Object.values(films)) f.end();
    };
  }, [reduced]);
  const top = (e: MouseEvent) => {
    // Lenis glides there by itself (it hears the click at the window); the browser's own jump would race it.
    if (document.documentElement.classList.contains("lenis")) e.preventDefault();
    document.getElementById("invitation")?.focus({ preventScroll: true });
  };
  return (
    <>
      <section ref={box} aria-labelledby="bs-landing" className="bs-landing" data-film={reduced ? undefined : ""}>
        <div className="bs-ground">
          <div className="bs-thanks-cloth">
            {children}
            <a href="#invitation" onClick={top} className="bs-btn">
              <LoopIcon size={20} />
              <span lang="km">ត្រឡប់ទៅខាងលើ</span>
              <span lang="en">Back to top</span>
            </a>
          </div>
          <div aria-hidden className="bs-touchdown">
            <i className="bs-ground-shadow" />
            <span className="bs-landed">
              <svg viewBox="0 0 757 865">
                <path d={ROPES} />
                <path d={ROPES} />
              </svg>
              <img src={ART.land} alt="" loading="lazy" />
              <img src={ART.landear} alt="" loading="lazy" className="bs-landed-ear" />
            </span>
            <span className="bs-quilt">
              <img src={ART.quilt} alt="" loading="lazy" className="bs-quilt-base" />
              {FLAPS.map((f, i) => (
                <img
                  key={f}
                  src={f}
                  alt=""
                  loading="lazy"
                  className="bs-flap"
                  data-flap={i}
                  data-on={i === 3 ? "" : undefined}
                />
              ))}
            </span>
            <svg viewBox="0 0 100 62" className="bs-mooring">
              <path data-mooring d={line(1, 0)} />
              <path className="bs-peg" d="M58.400 47.500 59.700 43.600" />
            </svg>
          </div>
        </div>
      </section>
      <div className="bs-end">{end}</div>
    </>
  );
}
