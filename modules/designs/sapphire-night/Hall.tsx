"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Palace } from "./Palace";
import { palaceFilm } from "./palaceFilm";

/** The palace, held behind everything from the portrait to the staircase (./palaceFilm.ts). Without the film it is a still picture under the night. */
export function Hall({ children }: { children: ReactNode }) {
  const run = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = run.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    const stop = palaceFilm(whole, scene);
    return () => { stop(); delete whole.dataset.film; };
  }, [reduced]);
  return (
    <div ref={run} className="sn-geo sn-hall">
      <div ref={stage} aria-hidden className="sn-palace"><Palace /></div>
      {children}
    </div>
  );
}

/** "The Moonlight Staircase": the way down from the programme to the photographs. Nothing here has to be read. */
export function Stairs({ children }: { children?: ReactNode }) {
  return <div aria-hidden className="sn-stairs"><div className="sn-stairs-in">{children}</div></div>;
}
