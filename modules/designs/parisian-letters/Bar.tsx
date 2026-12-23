"use client";

import { motion } from "motion/react";
import { useContent } from "@/lib/i18n";
import { guestContent } from "@/modules/guest/content";
import type { GuestBarProps } from "../types";
import "./Controls.css";
import { PlEnclosureIcon, PlMusicMark, PlNibIcon } from "./icons";

/**
 * Parisian Letters' bottom bar: a strip of deep-blue leather, like the edge of a
 * writing case. The reply is an ivory card on it; the gift stands beside it in words.
 */
export function ParisianLettersBar({ onRsvp, onGift }: GuestBarProps) {
  const c = useContent(guestContent);
  return (
    <div className="flex gap-2 bg-[#294B6B] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[inset_0_1px_0_#20364C,inset_0_4px_0_#294B6B,inset_0_5px_0_rgba(251,248,241,0.3),0_-8px_20px_-8px_rgba(32,54,76,0.45)]">
      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        onClick={onRsvp}
        className="flex min-h-12 min-w-0 flex-[1.6] cursor-pointer items-center justify-center gap-2.5 rounded-[4px] bg-[#FBF8F1] px-3 text-[15.5px] font-semibold whitespace-nowrap text-[#20364C] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF8F1]"
      >
        <PlNibIcon size={21} />
        {c.rsvp}
      </motion.button>
      {onGift && (
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onGift}
          className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-[4px] px-3 text-[15.5px] font-semibold whitespace-nowrap text-[#FBF8F1] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FBF8F1]"
        >
          <PlEnclosureIcon size={21} />
          {c.gift}
        </motion.button>
      )}
    </div>
  );
}

/** The mark on the enamel music button (its medallion is Controls.css). */
export function ParisianLettersMusicIcon({ playing }: { playing: boolean }) {
  return <PlMusicMark playing={playing} />;
}
