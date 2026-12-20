"use client";

import Image from "next/image";
import { useContext } from "react";
import { motion } from "motion/react";
import { usePavilionReducedMotion } from "./usePavilionMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { BlossomBough, BlossomBreeze } from "./art";
import { PAVILION_COVER_PLATE, PavilionCanvaCover } from "./Cover";
import { PvGlow, PvHaze, PvMotes, PvSunBloom } from "./light";

/**
 * The guest page's cover as a living painting. The Canva artwork is split into
 * layers: the painting with its top boughs lifted out (`cover-plate.jpg`), light
 * and haze in its sky, the boughs laid back exactly where they were painted
 * (pieces cut from the same artwork at x 0 and x 575 of 1080) so they can sway
 * from the pillars, warm light in the pavilion with gold dust rising, and petals
 * letting go of the boughs. At rest it is the painting; in motion it breathes.
 *
 * When the doors open, the shot starts close on the pavilion and slowly pulls
 * back (an establishing shot) while the lines come in one after another.
 */
export function PvLivingCover({ groomEn, brideEn, groomKm, brideKm, eventDate }: { groomEn: string; brideEn: string; groomKm?: string; brideKm?: string; eventDate?: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduce = usePavilionReducedMotion();
  return (
    <div className="@container relative aspect-[9/16] w-full overflow-clip">
      <motion.div
        aria-hidden
        className="absolute inset-0 will-change-transform"
        style={{ transformOrigin: "50% 84%" }}
        initial={false}
        animate={opened || reduce ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0.74 }}
        transition={reduce ? { duration: 0 } : { duration: 1.95, ease: "easeOut", delay: 1 }}
      >
        <Image src={PAVILION_COVER_PLATE} alt="" fill priority sizes="(max-width: 480px) 100vw, 480px" className="object-cover" />
        {/* Sky: the sun behind the ring, haze drifting under it. */}
        <PvSunBloom x="50%" y="12%" className="[mask-image:linear-gradient(to_bottom,black_45%,transparent_70%)]" />
        <PvHaze className="bottom-[60%]" />
        {/* The pavilion: warm light under its roof, gold dust rising in it. */}
        <PvGlow x="49%" y="86%" size="34%" />
        <PvMotes count={12} className="top-[58%]" />
        {/* The painted boughs, exactly where the painting has them, swaying from the pillars. */}
        <BlossomBough side="left" shadow={false} className="absolute top-0 left-0 w-[50.463%]" delay={-1} />
        <BlossomBough side="right" shadow={false} className="absolute top-0 left-[53.241%] w-[46.759%]" delay={-3.2} />
        <BlossomBreeze count={9} direction="down" />
      </motion.div>
      <div className="absolute inset-0">
        <PavilionCanvaCover art={false} groomEn={groomEn} brideEn={brideEn} groomKm={groomKm} brideKm={brideKm} eventDate={eventDate} scrollHint className={opened ? "bp-cover-in" : "bp-cover-wait"} />
      </div>
    </div>
  );
}
