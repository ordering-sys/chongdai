"use client";

import { cn } from "@/lib/cn";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { serif } from "./fonts";
import { GiftIcon, ReplyIcon } from "./icons";
import { Settle } from "./Settle";
import { Both } from "./text";

/** The reply: a letter of ivory silk with a small gold seal. Its button opens the shared reply sheet, made of the same letter (Sheet.css). */
export function Reply() {
  return (
    <Settle className="relative mx-auto w-full max-w-[430px]">
      <div data-from="left" className="nn-card nn-set">
        <span aria-hidden className="nn-seal"><i /></span>
        <h2 id="nn-reply-title" className="relative">
          <span lang="km" className="block font-moul text-[19px] leading-[1.95] text-balance">សូមឆ្លើយតបការអញ្ជើញ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(30px,8.8cqw,37px)] leading-[1.12] text-balance")}>Will you join us?</span>
        </h2>
        <div className="relative mt-5 text-[16.5px]">
          <Both km="សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។" en="Please tell us if you can come, so that we can keep a place for you." kmClass="leading-[1.95]" enClass="leading-[1.65]" />
        </div>
        <button type="button" onClick={() => openGuestSheet("rsvp")} className="nn-btn nn-btn-ink relative mt-7 w-full">
          <ReplyIcon size={23} />
          <span lang="km" className="leading-[1.75]">សរសេរចម្លើយតប</span>
          <span lang="en">Write your reply</span>
        </button>
      </div>
    </Settle>
  );
}

/** A quiet way to the host's own KHQR (the app never handles gift money). */
export function Gift() {
  return (
    <Settle className="relative mx-auto w-full max-w-[430px]">
      <div data-from="right" className="nn-gift nn-set">
        <h2>
          <span lang="km" className="block font-moul text-[19px] leading-[1.95]">ចំណងដៃ</span>
          <span lang="en" className={cn(serif.className, "block text-[35px] leading-[1.12]")}>A gift</span>
        </h2>
        <div className="mt-3 text-[16.5px]">
          <Both km="វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។" en="Your company is the gift we hope for most. If you would like to send something, our KHQR is here." kmClass="leading-[1.95]" enClass="leading-[1.65]" />
        </div>
        <button type="button" onClick={() => openGuestSheet("gift")} className="nn-btn nn-btn-line mt-7 w-full">
          <GiftIcon size={23} />
          <span lang="km" className="leading-[1.75]">បើកមើល KHQR</span>
          <span lang="en">Open the KHQR</span>
        </button>
      </div>
    </Settle>
  );
}
