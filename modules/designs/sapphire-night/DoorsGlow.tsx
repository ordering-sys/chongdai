"use client";
/* eslint-disable @next/next/no-img-element -- flower cut-outs */

import { motion, useReducedMotion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { SAPPHIRE } from "./art";
import { SnCrown, SnMedallion } from "./ornaments";

/** This design's own flower, the blue water lily (ព្រលឹត), and its petals: photographs, source in ./README.md. */
const LILY = (["lily", "lily-petal-1", "lily-petal-2", "lily-petal-3"] as const).map((n) => SAPPHIRE.art(n));

/**
 * Lilies and petals drifting down both edges of the closed doors, in front of
 * the plaque's frame but clear of its words. Fixed values, so server and browser agree.
 */
const FALLING = Array.from({ length: 8 }, (_, i) => {
  const right = i % 2 === 1;
  const flower = i === 0 || i === 5; // one on each side
  const seconds = right ? 25 : 21; // one speed per side, so they never bunch up
  return {
    src: LILY[flower ? 0 : 1 + (i % 3)],
    side: { [right ? "right" : "left"]: `${(i * 3) % 8}%` },
    width: flower ? 46 : 16 + (i % 3) * 4,
    duration: `${seconds}s`,
    delay: `${(-seconds * ((i * 3) % 8)) / 8}s`,
    drift: `${(right ? -1 : 1) * (6 + (i % 3) * 7)}px`,
    turn: `${(right ? -1 : 1) * (flower ? 70 : 170 + i * 20)}deg`,
  };
});

/** Lilies blown outward from the centre as the doors part. */
const PETALS = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 + 0.3;
  return { x: Math.round(Math.cos(a) * (150 + (i % 3) * 40)), y: Math.round(Math.sin(a) * (180 + (i % 4) * 30)), spin: (i % 2 ? 1 : -1) * (120 + i * 25), delay: (i % 5) * 0.04 };
});

/** Gold specks that rise from the seam when the doors open. Fixed values, so server and browser agree. */
const SPECKS = Array.from({ length: 14 }, (_, i) => ({
  x: ((i * 47) % 120) - 60,
  rise: 140 + ((i * 31) % 160),
  size: 3 + (i % 3),
  delay: (i % 7) * 0.06,
}));

/**
 * What stands on Sapphire Night's doors: a navy lacquer plaque in a gold frame,
 * crowned by the design's gold crown and closed by its medallion, tall enough that they never touch
 * the words. Blue water lilies drift past; on tap they part, light comes through
 * the seam and flowers and gold specks fly out.
 */
