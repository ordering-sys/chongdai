"use client";

import { useContext, type ReactNode } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { GLIDE } from "./palette";

/** A card turned face up as it is reached: half a turn about its upright, once. */
export function TurnOver({ children, className }: { children: ReactNode; className?: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1300 }}
      initial={{ rotateY: -82, opacity: 0 }}
      whileInView={opened ? { rotateY: 0, opacity: 1 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduced ? { duration: 0 } : { duration: 0.95, ease: GLIDE, opacity: { duration: 0.2 } }}
    >
      {children}
    </motion.div>
  );
}
