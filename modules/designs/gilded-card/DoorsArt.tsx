"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { DoorSide } from "../types";
import { CarvedDoorLeaf, FloatingDoorWreath } from "./carving";
import { DoorPull } from "./tie";
import "./night.css";

/** The doors start to swing at 0.6 s and are gone by 3.6 s (Doors.tsx `opening`); the light here follows them. */
const SWING = { start: 0.6, length: 3 } as const;

/**
 * Gilded Card's doors, moving like a film: before the tap a band of light glides
 * slowly across the doors and light runs round the wreath's gold arch; the ring
 * pulls are tied together with silk (./tie). On the tap, once the ribbon lets go,
 * the pulls swing, and as each door turns on its
 * hinge it is lit like a real one: a glint of lamplight runs across it as it
 * starts to move, then it falls into shadow as it turns away from the light.
 * Still with reduced motion.
 */
export function GildedDoorPanel({ side, accent, opening }: { side: DoorSide; accent: string; opening: boolean }) {
  const reduce = useReducedMotion();
  const left = side === "left";
  return (
    <span className={left ? "absolute inset-y-1 right-0 left-1" : "absolute inset-y-1 right-1 left-0"}>
      <CarvedDoorLeaf side={side} accent={accent} glow leaving={opening && !reduce} />
      <DoorPull side={side} motion={opening && !reduce ? "swing" : "still"} />

      {!reduce && (
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* A slow band of light gliding across the gilding while the doors wait, as if a lamp passed by. */}
          <motion.span className="absolute inset-0 mix-blend-screen" initial={false} animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.4 }}>
            <motion.span
              className="absolute inset-y-0 -left-full w-full -skew-x-12"
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,232,180,0.16) 45%, rgba(255,245,215,0.28) 50%, rgba(255,232,180,0.16) 55%, transparent)" }}
              animate={{ x: ["0%", "300%"] }}
              transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.5, delay: left ? 2.6 : 3.1 }}
            />
          </motion.span>

          {/* On the tap: a glint of lamplight sweeps across the leaf, from the seam to the hinge, as it starts to turn… */}
          <motion.span
            className="absolute inset-y-0 w-[70%] mix-blend-screen"
            style={{
              [left ? "right" : "left"]: 0,
              background: `linear-gradient(${left ? "270deg" : "90deg"}, transparent, rgba(255,240,205,0.45) 40%, rgba(255,250,235,0.7) 50%, rgba(255,240,205,0.45) 60%, transparent)`,
            }}
            initial={false}
            animate={opening ? { x: left ? ["40%", "-160%"] : ["-40%", "160%"], opacity: [0, 1, 0] } : { opacity: 0 }}
            transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1], delay: SWING.start - 0.1 }}
          />
          {/* …then it falls into shadow as it turns away from the light, darkest at its far edge. */}
          <motion.span
            className="absolute inset-0"
            style={{ background: `linear-gradient(${left ? "90deg" : "270deg"}, rgba(3,6,14,0.55), rgba(3,6,14,0.92))` }}
            initial={false}
            animate={opening ? { opacity: [0, 0.08, 0.85] } : { opacity: 0 }}
            transition={{ duration: SWING.length, delay: SWING.start, times: [0, 0.16, 1], ease: "easeIn" }}
          />
        </span>
      )}

    </span>
  );
}

/** Specks of dust drifting in the lamplight (fixed, so the server and the browser draw the same). */
const MOTES = [
  { left: "18%", top: "22%", size: 2, duration: 9, delay: 0 },
  { left: "31%", top: "48%", size: 1.5, duration: 11, delay: 2.5 },
  { left: "44%", top: "15%", size: 2.5, duration: 10, delay: 5 },
  { left: "58%", top: "36%", size: 1.5, duration: 12, delay: 1.2 },
  { left: "69%", top: "18%", size: 2, duration: 9.5, delay: 3.8 },
  { left: "80%", top: "44%", size: 1.5, duration: 10.5, delay: 6.2 },
  { left: "26%", top: "70%", size: 2, duration: 11.5, delay: 4.4 },
  { left: "73%", top: "66%", size: 2, duration: 10, delay: 7.5 },
] as const;

