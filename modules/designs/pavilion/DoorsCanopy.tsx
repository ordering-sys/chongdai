"use client";

import { useEffect, type CSSProperties } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { BlossomBough, BlossomBreeze } from "./art";
import { PvMotes, PvSunBloom } from "./light";
import { PvDoorGust } from "./motion";

/** The two painted boughs framing the top corners, as on the cover; kept clear of the title. */
const BOUGHS = [
  { side: "left", className: "-left-[4%] -top-[1.5%] w-[60%]", delay: 0.15, sway: 0 },
  { side: "right", className: "-right-[4%] -top-[2%] w-[55%]", delay: 0.3, sway: -2.2 },
] as const;

/**
 * Low sprigs rising from the foot of each door: the cover's boughs turned upside
 * down (a half turn), so the branch grows from the bottom corner up the frame.
 */
const SPRIGS = [
  { side: "right", className: "-left-[5%] -bottom-[1.5%] w-[38%]", delay: 0.45, sway: -1.1 },
  { side: "left", className: "-right-[5%] -bottom-[2%] w-[34%]", delay: 0.6, sway: -3.1 },
] as const;

/** Lifts the pink boughs off the blush lacquer: a rose shadow and a touch more colour. */
const BOUGH_FILTER = "drop-shadow(0 8px 10px rgba(126,44,65,0.22)) drop-shadow(0 1px 1px rgba(126,44,65,0.18)) saturate(1.18) contrast(1.06)";

/** Soft discs of out-of-focus light close to the lens, drifting slowly: the depth of a filmed shot. */
const BOKEH = [
  { left: "12%", top: "18%", size: 64, seconds: 17, delay: -3, x: "26px", y: "-34px", tint: "255,236,214" },
  { left: "72%", top: "30%", size: 48, seconds: 21, delay: -9, x: "-22px", y: "28px", tint: "255,214,222" },
  { left: "58%", top: "8%", size: 34, seconds: 15, delay: -6, x: "18px", y: "22px", tint: "255,244,224" },
  { left: "24%", top: "52%", size: 40, seconds: 23, delay: -12, x: "-16px", y: "-26px", tint: "255,222,228" },
] as const;

/**
 * Over the doors, filmed like the opening of a video: a gold lintel, the
 * cover's painted boughs in the top corners casting soft shadows, petals
 * letting go of them, a few large blurred petals right in front of the lens,
 * and a glint of light now and then. The layers shift at different depths as
 * the pointer moves (parallax).
 * On tap: warm light leaks through the seam, the boughs lift away, the doors
 * swing open on their hinges (`hinged`, in 3D) and a gust carries petals out.
 */
