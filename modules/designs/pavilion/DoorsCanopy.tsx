"use client";

import { motion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { BlossomCanopy } from "./art";

/** Blossom canopy over the door frame; lifts away as the doors open. */
export function DoorsCanopy({ opening }: { opening: boolean }) {
  return (
    <motion.span
      className="absolute inset-x-0 top-0 block h-[150px]"
      initial={false}
      animate={opening ? { opacity: 0, y: -40 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <BlossomCanopy className="size-full" />
    </motion.span>
  );
}
