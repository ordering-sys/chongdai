"use client";

import { motion } from "motion/react";
import { useContent } from "@/lib/i18n";
import { guestContent } from "@/modules/guest/content";
import type { GuestBarProps } from "../types";
import "./Controls.css";
import { OvGiftIcon, OvLetterIcon } from "./icons";
import { OV } from "./palette";

/**
 * Ocean Vows' bottom bar: a strip of pearl paper whose top edge rises in one
 * soft tide curve, the reply as the one strong lagoon button and the gift as a
 * quiet pearl one with a champagne edge, both with the design's own icons.
 */
export function OceanBar({ onRsvp, onGift }: GuestBarProps) {
  const c = useContent(guestContent);
  return (
    <div className="relative">
      {/* The tide curve along the top edge, with a fine champagne line on it. */}
      <svg aria-hidden viewBox="0 0 480 18" preserveAspectRatio="none" className="absolute inset-x-0 -top-[17px] h-[18px] w-full">
        <path d="M0 18 V 10 C 80 2, 160 2, 240 9 S 400 16, 480 6 V 18 Z" fill={OV.pearl} />
        <path d="M0 10 C 80 2, 160 2, 240 9 S 400 16, 480 6" fill="none" stroke={OV.champagne} strokeOpacity="0.7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flex gap-2.5 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-10px_24px_-14px_rgba(18,63,75,0.35)]" style={{ background: OV.pearl }}>
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onRsvp}
          className="flex min-h-[50px] flex-[2] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[15px] font-semibold whitespace-nowrap text-white min-[360px]:gap-2 min-[360px]:px-4 shadow-[0_8px_18px_-10px_rgba(18,63,75,0.7),inset_0_1px_0_rgba(255,255,255,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C80]"
          style={{ background: `linear-gradient(160deg, ${OV.lagoon}, ${OV.deep})` }}
        >
          <OvLetterIcon size={19} />
          {c.rsvp}
        </motion.button>
        {onGift && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onGift}
            className="flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border bg-white px-3 text-[15px] font-semibold whitespace-nowrap min-[360px]:gap-2 min-[360px]:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C80]"
            style={{ borderColor: OV.champagne, color: OV.deep }}
          >
            <span style={{ color: OV.champagneInk }}><OvGiftIcon size={19} /></span>
            {c.gift}
          </motion.button>
        )}
      </div>
    </div>
  );
}
