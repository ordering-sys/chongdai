"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { ART } from "./palette";

/** The frames in bird.webp, cut from film of a willow tit: two calm poses, two turns of the head, a crouch, and wings up, half way and down. */
const FRAMES = 8, [CALM, LOOK, TURN, SEE, CROUCH, UP, HALF, DOWN] = [0, 1, 2, 3, 4, 5, 6, 7];
/** What it does after the tap: each frame and the moment it starts (ms). Three beats of the wings, then it is gone. */
const ACT: [number, number][] = [[CALM, 0], [LOOK, 160], [TURN, 320], [SEE, 560], [LOOK, 800], [CROUCH, 960], [UP, 1120], [HALF, 1200], [DOWN, 1270], [UP, 1350], [HALF, 1430], [DOWN, 1500], [UP, 1580], [HALF, 1660], [DOWN, 1730], [UP, 1810], [HALF, 1890], [DOWN, 1960]];
const LONG = 2100, OFF = 1130;

/**
 * A small bird on a snowy bough. It sits still until the guest taps; then it looks round, shifts its
 * weight, and flies off to the right. The bough springs back as its toes let go, and sheds a little powder.
 */
export function Bird({ leaving }: { leaving: boolean }) {
  const bird = useRef<HTMLSpanElement>(null), body = useRef<HTMLSpanElement>(null), bough = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!leaving || !bird.current || !body.current || !bough.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const at = (ms: number) => ms / LONG, place = (f: number) => `${(f / (FRAMES - 1)) * 100}% 0`;
    const run = [
      body.current.animate(ACT.map(([f, ms]) => ({ backgroundPosition: place(f), offset: at(ms), easing: "steps(1, end)" })).concat([{ backgroundPosition: place(DOWN), offset: 1, easing: "linear" }]), { duration: LONG, fill: "forwards" }),
      bird.current.animate([
        { transform: "none", offset: 0 },
        { transform: "translate(-1%, 0)", offset: at(640) },
        { transform: "translate(0, 3%)", offset: at(OFF - 60), easing: "cubic-bezier(0.4, 0, 0.9, 0.6)" },
        { transform: "translate(26%, -26%) rotate(-7deg)", offset: at(OFF + 230), easing: "linear" },
        { transform: "translate(130%, -52%) rotate(-3deg)", offset: at(OFF + 560), easing: "linear" },
        { transform: "translate(330%, -86%) rotate(-5deg)", offset: 1 },
      ], { duration: LONG, fill: "forwards" }),
      bough.current.animate([
        { transform: "none", offset: 0 }, { transform: "rotate(-0.8deg)", offset: 0.5 }, { transform: "rotate(-1.3deg)", offset: 0.535 },
        { transform: "rotate(1.9deg)", offset: 0.6 }, { transform: "rotate(0.3deg)", offset: 0.68 }, { transform: "rotate(1.1deg)", offset: 0.76 }, { transform: "rotate(0.5deg)", offset: 0.85 }, { transform: "rotate(0.7deg)", offset: 1 },
      ], { duration: LONG, fill: "forwards", easing: "linear" }),
      ...Array.from(bough.current.parentElement!.querySelectorAll(".fs-powder > i"), (e, i) => e.animate([
        { opacity: 0, transform: "none" }, { opacity: 0.95, offset: 0.08 }, { opacity: 0, transform: `translate(${(i % 3) * 7 - 9}px, ${54 + i * 9}px)` },
      ], { duration: 780, delay: OFF + i * 28, fill: "both", easing: "cubic-bezier(0.4, 0, 0.8, 0.7)" })),
    ];
    return () => run.forEach((a) => a.cancel());
  }, [leaving]);
  return (
    <span aria-hidden className="fs-perch">
      <span ref={bough} className="fs-bough"><img src={ART.bough} width={760} height={570} alt="" /></span>
      <span className="fs-powder">{Array.from({ length: 7 }, (_, i) => <i key={i} style={{ left: `${i * 14}%`, width: 3 + (i % 3), height: 3 + (i % 3) }} />)}</span>
      <span ref={bird} className="fs-bird"><span ref={body} /></span>
    </span>
  );
}
