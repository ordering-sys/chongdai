"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { motion } from "motion/react";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { PaperSheet } from "./art";
import { OmBookIcon, OmGiftIcon } from "./icons";
import { ART, OM } from "./palette";

/**
 * Chapter 10, The Garden Guest Book: a page of cotton paper with a sage silk
 * marker and lines waiting for a name. Its one strong button opens the same
 * reply sheet as the bar (the shared RSVP form and its limits).
 */
export function OmReply() {
  return (
    <div className="relative -mx-3">
      <PaperSheet>
        <div className="relative px-5 pt-8 pb-8">
          <p lang="km" className="pr-[88px] text-[16px] leading-[2]">សូមចុះឈ្មោះក្នុងសៀវភៅភ្ញៀវ ដើម្បីប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញចូលរួមបានឬទេ។</p>
          <p lang="en" className="pr-[88px] font-serif text-[20px] leading-relaxed">Please sign our guest book, and let us know whether we may expect you in the garden.</p>
          <span aria-hidden className="mt-7 block h-px" style={{ background: `${OM.sage}99` }} />
          <span aria-hidden className="mt-9 mb-7 block h-px" style={{ background: `${OM.sage}99` }} />
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => openGuestSheet("rsvp")}
            className="flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#365B46] px-6 text-[16px] font-semibold text-white transition-colors hover:bg-[#244936] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#365B46]"
          >
            <OmBookIcon size={22} />
            <span lang="km" className="leading-[1.7]">ឆ្លើយតបការអញ្ជើញ</span>
            <span lang="en">Reply to the invitation</span>
          </motion.button>
        </div>
      </PaperSheet>
      {/* The silk marker, over the top of the page. */}
      <span aria-hidden className="absolute top-[-6px] right-[42px] block h-[138px] w-[30px] overflow-hidden drop-shadow-[0_4px_4px_rgba(28,53,43,0.28)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_91%,0_100%)]">
        <img src={ART.sash} alt="" loading="lazy" className="absolute top-1/2 left-1/2 w-[190px] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 scale-y-110" />
      </span>
    </div>
  );
}

/**
 * Chapter 11, A Gift of Love: a few words and a quiet button that opens the
 * gift sheet with the host's own KHQR (the app never handles gift money).
 */
export function OmGift() {
  return (
    <div className="text-center" style={{ color: OM.ink }}>
      <p lang="km" className="mx-auto max-w-[320px] text-[15.5px] leading-[2]">វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ស្រស់ស្អាតបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកមានបំណងផ្ញើចំណងដៃ អាចស្កេន KHQR របស់យើងខ្ញុំបាន។</p>
      <p lang="en" className="mx-auto max-w-[320px] font-serif text-[19px] leading-relaxed text-balance">Having you with us is the loveliest gift. If you wish to send one, our KHQR is here.</p>
      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        onClick={() => openGuestSheet("gift")}
        className="mx-auto mt-6 flex min-h-12 w-full max-w-[290px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#91AB92] bg-[#FCFCF8] px-6 text-[15.5px] font-semibold text-[#244936] transition-colors hover:bg-[#E7EEEA] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#365B46]"
      >
        <OmGiftIcon size={21} />
        <span lang="km" className="leading-[1.7]">ផ្ញើចំណងដៃ</span>
        <span lang="en">Send a gift</span>
      </motion.button>
    </div>
  );
}
