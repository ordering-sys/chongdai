"use client";

/* eslint-disable @next/next/no-img-element -- static art */
import { motion, type Transition } from "motion/react";
import { cn } from "@/lib/cn";
import type { DoorSide } from "../types";
import { KbachRosette } from "./kbach";
import "./night.css";

/**
 * The silk tie on Gilded Card's doors: a gold ring pull each side of the seam,
 * a blush satin ribbon threaded round the foot of both rings and tied in a bow
 * at the seam, and the gilded card (the invitation, ./cover) hanging under the
 * bow on its tails. One geometry for the Premium doors and the Basic cover, so
 * the ribbon always meets the rings.
 */

/** Where a ring pull hangs, from the top of its door panel (inset 4 px top and bottom): 48% of the way down, higher
 *  on shorter screens so the card that hangs under it (335 px tall with a guest's name) still clears the foot of the
 *  screen by about 46 px, but never closer than 12 px to the top. On a screen too short for that (a phone turned
 *  sideways, or the page zoomed in) the card is drawn smaller instead (./cover). */
const PULL_TOP = "max(12px, min(48%, 100% - 452px))";
/** The same line in the whole door's box (the panels' 4 px inset added back), for the ribbon and the card. */
const RING_LINE = "calc(4px + max(12px, min(0.48 * (100% - 8px), 100% - 460px)))";

/** A pull, in px from its top: the rosette, then the ring hanging from behind it. The ring's centre is `fromSeam` from the seam. */
const PULL = { rosette: 26, ring: 36, ringTop: 18, fromSeam: 40 } as const;
/** The ribbon runs round the foot of each ring (its lower bar) and meets, a little lower, at the knot on the seam. */
const BAR = PULL.ringTop + PULL.ring - 3;
const KNOT = BAR + 4;
/** The bow (art 208 × 250): its knot is in the middle, 21% (14 px) down. */
const BOW = { width: 56, height: 67, knot: 14 } as const;
/** The top of the card, hanging `DROP` px under the knot; its tails run down behind it. */
const DROP = 20;
export const CARD_TOP = `calc(${RING_LINE} + ${KNOT + DROP}px)`;
/** The point of the card it hangs from (the knot), for anything that turns or scales it. */
export const HANG_ORIGIN = `50% -${DROP}px`;

/** Each half of the ribbon, from the foot of its ring to the knot: its length (px) and slope (deg), rounded so the
 *  server's inline styles match the browser's (which keeps 6 digits). */
const round2 = (n: number) => Math.round(n * 100) / 100;
const HALF = round2(Math.hypot(PULL.fromSeam, KNOT - BAR));
const SLOPE = round2((Math.atan2(KNOT - BAR, PULL.fromSeam) * 180) / Math.PI);
/** The bow's own satin (a straight length of the same photograph's weave), with the curve of a ribbon in light. */
const SATIN = "linear-gradient(180deg, rgba(255,240,242,0.5), transparent 30% 55%, rgba(110,40,52,0.38)), url(/templates/gilded-card/ribbon-band.webp) 0 0 / auto 100%";
const SATIN_EDGES = "inset 0 0.5px 0 rgba(255,255,255,0.6), inset 0 -0.5px 0 rgba(110,40,52,0.35), 0 2px 3px rgba(5,10,25,0.5)";
/** The same satin bent round the bar of a ring: lit along the middle of the bend. */
const SATIN_BENT = "linear-gradient(90deg, #B5717B, #E6A8B0 22%, #FCE9EB 48%, #F2C6CB 62%, #CF8C95 84%, #A9646F)";

/**
 * A heavy gold ring pull, hanging from a lotus rosette at the seam (both real art). Still while it is tied; on the tap
 * (`swing`), once the ribbon lets go of it, it swings on its rosette and settles as the door starts to turn.
 */
export function DoorPull({ side, motion: move }: { side: DoorSide; motion: "still" | "swing" }) {
  const left = side === "left";
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute flex flex-col items-center"
      // The panel's inner edge is 1 px from the seam (the leaf's gold border).
      style={{ top: PULL_TOP, width: PULL.ring, [left ? "right" : "left"]: PULL.fromSeam - 1 - PULL.ring / 2 }}
    >
      <span className="relative z-10 drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]">
        <KbachRosette size={PULL.rosette} />
      </span>
      <motion.span
        className="relative block origin-top drop-shadow-[0_3px_3px_rgba(0,0,0,0.55)]"
        style={{ marginTop: PULL.ringTop - PULL.rosette }}
        initial={false}
        animate={move === "swing" ? { rotate: [0, left ? -26 : 26, left ? 12 : -12, 0] } : { rotate: 0 }}
        transition={move === "swing" ? { duration: 1.2, ease: "easeOut", delay: 0.75 } : { duration: 0.3 }}
      >
        <img src="/templates/gilded-card/gold-ring.webp" alt="" width={PULL.ring} height={PULL.ring} draggable={false} className="block select-none" />
        {/* The first thing after the tap: one highlight on the gold. */}
        <motion.span className="absolute inset-0 mix-blend-screen" style={{ background: "radial-gradient(circle at 38% 78%, rgba(255,248,220,0.95), transparent 42%)", mask: "url(/templates/gilded-card/gold-ring.webp) center / 100% 100%" }} initial={false} animate={{ opacity: move === "swing" ? [0, 1, 0] : 0 }} transition={{ duration: 0.5 }} />
      </motion.span>
    </span>
  );
}

/**
 * The bow in its parts, cut from the one photograph along its own folds (in % of it), so it can
 * be untied: `out` is how each part goes. The loops are drawn through the knot, never stretched.
 */
