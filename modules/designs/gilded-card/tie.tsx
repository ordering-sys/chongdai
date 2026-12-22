"use client";

/* eslint-disable @next/next/no-img-element -- static art */
import { motion } from "motion/react";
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
/** Blush satin, as in the bow: a bright sheen near the top, the curve falling into shadow underneath, stitched edges. */
const SATIN = "linear-gradient(180deg, #E8AFB6, #FCE9EB 16%, #F6D0D4 32%, #E6A8B0 58%, #CF8C95 80%, #B5717B)";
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
        className="block origin-top drop-shadow-[0_3px_3px_rgba(0,0,0,0.55)]"
        style={{ marginTop: PULL.ringTop - PULL.rosette }}
        initial={false}
        animate={move === "swing" ? { rotate: [0, left ? -26 : 26, left ? 12 : -12, 0] } : { rotate: 0 }}
        transition={move === "swing" ? { duration: 1.2, ease: "easeOut", delay: 0.25 } : { duration: 0.3 }}
      >
        <img src="/templates/gilded-card/gold-ring.webp" alt="" width={PULL.ring} height={PULL.ring} draggable={false} className="block select-none" />
      </motion.span>
    </span>
  );
}

/**
 * The ribbon and its bow, on the ring line of the doors' box (draw it in a box as tall as the doors). `intro`: on the
 * Premium doors, each half of the ribbon draws out from its ring to the seam and the bow is tied (CSS, so it plays
 * before the page's JavaScript; see night.css). `opening`: on the tap the bow pulls loose and falls, and the ribbon
 * slips out of the rings into the knot. Still on the Basic cover.
 */
export function GildedTie({ intro = false, opening = false, reduce = false }: { intro?: boolean; opening?: boolean; reduce?: boolean }) {
  const loose = { duration: 0.55, ease: [0.4, 0, 0.2, 1] } as const;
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
            {/* …slipping back into the knot when it comes loose… */}
            <motion.span
              className={cn("block size-full", left ? "origin-right" : "origin-left")}
              initial={false}
              animate={opening ? (reduce ? { opacity: 0 } : { scaleX: 0, opacity: 0 }) : { scaleX: 1, opacity: 1 }}
              transition={loose}
            >
              {/* …and drawn out from the ring at the start. */}
              <span
                className={cn("block size-full rounded-[1px]", left ? "origin-left" : "origin-right", intro && "gc-tie-band")}
                style={{ background: SATIN, boxShadow: SATIN_EDGES }}
              />
            </motion.span>
            {/* Where it is wrapped round the foot of the ring, over the ring's bar. */}
            <motion.span
              className="absolute top-1/2 block h-3 w-[9px] -translate-y-1/2"
              style={{ [left ? "left" : "right"]: -4.5 }}
              initial={false}
              animate={{ opacity: opening ? 0 : 1 }}
              transition={{ duration: reduce ? 0.3 : 0.2 }}
            >
              <span className={cn("block size-full rounded-[2px]", intro && "gc-tie-wrap")} style={{ background: SATIN_BENT, boxShadow: "0 1.5px 2px rgba(5,10,25,0.55)" }} />
            </motion.span>
          </span>
        );
      })}
      <motion.span
        className="absolute block"
        style={{ left: -BOW.width / 2, top: KNOT - BOW.knot, width: BOW.width, transformOrigin: `50% ${BOW.knot}px` }}
        initial={false}
        animate={
          opening
            ? reduce ? { opacity: 0 } : { scale: [1, 1.12, 0.25], rotate: [0, -6, 24], y: [0, -3, 20], opacity: [1, 1, 0] }
            : { scale: 1, rotate: 0, y: 0, opacity: 1 }
        }
        transition={reduce ? { duration: 0.3 } : { duration: 0.7, ease: [0.4, 0, 0.2, 1], times: [0, 0.3, 1] }}
      >
        <img
          src="/templates/gilded-card/ribbon-bow.webp"
          alt=""
          width={BOW.width}
          height={BOW.height}
          draggable={false}
          className={cn("block select-none [filter:drop-shadow(0_3px_3px_rgba(5,10,25,0.55))]", intro && "gc-tie-bow")}
          style={{ transformOrigin: `50% ${BOW.knot}px` }}
        />
      </motion.span>
    </span>
  );
}