/**
 * Over the doors. While they wait: warm light from the room beyond seeps
 * through the gap at the seam and pools on the floor under them, breathing
 * slowly; an oil lamp above flickers very gently; dust drifts in its light.
 * On the tap, a thread of light opens along the seam and blooms outwards, the
 * moment before the doors swing (they start at 0.6 s).
 */
export function GildedDoorsLight({ opening }: { opening: boolean }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const breathe = { duration: 4.5, ease: "easeInOut", repeat: Infinity } as const;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-10 flex justify-center">
      <motion.span className="absolute inset-0" initial={false} animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.6 }}>
        {/* The lamp above: a warm light that flickers a little, as a flame does. */}
        <motion.span
          className="absolute inset-0 mix-blend-screen"
          style={{ background: "radial-gradient(ellipse 85% 38% at 50% 0%, rgba(255,214,150,0.22), transparent 70%)" }}
          animate={{ opacity: [0.7, 0.95, 0.75, 1, 0.8, 0.92, 0.7] }}
          transition={{ duration: 3.8, ease: "easeInOut", repeat: Infinity }}
        />
        {/* Light from the room beyond, through the gap either side of the seam strip. */}
        <motion.span
          className="absolute inset-y-[2%] left-1/2 w-7 -translate-x-1/2 blur-[3px] mix-blend-screen"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,206,130,0.5) 35%, rgba(255,236,190,0.15) 50%, rgba(255,206,130,0.5) 65%, transparent)" }}
          animate={{ opacity: [0.45, 0.95, 0.45] }}
          transition={breathe}
        />
        {/* …and pooling on the floor under the doors. */}
        <motion.span
          className="absolute bottom-0 left-1/2 h-[16%] w-[80%] -translate-x-1/2 mix-blend-screen"
          style={{ background: "radial-gradient(ellipse 50% 60% at 50% 100%, rgba(255,206,130,0.4), transparent 70%)" }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={breathe}
        />
        {/* Dust in the light. */}
        {MOTES.map((m, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{ left: m.left, top: m.top, width: m.size, height: m.size, background: "#FFE9B8", boxShadow: "0 0 4px rgba(255,233,184,0.9)" }}
            animate={{ y: [0, -36], x: [0, i % 2 ? 8 : -8], opacity: [0, 0.85, 0] }}
            transition={{ duration: m.duration, ease: "easeInOut", repeat: Infinity, delay: m.delay }}
          />
        ))}
      </motion.span>
      <motion.span
        className="h-full w-[3px]"
        style={{ background: "linear-gradient(180deg, transparent, #FFF3D0 20%, #FFFFFF 50%, #FFF3D0 80%, transparent)", boxShadow: "0 0 18px 6px rgba(255,236,190,0.75)" }}
        initial={false}
        animate={opening ? { opacity: [0, 1, 1, 0], scaleY: [0, 1, 1, 1], scaleX: [1, 1, 8, 30] } : { opacity: 0, scaleY: 0, scaleX: 1 }}
        transition={{ duration: 1.8, times: [0, 0.3, 0.55, 1], ease: "easeInOut" }}
      />

      {/* As the doors part, rays of light open out from the room beyond, widening and turning slowly. */}
      {/* Soft-edged rays (each fades out along its width), blurred a little, so they read as light, not stripes. */}
      <motion.span
        className="absolute top-[38%] left-1/2 size-[170%] -translate-x-1/2 -translate-y-1/2 blur-[2px] mix-blend-screen [mask-image:radial-gradient(circle,black_6%,transparent_55%)]"
        style={{ background: "repeating-conic-gradient(from 0deg, rgba(255,226,170,0) 0deg, rgba(255,232,185,0.5) 2.5deg, rgba(255,226,170,0) 5deg, transparent 5deg 13deg)" }}
        initial={false}
        animate={opening ? { opacity: [0, 0.8, 0.5, 0], scale: [0.35, 1, 1.25, 1.45], rotate: [0, 6, 12, 16] } : { opacity: 0, scale: 0.35, rotate: 0 }}
        transition={{ duration: 3, delay: SWING.start, times: [0, 0.3, 0.7, 1], ease: "easeOut" }}
      />
      {/* The camera pushes through the doorway: the edges close in like an iris, then open onto the scene beyond. */}
      <motion.span
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 42%, transparent 35%, rgba(4,7,15,0.9) 100%)" }}
        initial={false}
        animate={opening ? { opacity: [0, 0.85, 0], scale: [1.3, 1, 1.6] } : { opacity: 0, scale: 1.3 }}
        transition={{ duration: 3.4, delay: 0.5, times: [0, 0.55, 1], ease: "easeInOut" }}
      />
      {/* The wreath holds still while the doors swing away behind it (it takes over from their halves on the tap),
          then dissolves into the opening's own wreath, in the same place, under the last bloom of light. */}
      <motion.span
        className="absolute inset-0"
        initial={false}
        animate={opening ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 3.6, times: [0, 0.1, 0.8, 1], ease: "easeInOut" }}
      >
        <FloatingDoorWreath />
      </motion.span>
      {/* Rumdul petals shaken loose from the wreath, falling and drifting towards the viewer as the doors swing. */}
      {PETALS.map(([x, y, size, dx, dy, turn, delay, duration], i) => (
        <motion.span
          key={i}
          className="absolute rounded-[70%_30%_70%_30%] shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
          style={{ left: `${x}%`, top: `${y}%`, width: size, height: size * 0.7, background: "linear-gradient(135deg, #FFF8E4, #EAD9A8 70%, #CDBB84)" }}
          initial={false}
          animate={opening ? { opacity: [0, 1, 1, 0], x: [0, dx * 0.4, dx], y: [0, dy * 0.45, dy], rotate: [0, turn], scale: [0.6, 1.1, 1.6] } : { opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.6 }}
          transition={{ duration, delay, ease: [0.3, 0, 0.6, 1], opacity: { duration, delay, times: [0, 0.12, 0.75, 1] } }}
        />
      ))}
      {/* The last moment: a warm bloom of light, as the camera comes out into the scene beyond. */}
      <motion.span
        className="absolute inset-0 mix-blend-screen"
        style={{ background: "radial-gradient(ellipse 60% 45% at 50% 38%, rgba(255,240,210,0.85), rgba(255,220,170,0.25) 45%, transparent 75%)" }}
        initial={false}
        animate={opening ? { opacity: [0, 0, 0.9, 0] } : { opacity: 0 }}
        transition={{ duration: 3.9, times: [0, 0.5, 0.74, 1], ease: "easeInOut" }}
      />

      {/* On load, the scene fades up from black (CSS, so it plays before the page's JavaScript; see night.css). */}
      <span className="gc-door-veil absolute inset-0 bg-[#05080F]" />
    </span>
  );
}

