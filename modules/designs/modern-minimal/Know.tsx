"use client";

import { useContext, type ReactNode } from "react";
import { GuestPageContext } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { GiftIcon, ReplyIcon } from "./icons";

type Line = { km: string; en: string };

const REPLY: Line[] = [
  { km: "សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។", en: "Please let us know whether you can attend." },
  { km: "អ្នកអាចបញ្ជាក់ចំនួនអ្នកចូលរួម និងសរសេរពាក្យជូនពរ។", en: "You can say how many of you are coming, and leave a wish." },
];
const CLOSED: Line[] = [{ km: "ការឆ្លើយតបតាមអនឡាញបានបិទហើយ។ សូមប្រាប់កូនកំលោះ កូនក្រមុំដោយផ្ទាល់។", en: "Online replies are closed. Please tell the couple directly." }];
const GIFT: Line[] = [
  { km: "ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។", en: "If you would like to send a gift, you can scan the KHQR." },
  { km: "បើប្រើទូរសព្ទតែមួយ សូមរក្សាទុករូប KHQR រួចជ្រើសរើសរូបនោះក្នុងកម្មវិធីធនាគារ ដែលអាចស្កេនពីរូបភាព។", en: "On this same phone? Save the KHQR image, then choose it in a banking app that can scan from photos." },
];

function Entry({ icon, km, en, lines, children }: { icon: ReactNode; km: string; en: string; lines: Line[]; children?: ReactNode }) {
  return (
    <div className="jm-entry">
      <h3 className="flex items-center gap-3 text-[var(--jm-accent)]">
        {icon}
        <span lang="km" className="text-[18px] leading-[1.8] font-semibold">{km}</span>
        <span lang="en" className="font-serif text-[22px] leading-[1.4]">{en}</span>
      </h3>
      {lines.map((l) => (
        <p key={l.en} className="mt-2 text-[15.5px]">
          <span lang="km" className="block leading-[1.9]">{l.km}</span>
          <span lang="en" className="block leading-[1.65]">{l.en}</span>
        </p>
      ))}
      {children}
    </div>
  );
}

/**
 * How to reply and how to send a gift, each with the button that opens the same sheet as the bar
 * below. Without the host's KHQR nothing here speaks of a gift; once replies are closed the text
 * says so and its button goes.
 */
export function Know({ gift }: { gift: boolean }) {
  const { rsvpsOpen } = useContext(GuestPageContext);
  return (
    <div className="jm-know">
      <Entry icon={<ReplyIcon size={26} />} km="ការឆ្លើយតប" en="Your reply" lines={rsvpsOpen ? REPLY : CLOSED}>
        {rsvpsOpen && <button type="button" onClick={() => openGuestSheet("rsvp")} className="jm-btn jm-btn-full mt-4"><span lang="km">ឆ្លើយតបឥឡូវនេះ</span><span lang="en">Reply now</span></button>}
      </Entry>
      {gift && (
        <Entry icon={<GiftIcon size={26} />} km="ចំណងដៃ" en="Wedding gift" lines={GIFT}>
          <button type="button" onClick={() => openGuestSheet("gift")} className="jm-btn mt-4"><span lang="km">មើល KHQR</span><span lang="en">View KHQR</span></button>
        </Entry>
      )}
    </div>
  );
}
