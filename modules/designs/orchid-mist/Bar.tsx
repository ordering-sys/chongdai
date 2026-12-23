"use client";

import { motion } from "motion/react";
import { useContent } from "@/lib/i18n";
import { guestContent } from "@/modules/guest/content";
import type { GuestBarProps } from "../types";
import "./Controls.css";
import "./theme.css";
import { OmBookIcon, OmGiftIcon, OmMusicMark } from "./icons";

/**
 * Orchid Mist's bottom bar: a slip of vellum floating over the garden, clear of
 * the screen's edges. The reply is the one strong button; the gift stands beside
 * it as plain words on the vellum.
 */
export function OrchidMistBar({ onRsvp, onGift }: GuestBarProps) {
  const c = useContent(guestContent);
  return (
    <div className="px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex gap-1.5 rounded-full bg-[#FCFCF8]/94 p-1.5 shadow-[0_10px_28px_-8px_rgba(28,53,43,0.45),0_0_0_1px_rgba(78,113,93,0.16)] backdrop-blur-md">
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onRsvp}
          className="flex min-h-12 min-w-0 flex-[1.6] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#365B46] px-3 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#244936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#365B46]"
        >
          <OmBookIcon size={21} />
          {c.rsvp}
        </motion.button>
        {onGift && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={onGift}
            className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3 text-[15px] font-semibold whitespace-nowrap text-[#244936] transition-colors hover:bg-[#E7EEEA] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#365B46]"
          >
            <OmGiftIcon size={21} />
            {c.gift}
          </motion.button>
        )}
      </div>
    </div>
  );
}

/** The music medallion's mark (the glass itself is drawn in Controls.css). */
export function OrchidMistMusicIcon({ playing }: { playing: boolean }) {
  return <OmMusicMark playing={playing} />;
}
