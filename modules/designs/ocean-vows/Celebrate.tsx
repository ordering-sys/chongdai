"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, type ReactNode } from "react";
import { GuestPageContext } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { TideLine } from "./art";
import { OvGiftIcon, OvLetterIcon } from "./icons";
import { ART } from "./palette";

type Line = { km: string; en: string };

const REPLY: Line[] = [
  { km: "សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។", en: "Please let us know whether you can attend." },
  { km: "អ្នកអាចឆ្លើយថាមក ឬមិនបានមក បញ្ជាក់ចំនួនអ្នកចូលរួម និងសរសេរពាក្យជូនពរ។", en: "You can accept or decline, say how many of you are coming, and leave a wish." },
];
const CLOSED: Line[] = [{ km: "ការឆ្លើយតបតាមអនឡាញបានបិទហើយ។ សូមទាក់ទងម្ចាស់កម្មវិធីដោយផ្ទាល់។", en: "Online replies are closed. Please contact the hosts directly." }];
const GIFT: Line[] = [
  { km: "ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។", en: "If you would like to send a gift, you can scan the KHQR." },
  { km: "បើប្រើទូរសព្ទតែមួយ សូមរក្សាទុករូប KHQR រួចជ្រើសរើសរូបនោះក្នុងកម្មវិធីធនាគារ ដែលអាចស្កេនពីរូបភាព។", en: "On this same phone? Save the KHQR image, then choose it in a banking app that can scan from photos." },
];

function Entry({ id, km, en, lines, children }: { id: string; km: string; en: string; lines: Line[]; children?: ReactNode }) {
  return (
    <div id={id} className="ov-entry">
      <h3><span lang="km" className="font-moul">{km}</span><span lang="en" className="font-serif italic">{en}</span></h3>
      {lines.map((l) => <p key={l.en}><span lang="km">{l.km}</span><span lang="en">{l.en}</span></p>)}
      {children}
    </div>
  );
}

/**
 * Good to Know: how to reply and how to send a gift, on one sheet of pearl stationery with a tide
 * line between the two. Each button opens the same sheet as the tab bar. Once replies are closed
 * the text says so and the button goes; without the host's KHQR nothing here speaks of a gift.
 */
export function OvCelebrate({ hasGift }: { hasGift: boolean }) {
  const { rsvpsOpen } = useContext(GuestPageContext);
  return (
    <div className="ov-know">
      <img src={ART.shell} width={360} height={280} alt="" aria-hidden loading="lazy" className="mx-auto w-16 drop-shadow-[0_6px_6px_rgba(18,63,75,0.25)]" />
      <Entry id="ov-reply" km="ការឆ្លើយតប" en="Your reply" lines={rsvpsOpen ? REPLY : CLOSED}>
        {rsvpsOpen && (
          <button type="button" onClick={() => openGuestSheet("rsvp")} className="ov-btn ov-btn-full">
            <OvLetterIcon size={20} /><span lang="km">ឆ្លើយតបឥឡូវនេះ</span><span lang="en">Reply now</span>
          </button>
        )}
      </Entry>
      {hasGift && (
        <>
          <TideLine className="mx-auto mt-8 w-full max-w-[250px]" />
          <Entry id="ov-gift" km="ចំណងដៃ" en="Gift" lines={GIFT}>
            <button type="button" onClick={() => openGuestSheet("gift")} className="ov-btn">
              <OvGiftIcon size={20} /><span lang="km">មើល KHQR</span><span lang="en">View KHQR</span>
            </button>
          </Entry>
        </>
      )}
    </div>
  );
}
