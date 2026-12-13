"use client";

import { motion, useReducedMotion } from "motion/react";

/** Gold specks that rise from the seam when the doors open. Fixed values, so server and browser agree. */
const SPECKS = Array.from({ length: 14 }, (_, i) => ({
  x: ((i * 47) % 120) - 60,
  rise: 140 + ((i * 31) % 160),
  size: 3 + (i % 3),
  delay: (i % 7) * 0.06,
}));

/**
 * Sapphire Night's door light: a soft gold glow breathing behind the seal while
 * the doors are closed; on tap it flares and gold specks rise from the seam.
 */
export function SapphireDoorsGlow({ opening }: { opening: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <motion.span
        className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(232,200,114,0.35) 0%, rgba(232,200,114,0.12) 40%, transparent 70%)" }}
        initial={false}
        animate={
          opening
            ? { opacity: [0.9, 1, 0], scale: [1, 1.8, 2.4] }
            : reduce ? { opacity: 0.8 } : { opacity: [0.55, 0.9, 0.55], scale: [0.95, 1.05, 0.95] }
        }
        transition={opening ? { duration: 1.1, ease: "easeOut" } : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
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
    </span>
  );
}
