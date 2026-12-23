"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useRef } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { InkRule } from "./art";
import { script } from "./fonts";
import { PlEnclosureIcon, PlNibIcon } from "./icons";
import { ART, BUTTON, GLIDE, PL, type Names } from "./palette";

/** The return envelope's address: the couple. */
function ReturnAddress({ names }: { names: Names }) {
  return (
    <span className="absolute inset-x-[19%] top-[50%] bottom-[7%] flex flex-col items-center justify-center text-center" style={{ color: PL.ink }}>
      <span lang="km" className="text-[13px] leading-[1.7]" style={{ color: PL.french }}>ផ្ញើជូន</span>
      <span lang="en" className="font-serif text-[14px] italic" style={{ color: PL.french }}>To</span>
      <span lang="km" className="font-moul text-[16px] leading-[1.9] wrap-anywhere">{names.groomKm} &amp; {names.brideKm}</span>
      <span lang="en" className={cn(script.className, "text-[31px] leading-[1.05] text-balance wrap-anywhere")}>{names.groomEn} &amp; {names.brideEn}</span>
      <InkRule className="mt-2 max-w-[60%] opacity-80" />
    </span>
  );
}

/**
 * Chapter 10, Your Reply: a return envelope left open, already addressed to the
 * couple, with a blank card standing in it. Its one strong button opens the reply
 * card itself (the shared RSVP sheet and its limits, dressed in Sheet.css).
 */
export function PlReply({ names }: { names: Names }) {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 }) && opened;
  return (
    <div>
      <div ref={ref} className="relative mx-auto w-[min(84cqw,340px)]">
        {/* The open flap stands above the pocket: 58.8 / 106 of the envelope's height. */}
        <span aria-hidden className="block" style={{ aspectRatio: "1000 / 588" }} />
        <span className="pl-still drop-shadow-[0_16px_20px_rgba(32,54,76,0.24)]">
          <img src={ART.envelope.back} alt="" aria-hidden loading="lazy" />
          <img src={ART.envelope.flapIn} alt="" aria-hidden loading="lazy" className="-translate-y-full" />
          <motion.span
            className="absolute inset-x-[7.5%] top-[-44%] block h-[92%] bg-[#FDFBF6] px-[7%] pt-[8%] shadow-[0_1px_2px_rgba(32,54,76,0.28),0_8px_14px_-6px_rgba(32,54,76,0.3)]"
            style={{ color: PL.ink }}
            initial={{ y: "42%" }}
            animate={seen ? { y: "0%" } : undefined}
            transition={reduced ? { duration: 0 } : { duration: 1.05, delay: 0.1, ease: GLIDE }}
          >
            <span lang="km" className="block text-[15px] leading-[1.95]">សូមមេត្តាឆ្លើយតប ដើម្បីឱ្យយើងខ្ញុំបានដឹងថា លោកអ្នកអាចអញ្ជើញចូលរួមបានឬទេ។</span>
            <span lang="en" className="block font-serif text-[19px] leading-[1.4]">Kindly write back, and let us know whether you can be with us.</span>
            <span aria-hidden className="mt-7 block h-px bg-[#426587]/55" />
            <span aria-hidden className="mt-7 block h-px bg-[#426587]/55" />
          </motion.span>
          <img src={ART.envelope.pocket} alt="" aria-hidden loading="lazy" />
          <ReturnAddress names={names} />
        </span>
      </div>
      <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={() => openGuestSheet("rsvp")} className={cn(BUTTON.ink, "mx-auto mt-8 w-full max-w-[340px]")}>
        <PlNibIcon size={22} />
        <span lang="km" className="leading-[1.7]">សរសេរសំបុត្រតប</span>
        <span lang="en">Write your reply</span>
      </motion.button>
    </div>
  );
}

/**
 * Chapter 11, A Gift Enclosure: a small sealed envelope tied with silk, and a
 * quiet button that opens the gift sheet with the host's own KHQR (the app never
 * handles gift money).
 */
export function PlGift() {
  return (
    <div style={{ color: PL.ink }}>
      <span aria-hidden className="relative mx-auto block aspect-[1.55] w-[min(64cqw,260px)] rotate-[-3deg]">
        <span className="absolute inset-0 rounded-[3px] bg-[linear-gradient(160deg,#F6F1E6,#E9E1D0)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_3px_rgba(32,54,76,0.28),0_16px_22px_-10px_rgba(32,54,76,0.42)]" />
        <span className="absolute inset-[7px] border border-[#426587]/55" />
        <span className="absolute inset-x-0 top-1/2 h-[19%] -translate-y-1/2 bg-[length:auto_100%] shadow-[0_2px_4px_rgba(32,54,76,0.3)]" style={{ backgroundImage: `url(${ART.ribbon})` }} />
        <span className="absolute inset-y-0 left-1/2 w-[12.2%] -translate-x-1/2 overflow-hidden shadow-[0_0_4px_rgba(32,54,76,0.3)] [container-type:size]">
          <span className="absolute top-1/2 left-1/2 h-[100cqw] w-[100cqh] -translate-1/2 rotate-90 bg-[length:auto_100%]" style={{ backgroundImage: `url(${ART.ribbon})` }} />
        </span>
        <img src={ART.floret} alt="" loading="lazy" className="absolute top-1/2 left-1/2 w-[33%] -translate-1/2 rotate-12 drop-shadow-[0_4px_4px_rgba(32,54,76,0.35)]" />
      </span>
      <p lang="km" className="mt-8 text-[15.5px] leading-[2]">វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកមានបំណងផ្ញើចំណងដៃ អាចស្កេន KHQR របស់យើងខ្ញុំបាន។</p>
      <p lang="en" className="mt-8 font-serif text-[20px] leading-[1.45]">Your company is the gift we hope for most. Should you wish to enclose something, our KHQR is here.</p>
      <motion.button type="button" whileTap={{ scale: 0.98 }} onClick={() => openGuestSheet("gift")} className={cn(BUTTON.paper, "mt-6 w-full")}>
        <PlEnclosureIcon size={22} />
        <span lang="km" className="leading-[1.7]">ផ្ញើចំណងដៃ</span>
        <span lang="en">Send a gift</span>
      </motion.button>
    </div>
  );
}
