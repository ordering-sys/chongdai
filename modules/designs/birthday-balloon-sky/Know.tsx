"use client";

import { useContext, type ReactNode } from "react";
import { GuestPageContext } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { ParcelIcon, SlipIcon } from "./icons";

type Line = { km: string; en: string };

const REPLY: Line[] = [
  {
    km: "សូមជួយប្រាប់យើងខ្ញុំថា តើលោកអ្នកអាចចូលរួមពិធីខួបកំណើតនេះបានដែរឬទេ។",
    en: "Please let us know if you can join us for the birthday celebration.",
  },
];
const CLOSED: Line[] = [{ km: "ការទទួលចម្លើយបានបិទហើយ។ សូមអរគុណ។", en: "Replies have closed. Thank you." }];
const GIFT: Line[] = [
  { km: "វត្តមានរបស់លោកអ្នកជាកាដូដ៏មានតម្លៃសម្រាប់យើងខ្ញុំ។", en: "Having you with us is a gift in itself." },
  {
    km: "បើលោកអ្នកចង់ផ្ញើចំណងដៃ អាចស្កេន KHQR បាន។ បើប្រើទូរសព្ទតែមួយ សូមរក្សាទុករូប KHQR រួចជ្រើសរើសរូបនោះក្នុងកម្មវិធីធនាគារ ដែលអាចស្កេនពីរូបភាព។",
    en: "If you would like to send a gift, you can scan the KHQR. On this same phone? Save the image, then choose it in a banking app that can scan from photos.",
  },
];

function Patch({
  id,
  icon,
  km,
  en,
  lines,
  children,
}: {
  id: string;
  icon: ReactNode;
  km: string;
  en: string;
  lines: Line[];
  children?: ReactNode;
}) {
  return (
    <div id={id} className="bs-patch">
      <h3>
        <span aria-hidden>{icon}</span>
        <span lang="km">{km}</span>
        <span lang="en" className="font-serif">
          {en}
        </span>
      </h3>
      {lines.map((l) => (
        <p key={l.en}>
          <span lang="km">{l.km}</span>
          <span lang="en">{l.en}</span>
        </p>
      ))}
      {children}
    </div>
  );
}

/**
 * How to reply and how to send a gift, on two patches of the quilt, each with the button that opens the same sheet as
 * the tab bar. Without the host's KHQR nothing here speaks of a gift; once replies are closed the text says so
 * and its button goes.
 */
export function Know({ gift }: { gift: boolean }) {
  const { rsvpsOpen } = useContext(GuestPageContext);
  return (
    <div className="bs-patches">
      <Patch
        id="bs-reply"
        icon={<SlipIcon size={26} />}
        km="ការឆ្លើយតប"
        en="Your Reply"
        lines={rsvpsOpen ? REPLY : CLOSED}
      >
        {rsvpsOpen && (
          <button type="button" onClick={() => openGuestSheet("rsvp")} className="bs-btn bs-btn-full">
            <span lang="km">ឆ្លើយតបឥឡូវនេះ</span>
            <span lang="en">Reply now</span>
          </button>
        )}
      </Patch>
      {gift && (
        <Patch id="bs-gift" icon={<ParcelIcon size={26} />} km="ចំណងដៃ" en="Gift" lines={GIFT}>
          <button type="button" onClick={() => openGuestSheet("gift")} className="bs-btn">
            <span lang="km">មើល KHQR</span>
            <span lang="en">View KHQR</span>
          </button>
        </Patch>
      )}
    </div>
  );
}