export function SapphireDoorsGlow({ opening }: { opening: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* The plaque hides the seam behind the words and lifts away as the doors part. */}
      <motion.span
        className="absolute top-1/2 left-1/2 h-[min(440px,78dvh)] w-[88%] max-w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-[14px] border-[3px] border-transparent"
        style={{
          // A bevelled gold frame: light from the top left, as on the crests.
          background: `linear-gradient(180deg, #14294C, ${SAPPHIRE.navy} 60%, #0A172D) padding-box, linear-gradient(145deg, #FBE9B0 0%, #C9A24B 22%, #8A6420 48%, #E8C872 70%, #9A7228 100%) border-box`,
          boxShadow: "0 2px 4px rgba(0,0,0,0.5), 0 26px 50px -10px rgba(0,0,0,0.65)",
        }}
        initial={false}
        animate={opening ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
      >
        {/* The frame's inner edge: a cut line with its shadow. */}
        <span className="absolute inset-0 rounded-[11px] shadow-[inset_0_2px_5px_rgba(0,0,0,0.65),inset_0_-1px_0_rgba(232,200,114,0.25)]" />
        <span className="absolute inset-[9px] rounded-[6px] border border-gold/45" />
        {/* The crown stands on the frame's top edge, its foot a little over the gold; the medallion's rosette sits on the bottom edge. */}
        {(["top", "bottom"] as const).map((pos) => (
          <motion.span
            key={pos}
            className={"absolute left-1/2 z-10 w-[108%] -translate-x-1/2 " + (pos === "top" ? "bottom-[calc(100%-12px)]" : "top-[calc(100%-22px)]")}
            initial={reduce ? false : { y: pos === "top" ? -26 : 26 }}
            animate={opening ? { opacity: 0, y: pos === "top" ? -70 : 70 } : { opacity: 1, y: 0 }}
            transition={opening ? { duration: 0.5, ease: "easeIn" } : { duration: 1.2, ease: EASE }}
          >
            {pos === "top" ? <SnCrown className="block w-full" /> : <SnMedallion className="block w-full" />}
          </motion.span>
        ))}
      </motion.span>

      {/* Plain CSS motion (`notice-falling` in app/globals.css), hidden for "reduce motion". */}
      <motion.span className="absolute inset-0" initial={false} animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.3 }}>
        {FALLING.map((p, i) => (
          <img
            key={i} src={p.src} alt="" draggable={false} className="notice-falling absolute top-0 max-w-none"
            style={{ ...p.side, width: p.width, animationDuration: p.duration, animationDelay: p.delay, "--drift": p.drift, "--turn": p.turn } as React.CSSProperties}
          />
        ))}
      </motion.span>

      {/* Light behind the seal, only as the doors open. */}
      {opening && !reduce && (
        <motion.span
          className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(232,200,114,0.35) 0%, rgba(232,200,114,0.12) 40%, transparent 70%)" }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 1, 0], scale: [0.8, 1.8, 2.4] }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      )}
      {opening && !reduce &&
        SPECKS.map((s, i) => (
          <motion.span
            key={i}
            className="absolute top-1/2 left-1/2 rounded-full"
            style={{ width: s.size, height: s.size, background: "#FFE6A3", boxShadow: "0 0 8px 2px rgba(232,200,114,0.7)" }}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], x: s.x, y: -s.rise }}
            transition={{ duration: 1.3, delay: s.delay, ease: "easeOut" }}
          />
        ))}
      {opening && !reduce && (
        <>
          {/* A beam of light bursts through the seam and widens as the doors part. */}
          <motion.span
            className="absolute inset-y-0 left-1/2 w-24 -translate-x-1/2"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,230,163,0.85) 50%, transparent)" }}
            initial={{ opacity: 0, scaleX: 0.05 }}
            animate={{ opacity: [0, 1, 0], scaleX: [0.05, 1.4, 4] }}
            transition={{ duration: 0.95, ease: "easeOut" }}
          />
          {/* Slow golden rays turning behind the seal. */}
          <motion.span
            className="absolute top-1/2 left-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: "repeating-conic-gradient(from 0deg, rgba(255,226,160,0.32) 0deg 6deg, transparent 6deg 20deg)",
              maskImage: "radial-gradient(circle, black 10%, transparent 65%)",
              WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 65%)",
            }}
            initial={{ opacity: 0, rotate: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 0], rotate: 40, scale: 1.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
          {/* Two gold rings ripple out from the seal. */}
          {[0, 0.18].map((d) => (
            <motion.span
              key={d}
              className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold-light"
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: [0, 0.9, 0], scale: [1, 3.2, 5] }}
              transition={{ duration: 0.85, delay: d, ease: "easeOut" }}
            />
          ))}
          {/* Lilies thrown outward, turning as they go. */}
          {PETALS.map((p, i) => (
            <motion.span
              key={i}
              className="absolute top-1/2 left-1/2 -mt-2.5 -ml-2.5"
              initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.4 }}
              animate={{ opacity: [0, 1, 0], x: p.x, y: p.y, rotate: p.spin, scale: [0.4, 1.1, 0.8] }}
              transition={{ duration: 0.95, delay: p.delay, ease: "easeOut" }}
            >
              <img src={LILY[i % 4]} alt="" className="max-w-none" style={{ width: i % 4 === 0 ? 52 : 20 }} />
            </motion.span>
          ))}
        </>
      )}
    </span>
  );
}
