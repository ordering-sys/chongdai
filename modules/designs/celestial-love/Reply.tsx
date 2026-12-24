"use client";

import { cn } from "@/lib/cn";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { Cosmos } from "./art";
import { serif } from "./fonts";
import { GiftIcon, ReplyIcon } from "./icons";
import { StarReveal } from "./Reveal";

/** A sheet of the atlas's paper with a line of stars pressed in its corner. Its button opens the shared reply sheet, dressed as the same paper (Sheet.css). */
export function Reply() {
  return (
    <StarReveal className="mx-auto max-w-[410px]">
      <div className="cl-reply cl-paper cl-lift">
        <span aria-hidden className="cl-emboss" />
        <h2 id="cl-reply-title" className="relative">
          <span lang="km" className="block font-moul text-[20px] leading-[1.9] text-balance">សូមឆ្លើយតបការអញ្ជើញ</span>
          <span lang="en" className={cn(serif.className, "block text-[33px] leading-[1.15] font-light text-balance")}>Will you be with us?</span>
        </h2>
        <p lang="km" className="mt-3 text-[16.5px] leading-[1.95]">សូមប្រាប់យើងខ្ញុំថា លោកអ្នកអាចអញ្ជើញមកបានឬទេ ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍។</p>
        <p lang="en" className="mt-3 text-[16.5px] leading-[1.6]">Please let us know, so we can keep a place for you.</p>
        <button type="button" onClick={() => openGuestSheet("rsvp")} className="cl-btn cl-btn-ink mt-6 w-full">
          <ReplyIcon size={23} />
          <span lang="km" className="leading-[1.7]">សរសេរចម្លើយតប</span>
          <span lang="en">Write your reply</span>
        </button>
      </div>
    </StarReveal>
  );
}

/** A quiet way to the host's own KHQR (the app never handles gift money): a dark blue mount with one brass orbit and a cosmos on its edge. */
export function Gift() {
  return (
    <StarReveal className="mx-auto max-w-[410px]">
      <div className="cl-mount cl-lift">
        {/* Round the flower only: it ends above the first line of text. */}
        <svg aria-hidden viewBox="0 0 170 104" fill="none" className="absolute top-0 right-0 w-[170px]"><ellipse cx="128" cy="34" rx="104" ry="52" transform="rotate(-20 128 34)" stroke="#D6B77C" strokeOpacity="0.7" strokeWidth="1.2" /></svg>
        <div className="relative grid grid-cols-[1fr_104px] items-center">
          <h2 id="cl-gift-title">
            <span lang="km" className="block font-moul text-[20px] leading-[1.9]">ចំណងដៃ</span>
            <span lang="en" className={cn(serif.className, "block text-[33px] leading-[1.15] font-light")}>A gift</span>
          </h2>
          <Cosmos className="-mt-14 -mr-8 w-[124px] rotate-12 drop-shadow-[0_8px_9px_rgba(6,8,22,0.55)]" />
        </div>
        <p lang="km" className="relative mt-3 text-[16.5px] leading-[1.95] text-[#E9EAF3]">វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកចង់ផ្ញើចំណងដៃ សូមស្កេន KHQR របស់យើងខ្ញុំ។</p>
        <p lang="en" className="relative mt-3 text-[16.5px] leading-[1.6] text-[#E9EAF3]">Having you there is what we hope for most. If you would like to send something, our KHQR is in here.</p>
        <button type="button" onClick={() => openGuestSheet("gift")} className="cl-btn cl-btn-night relative mt-5 w-full">
          <GiftIcon size={22} />
          <span lang="km" className="leading-[1.7]">បើកមើល KHQR</span>
          <span lang="en">Open the KHQR</span>
        </button>
      </div>
    </StarReveal>
  );
}
