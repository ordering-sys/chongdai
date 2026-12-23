"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { GuestReveal } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { Branch, Crescent } from "./art";
import { serif } from "./fonts";
import { GiftIcon, ReplyIcon } from "./icons";
import { BUTTON, MG } from "./palette";

/** A pearl card under one hanging raceme. Its button opens the shared reply sheet, dressed the same way (Sheet.css). */
export function Reply() {
  return (
    <div className="relative mx-auto max-w-[400px] pt-[132px]">
      <Branch className="absolute -top-3 left-1/2 z-1 w-[156px] -translate-x-[44%] drop-shadow-[0_10px_12px_rgba(24,22,41,0.45)]" sizes="150px" />
      <GuestReveal className="mg-paper rounded-[14px] px-6 pt-[66px] pb-7 text-center shadow-[0_18px_40px_-12px_rgba(12,10,26,0.7)]">
        <h2 id="mg-reply-title">
          <span lang="km" className="block font-moul text-[20px] leading-[1.9] text-balance">សូមឆ្លើយតបការអញ្ជើញ</span>
          <span lang="en" className={cn(serif.className, "block text-[34px] leading-[1.15] font-light text-balance")}>Will you join us?</span>
        </h2>
        <p lang="km" className="mt-2.5 text-[15.5px] leading-[1.95] text-balance" style={{ color: MG.dusk }}>សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។</p>
        <p lang="en" className="mt-2.5 text-[15.5px] leading-[1.65] text-balance" style={{ color: MG.dusk }}>Please let us know if you can come, so we can prepare a place for you.</p>
        <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={() => openGuestSheet("rsvp")} className={cn(BUTTON.violet, "mt-6 w-full")}>
          <ReplyIcon size={22} />
          <span lang="km" className="leading-[1.7]">ឆ្លើយតបឥឡូវនេះ</span>
          <span lang="en">Send your reply</span>
        </motion.button>
      </GuestReveal>
    </div>
  );
}

/** A quiet way to the host's own KHQR (the app never handles gift money). */
export function Gift() {
  return (
    <GuestReveal className="relative mx-auto max-w-[400px] text-center">
      <Crescent className="mx-auto w-16 opacity-90" sizes="64px" />
      <h2 id="mg-gift-title" className="mt-2">
        <span lang="km" className="block font-moul text-[20px] leading-[1.9]">ចំណងដៃ</span>
        <span lang="en" className={cn(serif.className, "block text-[32px] leading-[1.15] font-light")}>A gift</span>
      </h2>
      <p lang="km" className="mt-2 text-[15.5px] leading-[1.95] text-balance text-[#D6C9EC]">វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។</p>
      <p lang="en" className="mt-2 text-[15.5px] leading-[1.65] text-balance text-[#D6C9EC]">Your company is the gift we hope for most. If you would like to send something, our KHQR is here.</p>
      <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={() => openGuestSheet("gift")} className={cn(BUTTON.night, "mx-auto mt-6 min-w-[220px]")}>
        <GiftIcon size={22} />
        <span lang="km" className="leading-[1.7]">បើកមើល KHQR</span>
        <span lang="en">Open the KHQR</span>
      </motion.button>
    </GuestReveal>
  );
}
