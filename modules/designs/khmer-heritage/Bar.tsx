"use client";

import { motion } from "motion/react";
import { useContent } from "@/lib/i18n";
import { guestContent } from "@/modules/guest/content";
import type { GuestBarProps } from "../types";
import "./Controls.css";
import "./theme.css";
import { Crest } from "./art";
import { KhGiftIcon, KhLetterIcon, KhMusicMark } from "./icons";
import { KH } from "./palette";

/**
 * Khmer Heritage's bottom bar: a strip of silk-cream paper under a carved teak
 * rail with a gold fillet and the small gilded crest at its centre. The reply is
 * the one strong emerald button; the gift a quiet parchment one edged in gold.
 */
export function KhmerHeritageBar({ onRsvp, onGift }: GuestBarProps) {
  const c = useContent(guestContent);
  return (
    <div className="relative">
      <span aria-hidden className="absolute inset-x-0 -top-[5px] h-[5px]" style={{ backgroundColor: KH.rosewood, backgroundImage: `linear-gradient(180deg, ${KH.champagne} 0 1px, transparent 1px calc(100% - 1px), rgba(210,180,119,0.6) calc(100% - 1px))` }} />
      <Crest className="absolute -top-[15px] left-1/2 w-[13px] -translate-x-1/2 drop-shadow-[0_1px_2px_rgba(48,37,28,0.4)]" />
      <div className="flex gap-2.5 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-12px_26px_-14px_rgba(48,37,28,0.4)]" style={{ background: KH.silk }}>
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onRsvp}
          className="flex min-h-[50px] flex-[2] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[15px] font-semibold whitespace-nowrap text-white min-[360px]:gap-2 min-[360px]:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174E40]"
          style={{ background: `linear-gradient(165deg, ${KH.antique}, ${KH.emerald})`, boxShadow: `0 8px 18px -10px rgba(16,46,39,0.75), inset 0 0 0 1px ${KH.champagne}8C, inset 0 1px 0 rgba(229,208,154,0.4)` }}
        >
          <KhLetterIcon size={19} />
          {c.rsvp}
        </motion.button>
        {onGift && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onGift}
            className="flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border bg-[#F7EEDB] px-3 text-[15px] font-semibold whitespace-nowrap min-[360px]:gap-2 min-[360px]:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174E40]"
            style={{ borderColor: KH.gold, color: KH.emerald }}
          >
            <span style={{ color: KH.goldInk }}><KhGiftIcon size={19} /></span>
            {c.gift}
          </motion.button>
        )}
      </div>
    </div>
  );
}

/** The music medallion's mark (the medallion itself is drawn in Controls.css). */
export function KhmerHeritageMusicIcon({ playing }: { playing: boolean }) {
  return <KhMusicMark playing={playing} />;
}
