"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { cn } from "@/lib/cn";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { Corners } from "./art";
import { serif } from "./fonts";
import { GiftIcon, ReplyIcon } from "./icons";
import { ART } from "./palette";
import { AutumnRise } from "./Reveal";

/** The guest book. It comes in closed and opens at an empty page as it rises. Its button opens the shared reply sheet, dressed as the same page (Sheet.css). */
export function Reply() {
  return (
    <AutumnRise className="as-table-place" from={0.92} to={0.36}>
      <div className="as-guestbook as-cloth">
        <span aria-hidden className="as-stitch" />
        <div className="as-guestbook-page as-paper">
          <h2 id="as-reply-title">
            <span lang="km" className="block font-moul text-[20px] leading-[1.9] text-balance">សូមឆ្លើយតបការអញ្ជើញ</span>
            <span lang="en" className={cn(serif.className, "block text-[36px] leading-[1.1] text-balance")}>Will you be with us?</span>
          </h2>
          <p lang="km" className="mt-2 text-[16.5px] leading-[1.95]">សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។</p>
          <p lang="en" className="mt-2.5 text-[16.5px] leading-[1.6]">Please write to us, so we can keep a place for you.</p>
          <span aria-hidden className="as-writing" />
          <button type="button" onClick={() => openGuestSheet("rsvp")} className="as-btn as-btn-cloth mt-5 w-full">
            <ReplyIcon size={22} />
            <span lang="km" className="leading-[1.7]">សរសេរចម្លើយតប</span>
            <span lang="en">Write your reply</span>
          </button>
        </div>
        <span aria-hidden className="as-guestbook-cover as-cloth"><span className="as-board-rule" /><span className="as-board-leaf" /></span>
      </div>
    </AutumnRise>
  );
}

/** A quiet way to the host's own KHQR (the app never handles gift money): a walnut box with its lid closed, two dahlias laid on it. */
export function Gift() {
  return (
    <AutumnRise className="as-table-place" from={0.98} to={0.4}>
      <div className="as-box as-walnut">
        <Corners />
        <div className="grid grid-cols-[1fr_112px] items-center gap-x-2">
          <h2 id="as-gift-title">
            <span lang="km" className="block font-moul text-[20px] leading-[1.9]">ចំណងដៃ</span>
            <span lang="en" className={cn(serif.className, "block text-[36px] leading-[1.1]")}>A gift</span>
          </h2>
          <img src={ART.dahliaSpray} alt="" aria-hidden width={520} height={457} loading="lazy" decoding="async" className="as-box-dahlias -mt-14 -mr-7 h-auto w-[138px] max-w-none" />
        </div>
        <p lang="km" className="mt-3 text-[16.5px] leading-[1.95] text-[#F3E9D6]">វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។</p>
        <p lang="en" className="mt-3 text-[16.5px] leading-[1.6] text-[#F3E9D6]">Having you there is what we hope for most. If you would like to send something, our KHQR is in here.</p>
        <button type="button" onClick={() => openGuestSheet("gift")} className="as-btn as-btn-wood mt-5 w-full">
          <GiftIcon size={22} />
          <span lang="km" className="leading-[1.7]">បើកមើល KHQR</span>
          <span lang="en">Open the KHQR</span>
        </button>
      </div>
    </AutumnRise>
  );
}
