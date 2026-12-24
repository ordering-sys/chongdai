"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { cn } from "@/lib/cn";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { serif } from "./fonts";
import { GiftIcon, ReplyIcon } from "./icons";
import { ART } from "./palette";
import { Lit } from "./Reveal";
import { Both } from "./text";

/** A folded ivory place card with an anthurium pressed into it. Its button opens the shared reply sheet, made of the same card (Sheet.css). */
export function Reply() {
  return (
    <Lit className="relative mx-auto max-w-[410px]">
      <div className="ss-card ss-paper ss-settle">
        <span aria-hidden className="ss-impression top-3 right-1 h-[218px] w-[122px] opacity-80 @max-[300px]:hidden" />
        <h2 id="ss-reply-title" className="relative min-h-[84px] pr-24 @max-[350px]:pr-14 @max-[300px]:pr-0">
          <span lang="km" className="block font-moul text-[19px] leading-[1.95] text-balance">សូមឆ្លើយតបការអញ្ជើញ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(27px,8cqw,31px)] leading-[1.2] text-balance")}>Will you be with us?</span>
        </h2>
        <div className="relative mt-7 pr-14 text-[16.5px] @max-[300px]:pr-0">
          <Both km="សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។" en="Please let us know, so we can keep a place for you." kmClass="leading-[1.95]" enClass="leading-[1.65]" />
        </div>
        <button type="button" onClick={() => openGuestSheet("rsvp")} className="ss-btn relative mt-6 w-full">
          <ReplyIcon size={23} />
          <span lang="km" className="leading-[1.75]">សរសេរចម្លើយតប</span>
          <span lang="en">Write your reply</span>
        </button>
      </div>
    </Lit>
  );
}

/** A quiet way to the host's own KHQR (the app never handles gift money): a pale stone mount with one bloom lying on its corner. */
export function Gift() {
  return (
    <Lit className="relative mx-auto max-w-[410px]">
      <div className="ss-enclosure ss-marble ss-settle">
        <h2 id="ss-gift-title" className="ss-cut pr-28">
          <span lang="km" className="block font-moul text-[19px] leading-[1.95]">ចំណងដៃ</span>
          <span lang="en" className={cn(serif.className, "block text-[31px] leading-[1.2]")}>A gift</span>
        </h2>
        <div className="mt-4 text-[16.5px]">
          <Both km="វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។" en="Having you there is what we hope for most. If you would like to send something, our KHQR is in here." kmClass="leading-[1.95]" enClass="leading-[1.65]" />
        </div>
        <button type="button" onClick={() => openGuestSheet("gift")} className="ss-btn ss-btn-line mt-6 w-full">
          <GiftIcon size={23} />
          <span lang="km" className="leading-[1.75]">បើកមើល KHQR</span>
          <span lang="en">Open the KHQR</span>
        </button>
      </div>
      <span aria-hidden className="pointer-events-none absolute -top-12 -right-2 block w-[132px]">
        <img src={ART.leaf} width={463} height={243} alt="" loading="lazy" decoding="async" className="absolute top-[52%] left-[-26%] w-[78%] rotate-[158deg] drop-shadow-[3px_6px_5px_rgba(52,42,33,0.45)]" />
        <img src={ART.side} width={440} height={428} alt="" loading="lazy" decoding="async" className="relative w-full drop-shadow-[4px_9px_8px_rgba(52,42,33,0.5)]" />
      </span>
    </Lit>
  );
}
