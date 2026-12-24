"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { cn } from "@/lib/cn";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { serif } from "./fonts";
import { GiftIcon, ReplyIcon } from "./icons";
import { ART } from "./palette";
import { Sunlit } from "./Reveal";
import { Both } from "./text";

/** A linen-paper card with a small pressed sprig. Its button opens the shared reply sheet, made of the same card (Sheet.css). */
export function Reply() {
  return (
    <Sunlit className="relative mx-auto max-w-[410px]">
      <div className="lc-card lc-paper lc-fold">
        <span aria-hidden className="lc-pressed-small lc-draw top-4 right-3 h-[150px] w-[46px] @max-[300px]:hidden" />
        <h2 id="lc-reply-title" className="relative pr-14 @max-[300px]:pr-0">
          <span lang="km" className="block font-moul text-[19px] leading-[1.95] text-balance">សូមឆ្លើយតបការអញ្ជើញ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(26px,7.6cqw,30px)] leading-[1.24] text-balance")}>Will you be with us?</span>
        </h2>
        <div className="relative mt-5 pr-14 text-[16.5px] @max-[300px]:pr-0">
          <Both km="សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។" en="Please let us know, so we can keep a place for you." kmClass="leading-[1.95]" enClass="leading-[1.65]" />
        </div>
        <button type="button" onClick={() => openGuestSheet("rsvp")} className="lc-btn relative mt-7 w-full">
          <ReplyIcon size={23} />
          <span lang="km" className="leading-[1.75]">សរសេរចម្លើយតប</span>
          <span lang="en">Write your reply</span>
        </button>
      </div>
    </Sunlit>
  );
}

/** A quiet way to the host's own KHQR (the app never handles gift money): a linen envelope tied over a stem of lavender. */
export function Gift() {
  return (
    <Sunlit className="relative mx-auto max-w-[410px]">
      <div className="lc-enclosure lc-fold">
        <span aria-hidden className="absolute -top-9 right-4 w-[74px] @max-[300px]:hidden">
          <img src={ART.stem} width={240} height={556} alt="" loading="lazy" decoding="async" className="lc-stir w-full rotate-[7deg] drop-shadow-[3px_5px_4px_rgba(72,54,83,0.35)]" />
        </span>
        <h2 id="lc-gift-title" className="pr-20 @max-[300px]:pr-0">
          <span lang="km" className="block font-moul text-[19px] leading-[1.95]">ចំណងដៃ</span>
          <span lang="en" className={cn(serif.className, "block text-[30px] leading-[1.24]")}>A gift</span>
        </h2>
        <div className="mt-3 pr-20 text-[16.5px] @max-[300px]:pr-0">
          <Both km="វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។" en="Having you there is what we hope for most. If you would like to send something, our KHQR is in here." kmClass="leading-[1.95]" enClass="leading-[1.65]" />
        </div>
        <button type="button" onClick={() => openGuestSheet("gift")} className="lc-btn lc-btn-line mt-7 w-full">
          <GiftIcon size={23} />
          <span lang="km" className="leading-[1.75]">បើកមើល KHQR</span>
          <span lang="en">Open the KHQR</span>
        </button>
      </div>
    </Sunlit>
  );
}
