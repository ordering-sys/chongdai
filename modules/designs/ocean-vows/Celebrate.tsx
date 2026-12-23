"use client";

import { motion } from "motion/react";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { OvGiftIcon, OvLetterIcon } from "./icons";
import { OV } from "./palette";

/**
 * Chapters 10 and 11, Celebrate With Us and With Love: the reply and the gift,
 * offered once more at the end of the story, opening the same sheets as the bar.
 * One strong button (the reply, in lagoon) and a quiet one for the gift.
 */
export function OvCelebrate({ hasGift }: { hasGift: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center" style={{ color: OV.deep }}>
      <p lang="km" className="max-w-[300px] text-[14.5px] leading-[1.9]">សូមជួយប្រាប់យើងថា លោកអ្នកអាចចូលរួមបានឬទេ ដើម្បីយើងរៀបចំកន្លែងស្វាគមន៍។</p>
      <p lang="en" className="max-w-[300px] font-serif text-[17px] leading-relaxed italic">Kindly let us know if you can join us, so we can welcome you properly.</p>
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => openGuestSheet("rsvp")}
        className="mt-3 flex min-h-[52px] w-full max-w-[300px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(18,63,75,0.65),inset_0_1px_0_rgba(255,255,255,0.25)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#247C80]"
        style={{ background: `linear-gradient(160deg, ${OV.lagoon}, ${OV.deep})` }}
      >
        <OvLetterIcon size={19} />
        <span lang="km" className="leading-[1.7]">ឆ្លើយតបការអញ្ជើញ</span>
        <span lang="en">Reply to the invitation</span>
      </motion.button>
      {hasGift && (
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => openGuestSheet("gift")}
          className="flex min-h-12 w-full max-w-[300px] cursor-pointer items-center justify-center gap-2.5 rounded-full border bg-[#FCFBF7]/80 px-6 text-[14.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#247C80]"
          style={{ borderColor: OV.champagne, color: OV.deep }}
        >
          <span style={{ color: OV.champagneInk }}><OvGiftIcon size={19} /></span>
          <span lang="km" className="leading-[1.7]">ផ្ញើចំណងដៃ</span>
          <span lang="en">Send a gift</span>
        </motion.button>
      )}
    </div>
  );
}