export function DoorsCanopy({ opening }: { opening: boolean }) {
  const reduce = useReducedMotion();
  const depth = usePointerDepth(!reduce && !opening);
  const near = { x: useTransform(depth.x, (v) => v * -18), y: useTransform(depth.y, (v) => v * -10) };
  const mid = { x: useTransform(depth.x, (v) => v * -8), y: useTransform(depth.y, (v) => v * -5) };

  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {/* Depth at the edges, as inside a doorway. */}
      <motion.span
        className="absolute inset-0 block shadow-[inset_0_0_70px_rgba(110,40,50,0.16)]"
        initial={false}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.6 }}
      />
      {/* Light through the seam: a thin bright line that widens into a warm glow as the doors swing. */}
      <motion.span
        className="absolute inset-y-0 left-1/2 block w-[3px] -translate-x-1/2 bg-[#FFF6DF]"
        initial={false}
        animate={opening ? { opacity: [0, 1, 1, 0], scaleX: [1, 2, 10, 90] } : { opacity: 0, scaleX: 1 }}
        transition={{ duration: 2, delay: 0.25, times: [0, 0.16, 0.45, 1], ease: "easeOut" }}
        style={{ boxShadow: "0 0 24px 10px rgba(255,236,200,0.85)" }}
      />
      {/* As the doors part, warm light floods the doorway, then settles onto the page. */}
      <motion.span
        className="absolute inset-0 block"
        style={{ background: "radial-gradient(70% 55% at 50% 45%, rgba(255,246,228,0.95), rgba(255,236,214,0.5) 55%, rgba(255,236,214,0) 100%)" }}
        initial={false}
        animate={opening ? { opacity: [0, 0, 0.85, 0] } : { opacity: 0 }}
        transition={{ duration: 2.3, delay: 0.25, times: [0, 0.2, 0.6, 1], ease: "easeInOut" }}
      />

      {/* Morning sun in the top corner, gold dust rising through it. */}
      <motion.span className="absolute inset-0 block" initial={false} animate={{ opacity: opening ? 0 : 0.75 }} transition={{ duration: 0.5 }}>
        <PvSunBloom x="22%" y="6%" />
        <PvMotes count={7} />
      </motion.span>

      <motion.span className="absolute inset-0 block" style={mid}>
        {BOUGHS.map((c, i) => (
          <motion.span
            key={c.side}
            className={"absolute block " + c.className}
            style={{ transformOrigin: c.side === "left" ? "0 0" : "100% 0" }}
            initial={reduce ? false : { rotate: c.side === "left" ? -24 : 24, opacity: 0 }}
            animate={opening ? { y: -80, rotate: c.side === "left" ? -30 : 30, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
            transition={
              opening
                ? { duration: 0.9, ease: [0.5, 0, 0.75, 0], delay: 0.15 + i * 0.05 }
                : { type: "spring", stiffness: 55, damping: 11, mass: 1, delay: c.delay }
            }
          >
            <span className="block" style={{ filter: BOUGH_FILTER }}>
              <BlossomBough side={c.side} className="w-full" delay={c.sway} shadow={false} blooms />
            </span>
          </motion.span>
        ))}
        {SPRIGS.map((c, i) => (
          <motion.span
            key={"low-" + c.side}
            className={"absolute block " + c.className}
            initial={reduce ? false : { y: 40, opacity: 0 }}
            animate={opening ? { y: 60, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={opening ? { duration: 0.7, ease: [0.5, 0, 0.75, 0], delay: 0.1 + i * 0.05 } : { type: "spring", stiffness: 45, damping: 12, delay: c.delay }}
          >
            <span className="block rotate-180" style={{ filter: BOUGH_FILTER.replace("0 8px", "0 -8px") }}>
              <BlossomBough side={c.side} className="w-full" delay={c.sway} shadow={false} blooms />
            </span>
          </motion.span>
        ))}
      </motion.span>

      <motion.span className="absolute inset-0" initial={false} animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.4 }}>
        {/* A soft band of light that crosses the doors every few seconds. */}
        <span className="absolute inset-0 overflow-clip">
          <span className="bp-glint absolute inset-y-0 left-0 block w-[45%] bg-[linear-gradient(100deg,transparent_0%,rgba(255,250,238,0.38)_50%,transparent_100%)]" />
        </span>
        <motion.span className="absolute inset-0 block" style={mid}>
          <BlossomBreeze count={9} direction="down" />
        </motion.span>
        {/* Out of focus, right in front of the lens. */}
        <motion.span className="absolute inset-0 block overflow-clip" style={near}>
          {BOKEH.map((b, i) => (
            <span
              key={i}
              className="bp-bokeh absolute block rounded-full"
              style={
                {
                  left: b.left,
                  top: b.top,
                  width: b.size,
                  height: b.size,
                  background: `radial-gradient(circle, rgba(${b.tint},0.55) 0%, rgba(${b.tint},0.28) 55%, rgba(${b.tint},0) 72%)`,
                  boxShadow: `inset 0 0 0 1px rgba(${b.tint},0.35)`,
                  animationDuration: `${b.seconds}s`,
                  animationDelay: `${b.delay}s`,
                  "--bp-x": b.x,
                  "--bp-y": b.y,
                } as CSSProperties
              }
            />
          ))}
        </motion.span>
      </motion.span>

      {opening && <PvDoorGust />}
    </span>
  );
}

/**
 * Where the pointer is over the screen, -1 to 1 on each axis, eased by a spring,
 * so near layers can move more than far ones. Still on touch screens (no hover)
 * and when `on` is false.
 */
function usePointerDepth(on: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 40, damping: 18 });
  const y = useSpring(rawY, { stiffness: 40, damping: 18 });
  useEffect(() => {
    if (!on || !window.matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [on, rawX, rawY]);
  return { x, y };
}
