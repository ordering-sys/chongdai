"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { GuestPageContext } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { ART } from "./palette";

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

function Entry({ id, art, km, en, lines, children }: { id: string; art: ReactNode; km: string; en: string; lines: Line[]; children?: ReactNode }) {
  return (
    <div id={id} className="fs-entry">
      {art}
      <h3><span lang="km">{km}</span><span lang="en" className="font-serif">{en}</span></h3>
      {lines.map((l) => <p key={l.en}><span lang="km">{l.km}</span><span lang="en">{l.en}</span></p>)}
      {children}
    </div>
  );
}

/** The red mailbox in the snow. `posted`: the letter goes in, the door shuts and the flag goes up (once; see Sheet.css). */
export function Mailbox({ posted }: { posted?: boolean }) {
  return (
    <span aria-hidden className="fs-mailbox" data-posted={posted || undefined}>
      <img src={ART.mailFlag} width={105} height={194} alt="" className="fs-mail-flag" />
      <img src={ART.mailbox} width={420} height={731} alt="" />
      {posted && <span className="fs-mail-letter"><svg viewBox="0 0 60 40"><rect x="1" y="1" width="58" height="38" rx="2" fill="#fbf8f0" stroke="#d8cdb6" /><path d="M2 3l28 21L58 3M2 38l20-20M58 38 38 18" fill="none" stroke="#cbbd9f" strokeWidth="1.3" /><circle cx="30" cy="22" r="4.5" fill="#972C3C" /></svg></span>}
      <span className="fs-mail-door"><img src={ART.mailDoor} width={260} height={240} alt="" /></span>
    </span>
  );
}

/** The parcel: wool, a berry ribbon and a wooden lid. Opening it takes under a second, then the shared gift sheet shows the host's KHQR. */
function Gift() {
  const box = useRef<HTMLSpanElement>(null), timer = useRef(0);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const show = () => {
    if (timer.current) return;
    if (reduced) return openGuestSheet("gift");
    setOpen(true);
    timer.current = window.setTimeout(() => {
      openGuestSheet("gift");
      // Tied up again under the sheet.
      timer.current = window.setTimeout(() => { timer.current = 0; setOpen(false); }, 700);
    }, 850);
  };
  return (
    <Entry
      id="fs-gift" km="ចំណងដៃ" en="A gift" lines={GIFT}
      art={(
        <span ref={box} aria-hidden className="fs-present" data-open={open || undefined}>
          <span className="fs-present-paper" />
          <img src={ART.box} width={560} height={350} alt="" />
          <span className="fs-present-lid"><img src={ART.lid} width={600} height={114} alt="" /><img src={ART.bow} width={360} height={267} alt="" /></span>
        </span>
      )}
    >
      <button type="button" onClick={show} className="fs-btn"><span lang="km">មើល KHQR</span><span lang="en">View KHQR</span></button>
    </Entry>
  );
}

/**
 * How to reply and how to send a gift, each with the button that opens the same sheet as the tab bar.
 * Without the host's KHQR nothing here speaks of a gift; once replies are closed the text says so and
 * its button goes. It never depends on the photographs or the map.
 */
export function Know({ gift }: { gift: boolean }) {
  const { rsvpsOpen } = useContext(GuestPageContext);
  return (
    <div className="fs-know-sheet" data-both={gift || undefined}>
      <Entry id="fs-reply" art={<Mailbox />} km="ការឆ្លើយតប" en="Your reply" lines={rsvpsOpen ? REPLY : CLOSED}>
        {rsvpsOpen && <button type="button" onClick={() => openGuestSheet("rsvp")} className="fs-btn fs-btn-full"><span lang="km">ឆ្លើយតបឥឡូវនេះ</span><span lang="en">Reply now</span></button>}
      </Entry>
      {gift && <Gift />}
    </div>
  );
}
