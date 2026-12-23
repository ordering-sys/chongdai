"use client";

import { motion } from "motion/react";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { PAPER, SilkBand } from "./art";
import { KhGiftIcon, KhLetterIcon } from "./icons";
import { KH } from "./palette";

/** Faint ruled lines, as on the pages of a guest book. */
const RULES = {
  backgroundImage: `repeating-linear-gradient(180deg, transparent 0 27px, ${KH.gold}55 27px 28px)`,
};

/**
 * Chapter 10, Kindly Reply: a page of the family's guest book, bound in emerald
 * silk, with ruled lines waiting for a name. Its one strong button opens the
 * same reply sheet as the bar (the shared RSVP form and its limits).
 */
export function KhReply() {
  return (
    <div className="relative mx-auto max-w-[360px] py-8 pr-6 pl-10 shadow-[0_24px_48px_-24px_rgba(48,37,28,0.5),0_0_0_1px_rgba(180,147,81,0.28)]" style={PAPER}>
      <SilkBand vertical className="absolute inset-y-0 left-0 w-[18px]" />
      {/* The gutter's shadow beside the binding. */}
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-[18px] w-6 bg-linear-to-r from-[#30251C]/12 to-transparent" />
      <div className="relative flex flex-col items-center text-center" style={{ color: KH.ink }}>
        <span className="flex size-12 items-center justify-center rounded-full" style={{ background: KH.jade, color: KH.softGold, boxShadow: `0 0 0 1px ${KH.champagne}, 0 0 0 4px ${KH.silk}, 0 0 0 5px ${KH.gold}80` }}>
          <KhLetterIcon size={22} />
        </span>
        <p lang="km" className="mt-4 text-[14.5px] leading-[1.9]">សូមជួយប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញចូលរួមបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំការទទួលស្វាគមន៍ឲ្យបានសមរម្យ។</p>
        <p lang="en" className="mt-4 font-serif text-[17px] leading-relaxed italic">Kindly let us know whether you can join us, so that we may welcome you properly.</p>
        <span aria-hidden className="mt-5 block h-[57px] w-full" style={RULES} />
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => openGuestSheet("rsvp")}
          className="mt-4 flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#174E40]"
          style={{ background: `linear-gradient(165deg, ${KH.antique}, ${KH.emerald})`, boxShadow: `0 12px 24px -10px rgba(16,46,39,0.7), inset 0 0 0 1px ${KH.champagne}8C, inset 0 1px 0 rgba(229,208,154,0.4)` }}
        >
          <KhLetterIcon size={19} />
          <span lang="km" className="leading-[1.7]">ឆ្លើយតបការអញ្ជើញ</span>
          <span lang="en">Reply to the invitation</span>
        </motion.button>
      </div>
    </div>
  );
}

/**
 * Chapter 11, With Our Gratitude: a few words and a quiet button that opens the
 * gift sheet with the host's own KHQR (the app never handles gift money).
 */
export function KhGift() {
  return (
    <div className="flex flex-col items-center gap-3 text-center" style={{ color: KH.ink }}>
      <p lang="km" className="max-w-[310px] text-[14.5px] leading-[1.9]">វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏មានតម្លៃបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកមានបំណងផ្ញើចំណងដៃ អាចស្កេន KHQR របស់យើងខ្ញុំបាន។</p>
      <p lang="en" className="max-w-[310px] font-serif text-[17px] leading-relaxed italic">Your presence is the most precious gift to us. Should you wish to send a gift, our KHQR is here.</p>
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => openGuestSheet("gift")}
        className="mt-3 flex min-h-12 w-full max-w-[300px] cursor-pointer items-center justify-center gap-2.5 rounded-full border bg-[#FBF6E9] px-6 text-[14.5px] font-semibold transition-colors hover:bg-[#F3E8CF] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#174E40]"
        style={{ borderColor: KH.gold, color: KH.emerald }}
      >
        <span style={{ color: KH.goldInk }}><KhGiftIcon size={19} /></span>
        <span lang="km" className="leading-[1.7]">ផ្ញើចំណងដៃ</span>
        <span lang="en">Send a gift</span>
      </motion.button>
    </div>
  );
}
