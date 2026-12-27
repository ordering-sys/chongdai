"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorSide } from "../types";
import { CarvedDoorLeaf, FloatingDoorWreath } from "./carving";
import { DoorPull } from "./tie";
import "./night.css";

/** The leaves swing from 0.9 s to 1.9 s after the tap (./Doors, `opening`); the light here follows them. */
const SWING = { delay: 0.9, duration: 1 } as const;

/** One leaf: navy lacquer, its half of the wreath, its ring pull. It falls into shade as it turns away from the light. */
export function GildedDoorPanel({ side, accent, opening }: { side: DoorSide; accent: string; opening: boolean }) {
  const reduce = useReducedMotion();
  const left = side === "left";
  return (
    <span className={left ? "absolute inset-y-1 right-0 left-1" : "absolute inset-y-1 right-1 left-0"}>
      <CarvedDoorLeaf side={side} accent={accent} glow leaving={opening && !reduce} />
      <DoorPull side={side} motion={opening && !reduce ? "swing" : "still"} />
      {!reduce && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: `linear-gradient(${left ? "90deg" : "270deg"}, rgba(3,6,14,0.55), rgba(3,6,14,0.92))` }}
          initial={false}
          animate={{ opacity: opening ? [0, 0.1, 0.85] : 0 }}
          transition={{ ...SWING, times: [0, 0.16, 1], ease: "easeIn" }}
        />
      )}
    </span>
  );
}

/**
 * Over the leaves. On the tap one highlight touches the rings; when the knot has let go, a
 * thread of warm light opens along the seam; and the wreath stands still while the leaves swing
 * away behind it, so the portrait is found in the very frame the doors carried. A second tap,
 * or a key, ends the opening early.
 */
export function GildedDoorsLight({ opening }: { opening: boolean }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!opening) return;
    const over = new AbortController();
    // Not at once, so a double tap still sees the doors move.
    const timer = window.setTimeout(() => {
      window.addEventListener("pointerup", skipOpening, { signal: over.signal });
      window.addEventListener("keydown", (e) => { if (!e.repeat) skipOpening(); }, { signal: over.signal });
    }, 450);
    return () => {
      window.clearTimeout(timer);
      over.abort();
    };
  }, [opening]);
  if (reduce) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-10 flex justify-center">
      <motion.span
        className="h-full w-[3px]"
        style={{ background: "linear-gradient(180deg, transparent, #FFF3D0 20%, #FFFFFF 50%, #FFF3D0 80%, transparent)", boxShadow: "0 0 18px 6px rgba(255,236,190,0.6)" }}
        initial={false}
        animate={opening ? { opacity: [0, 0.9, 0], scaleY: [0.2, 1, 1], scaleX: [1, 2, 14] } : { opacity: 0, scaleY: 0.2, scaleX: 1 }}
        transition={{ duration: 0.95, delay: 0.7, times: [0, 0.4, 1], ease: "easeInOut" }}
      />
      {/* The portrait behind, still in the leaves' shadow, clears as they go. */}
      <motion.span
        className="absolute inset-0 bg-[#070c18]"
        initial={false}
        animate={{ opacity: opening ? [0, 0.35, 0] : 0 }}
        transition={{ duration: 1.4, delay: 0.9, times: [0, 0.35, 1], ease: "easeInOut" }}
      />
      <motion.span className="absolute inset-0" initial={false} animate={{ opacity: opening ? [0, 1, 1, 0] : 0 }} transition={{ duration: 2.4, times: [0, 0.08, 0.86, 1], ease: "linear" }}>
        <FloatingDoorWreath />
      </motion.span>
      {/* On load, the scene comes up from the dark (CSS, so it plays before the page's JavaScript; see night.css). */}
      <span className="gc-door-veil absolute inset-0 bg-[#05080F]" />
    </span>
  );
}