/**
 * Rumdul petals that fall from the wreath on the tap (fixed, so the server and the browser draw the same):
 * x %, y % (where it starts, in the flowers), size px, drift x px, fall px, turn deg, delay s, duration s.
 */
const PETALS: [number, number, number, number, number, number, number, number][] = [
  [14, 16, 10, -40, 420, 320, 0.55, 2.7],
  [24, 9, 8, 30, 480, 260, 0.75, 2.6],
  [36, 7, 11, -20, 520, 400, 0.6, 2.8],
  [62, 8, 9, 50, 470, 300, 0.7, 2.7],
  [76, 12, 12, 60, 430, 380, 0.58, 2.8],
  [86, 22, 8, 40, 400, 240, 0.85, 2.5],
  [11, 34, 9, -60, 360, 280, 0.8, 2.6],
  [88, 38, 10, 70, 360, 340, 0.65, 2.7],
  [16, 48, 7, -30, 300, 200, 1, 2.4],
  [84, 52, 9, 40, 300, 260, 0.95, 2.4],
  [30, 20, 7, -70, 440, 220, 1.1, 2.5],
  [70, 24, 8, -50, 440, 300, 1.05, 2.5],
  [46, 12, 6, 20, 500, 180, 1.2, 2.4],
  [56, 30, 7, -20, 420, 240, 1.15, 2.4],
];
