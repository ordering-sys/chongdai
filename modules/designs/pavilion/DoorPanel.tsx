"use client";

import { motion } from "motion/react";
import type { DoorSide } from "../types";

/**
 * One carved door (the manifest's `doors.Panel`). The doors are hinged, so it
 * also draws what a real door shows as it swings: its edge, a slab of lacquer
 * with a gold inlay turned at 90° along the seam (the door's thickness), and
 * the shade that falls on its face as it turns away from the light.
 */
export function PavilionDoorPanel({ side, opening }: { side: DoorSide; opening: boolean }) {
  const left = side === "left";
  return (
    <>
      {/* Carved door photo (generated in Canva), split at its seam into two halves. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/templates/pavilion/door-${side}.webp`}
        alt=""
        draggable={false}
        decoding="async"
        className="absolute inset-0 size-full object-cover select-none"
        style={{ objectPosition: left ? "100% 50%" : "0% 50%" }}
      />
      {/* The door's thickness, on its seam side, facing back into the room. */}
      <span
        aria-hidden
        className="absolute inset-y-0 block w-[18px]"
        style={{
          [left ? "right" : "left"]: 0,
          transformOrigin: left ? "100% 50%" : "0% 50%",
          transform: `rotateY(${left ? 90 : -90}deg)`,
          background: "linear-gradient(90deg, #D9BBAF 0%, #F3E2DA 40%, #C8A45C 46%, #F2DFAE 50%, #C8A45C 54%, #F3E2DA 60%, #CFAFA3 100%)",
        }}
      />
      {/* Shade on the face as the door turns away from the light. */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 block"
        style={{ background: `linear-gradient(${left ? 90 : 270}deg, rgba(74,24,32,0.15), rgba(74,24,32,0.45))` }}
        initial={false}
        animate={{ opacity: opening ? 1 : 0 }}
        transition={{ duration: 1.1, delay: 0.4, ease: [0.6, 0, 0.2, 1] }}
      />
    </>
  );
}
