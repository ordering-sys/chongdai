"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { cn } from "@/lib/cn";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { serif } from "./fonts";
import { GiftIcon, ReplyIcon } from "./icons";
import { ART } from "./palette";
import { Settle } from "./Settle";
import { Both } from "./text";

/** The reply card: ivory paper bound with blush satin along one side, a camellia pressed in its corner. Its button opens the shared reply sheet, made of the same card (Sheet.css). */
export function Reply() {
  return (
    <Settle className="relative mx-auto max-w-[410px]">
      <div className="ps-card ps-turn">
        <span aria-hidden className="ps-card-pressed" />
        <h2 id="ps-reply-title" className="relative pr-20 @max-[300px]:pr-0">
          <span lang="km" className="block font-moul text-[19px] leading-[1.95] text-balance">សូមឆ្លើយតបការអញ្ជើញ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(30px,8.8cqw,36px)] leading-[1.12] text-balance")}>Will you be with us?</span>
        </h2>
        <div className="relative mt-5 text-[16.5px]">
          <Both km="សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។" en="Please let us know, so we can keep a place for you." kmClass="leading-[1.95]" enClass="leading-[1.65]" />
        </div>
        <button type="button" onClick={() => openGuestSheet("rsvp")} className="ps-btn relative mt-7 w-full">
          <ReplyIcon size={23} />
          <span lang="km" className="leading-[1.75]">សរសេរចម្លើយតប</span>
          <span lang="en">Write your reply</span>
        </button>
      </div>
    </Settle>
  );
}

/** A quiet way to the host's own KHQR (the app never handles gift money): a small case of the same silk, still shut. */
export function Gift() {
  return (
    <Settle className="relative mx-auto max-w-[410px]">
      <div className="ps-gift ps-turn">
        <div className="flex items-start gap-5">
          <div className="min-w-0 flex-1">
            <h2 id="ps-gift-title">
              <span lang="km" className="block font-moul text-[19px] leading-[1.95]">ចំណងដៃ</span>
              <span lang="en" className={cn(serif.className, "block text-[34px] leading-[1.12]")}>A gift</span>
            </h2>
            <div className="mt-3 text-[16.5px]">
              <Both km="វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។" en="Having you there is what we hope for most. If you would like to send something, our KHQR is in here." kmClass="leading-[1.95]" enClass="leading-[1.65]" />
            </div>
          </div>
          <span aria-hidden className="ps-little-case @max-[330px]:hidden">
            <img src={ART.lid} width={990} height={1410} alt="" loading="lazy" decoding="async" />
            <img src={ART.claspTongue} width={235} height={344} alt="" loading="lazy" decoding="async" />
            <img src={ART.claspPearl} width={162} height={162} alt="" loading="lazy" decoding="async" />
          </span>
        </div>
        <button type="button" onClick={() => openGuestSheet("gift")} className="ps-btn ps-btn-line mt-7 w-full">
          <GiftIcon size={23} />
          <span lang="km" className="leading-[1.75]">បើកមើល KHQR</span>
          <span lang="en">Open the KHQR</span>
        </button>
      </div>
    </Settle>
  );
}