const LOOP = "polygon(0 0, 42.5% 0, 42.5% 30%, 30% 33.5%, 0 34.5%)";
const LOOP_R = "polygon(100% 0, 57.5% 0, 57.5% 30%, 70% 33.5%, 100% 34.5%)";
const TAIL = "polygon(18% 100%, 18% 34%, 30% 33%, 42% 29.5%, 50.5% 29.5%, 50.5% 100%)";
const TAIL_R = "polygon(82% 100%, 82% 34%, 70% 33%, 58% 29.5%, 49.5% 29.5%, 49.5% 100%)";
const KNOT_CUT = "polygon(39% 14%, 61% 14%, 61% 32.5%, 39% 32.5%)";

function Bow() {
  return <img src="/templates/gilded-card/ribbon-bow.webp" alt="" width={BOW.width} height={BOW.height} draggable={false} className="block select-none" />;
}

/** The bow coming undone in 0.9 s: the knot gives, the loops relax and run back through it, the tails slide out. */
function Untie() {
  const time: Transition = { duration: 0.9, times: [0, 0.4, 1], ease: [0.45, 0, 0.3, 1] };
  // Each part stays solid until it is out, then goes.
  const out = (from: number, to: number): Transition => ({ ...time, opacity: { duration: 0.9, times: [0, from, to, 1] } });
  return (
    <span className="absolute inset-0 [filter:drop-shadow(0_3px_3px_rgba(5,10,25,0.55))]">
      {([[TAIL, -1], [TAIL_R, 1]] as const).map(([cut, d]) => (
        <motion.span key={cut} className="absolute inset-0" style={{ clipPath: cut, transformOrigin: "50% 26%" }}
          animate={{ rotate: [0, d * -5, d * -24], x: [0, d * 2, d * 26], y: [0, 3, 16], opacity: [1, 1, 0, 0] }} transition={out(0.72, 0.98)}><Bow /></motion.span>
      ))}
      {([[LOOP, 1], [LOOP_R, -1]] as const).map(([cut, d]) => (
        // The part's own cut stays where it is; the satin runs inside it, towards the knot.
        <motion.span key={cut} className="absolute inset-0" style={{ clipPath: cut, transformOrigin: "50% 21%" }} animate={{ rotate: [0, d * -7, d * -12] }} transition={time}>
          <motion.span className="block" animate={{ x: [0, d * 3, d * 25], opacity: [1, 1, 0, 0] }} transition={out(0.8, 0.9)}><Bow /></motion.span>
        </motion.span>
      ))}
      <motion.span className="absolute inset-0" style={{ clipPath: KNOT_CUT, transformOrigin: "50% 21%" }} animate={{ scale: [1, 1.1, 0.35], y: [0, 1, 6], opacity: [1, 1, 0, 0] }} transition={out(0.72, 0.92)}><Bow /></motion.span>
    </span>
  );
}

/**
 * The ribbon and its bow, on the ring line of the doors' box (draw it in a box as tall as the doors). `intro`: on the
 * Premium doors, each half of the ribbon draws out from its ring to the seam and the bow is tied (CSS, so it plays
 * before the page's JavaScript; see night.css). `opening`: on the tap the bow comes undone part by part (Untie) and
 * the two lengths of ribbon slide out through the rings. Still on the Basic cover.
 */
export function GildedTie({ intro = false, opening = false, reduce = false }: { intro?: boolean; opening?: boolean; reduce?: boolean }) {
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 block size-0" style={{ top: RING_LINE }}>
      {(["left", "right"] as const).map((side) => {
        const left = side === "left";
        return (
          // Laid from the knot towards its ring, at the ribbon's slight slope…
          <span
            key={side}
            className="absolute block"
            style={{ top: KNOT - 3.5, height: 7, width: HALF, [left ? "right" : "left"]: 0, transformOrigin: left ? "100% 50%" : "0% 50%", rotate: `${left ? SLOPE : -SLOPE}deg` }}
          >
            {/* …sliding out through its ring when the knot lets go (cut off where the ring takes it)… */}
            <span className="block size-full" style={{ clipPath: "inset(-3px 0)" }}>
              <motion.span
                className="block size-full"
                initial={false}
                animate={opening ? (reduce ? { opacity: 0 } : { x: left ? "-101%" : "101%" }) : { x: "0%", opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.5, 0, 0.4, 1], delay: reduce ? 0 : 0.42 }}
              >
                {/* …and drawn out from the ring at the start. */}
                <span className={cn("block size-full rounded-[1px]", left ? "origin-left" : "origin-right", intro && "gc-tie-band")} style={{ background: SATIN, boxShadow: SATIN_EDGES }} />
              </motion.span>
            </span>
            {/* Where it is wrapped round the foot of the ring, over the ring's bar. */}
            <motion.span
              className="absolute top-1/2 block h-3 w-[9px] -translate-y-1/2"
              style={{ [left ? "left" : "right"]: -4.5 }}
              initial={false}
              animate={{ opacity: opening ? 0 : 1 }}
              transition={{ duration: 0.2, delay: opening && !reduce ? 0.8 : 0 }}
            >
              <span className={cn("block size-full rounded-[2px]", intro && "gc-tie-wrap")} style={{ background: SATIN_BENT, boxShadow: "0 1.5px 2px rgba(5,10,25,0.55)" }} />
            </motion.span>
          </span>
        );
      })}
      <span className="absolute block" style={{ left: -BOW.width / 2, top: KNOT - BOW.knot, width: BOW.width, height: BOW.height }}>
        {opening && !reduce ? <Untie /> : (
          <span className={cn("block transition-opacity duration-300 [filter:drop-shadow(0_3px_3px_rgba(5,10,25,0.55))]", intro && "gc-tie-bow", opening && "opacity-0")} style={{ transformOrigin: `50% ${BOW.knot}px` }}><Bow /></span>
        )}
      </span>
    </span>
  );
}
