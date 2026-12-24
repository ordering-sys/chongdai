"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { GuestReveal } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { serif } from "./fonts";
import { GiftIcon, ReplyIcon } from "./icons";
import { ART } from "./palette";

/** A folded ivory place card on marble, a pressed gardenia across its fold. Its button opens the shared reply sheet, dressed the same way (Sheet.css). */
export function Reply() {
  return (
    <GuestReveal className="cp-card mx-auto max-w-[400px]">
      <div className="cp-fold">
        <div className="cp-paper relative px-6 pt-[72px] pb-8 text-center [clip-path:polygon(0_-90px,100%_-90px,100%_calc(100%-16px),calc(100%-16px)_100%,16px_100%,0_calc(100%-16px))]">
          <img src={ART.pressed} alt="" aria-hidden loading="lazy" decoding="async" className="absolute -top-[62px] left-1/2 w-[164px] -translate-x-1/2 -rotate-6" />
          <h2 id="cp-reply-title">
            <span lang="km" className="block font-moul text-[20px] leading-[1.9] text-balance">សូមឆ្លើយតបការអញ្ជើញ</span>
            <span lang="en" className={cn(serif.className, "block text-[35px] leading-[1.12] text-balance")}>Will you join us?</span>
          </h2>
          <p lang="km" className="mt-2 text-[16px] leading-[1.95] text-balance text-[#334B64]">សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។</p>
          <p lang="en" className="mt-2.5 text-[16px] leading-[1.6] text-balance text-[#334B64]">Please let us know if you can come, so we can set a place for you.</p>
          <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={() => openGuestSheet("rsvp")} className="cp-btn cp-btn-ink mt-6 w-full">
            <ReplyIcon size={23} />
            <span lang="km" className="leading-[1.7]">ឆ្លើយតបឥឡូវនេះ</span>
            <span lang="en">Send your reply</span>
          </motion.button>
        </div>
      </div>
    </GuestReveal>
  );
}

/** A quiet way to the host's own KHQR (the app never handles gift money): a jeweller's box with its lid closed. */
export function Gift() {
  return (
    <GuestReveal className="cp-card mx-auto max-w-[400px]">
      <div className="cp-plate px-6 pt-7 pb-7 [--cut:26px] [--edge:#8FA1B3] [--fill:linear-gradient(150deg,#334B64,#1B293B_52%,#172337)]">
        <span aria-hidden className="cp-plate absolute inset-[8px] -z-1 [--cut:22px] [--edge:rgb(184_197_209/34%)] [--fill:linear-gradient(150deg,#2B4057,#1B293B_52%,#172337)] [--w:1px]" />
        <div className="grid grid-cols-[1fr_84px] items-center gap-x-3 text-[#FCFAF5]">
          <h2 id="cp-gift-title">
            <span lang="km" className="block font-moul text-[20px] leading-[1.9]">ចំណងដៃ</span>
            <span lang="en" className={cn(serif.className, "block text-[33px] leading-[1.12]")}>A gift</span>
          </h2>
          <img src={ART.bloom} alt="" aria-hidden loading="lazy" decoding="async" className="w-[84px] drop-shadow-[0_8px_8px_rgba(17,28,43,0.5)]" />
        </div>
        <p lang="km" className="mt-2.5 text-[16px] leading-[1.95] text-[#DCE8F2]">វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។</p>
        <p lang="en" className="mt-2.5 text-[16px] leading-[1.6] text-[#DCE8F2]">Your company is the gift we hope for most. If you would like to send something, our KHQR is here.</p>
        <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={() => openGuestSheet("gift")} className="cp-btn cp-btn-night mt-5 w-full">
          <GiftIcon size={23} />
          <span lang="km" className="leading-[1.7]">បើកមើល KHQR</span>
          <span lang="en">Open the KHQR</span>
        </motion.button>
      </div>
    </GuestReveal>
  );
}
