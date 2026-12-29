"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { GuestPageContext } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { Divider } from "./Divider";
import { ease, going } from "./film";
import { GiftIcon, ReplyIcon } from "./icons";
import { ART } from "./palette";
import { Heading } from "./text";

type Line = { km: string; en: string };

const REPLY: Line[] = [
  { km: "សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានឬអត់។", en: "Please let us know whether you can attend." },
  { km: "ការឆ្លើយតបមួយ អាចសម្រាប់មនុស្សរហូតដល់ ១០ នាក់ ហើយអ្នកអាចសរសេរពាក្យជូនពរបាន។", en: "One reply can be for up to 10 people, and you can leave a wish with it." },
];
const CLOSED: Line[] = [{ km: "ការឆ្លើយតបតាមអនឡាញបានបិទហើយ។ សូមប្រាប់កូនកំលោះ កូនក្រមុំដោយផ្ទាល់។", en: "Online replies are closed. Please tell the couple directly." }];
const GIFT: Line[] = [
  { km: "ប្រសិនបើអ្នកចង់ផ្ញើចំណងដៃ អ្នកអាចស្កេន KHQR បាន។", en: "If you would like to send a gift, you can scan the KHQR." },
  { km: "បើប្រើទូរសព្ទតែមួយ សូមរក្សាទុករូប KHQR រួចជ្រើសរើសរូបនោះក្នុងកម្មវិធីធនាគារ ដែលអាចស្កេនពីរូបភាព។", en: "On this same phone? Save the KHQR image, then choose it in a banking app that can scan from photos." },
];

function Entry({ art, km, en, lines, children }: { art: { src: string; w: number; h: number; show: number }; km: string; en: string; lines: Line[]; children?: ReactNode }) {
  return (
    <div className="rf-know">
      <span aria-hidden className="rf-know-art"><img src={art.src} width={art.w} height={art.h} alt="" loading="lazy" style={{ width: art.show }} /><i className="rf-know-gleam" style={{ aspectRatio: `${art.w} / ${art.h}`, mask: `url("${art.src}") 0 0 / 100% 100%` }} /></span>
      <h3 className="text-[var(--rf-bg)]">
        <span lang="km" className="block font-moul text-[18px] leading-[1.95]">{km}</span>
        <span lang="en" className="block font-serif text-[25px] leading-[1.3] italic">{en}</span>
      </h3>
      <div className="rf-know-lines">
        {lines.map((l) => <p key={l.en}><span lang="km" className="block leading-[1.9]">{l.km}</span><span lang="en" className="block leading-[1.6]">{l.en}</span></p>)}
      </div>
      {children}
    </div>
  );
}

/**
 * What a guest needs to know to reply and to send a gift, each with the button that opens the
 * page's own sheet. Everything can be read and pressed at once; only a light passes over the
 * envelope and the box, both ways. Without the host's KHQR nothing here speaks of a gift.
 */
export function Know({ gift }: { gift: boolean }) {
  const { rsvpsOpen } = useContext(GuestPageContext);
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const stops = [...el.querySelectorAll<HTMLElement>(".rf-know-art")].map((art) => {
      const gleam = art.querySelector<HTMLElement>(".rf-know-gleam")!;
      const stop = going(art, { from: 0.94, to: 0.4 }, { draw: (at) => {
        gleam.style.opacity = `${ease(0.05, 0.3, at) * (1 - ease(0.75, 1, at))}`;
        gleam.style.backgroundPosition = `${(120 - at * 140).toFixed(1)}% 0`;
        art.style.transform = `translate3d(0, ${((1 - ease(0, 0.6, at)) * 14).toFixed(1)}px, 0)`;
      } });
      return () => { stop(); gleam.removeAttribute("style"); art.style.transform = ""; };
    });
    return () => { for (const stop of stops) stop(); };
  }, [reduced, gift]);

  return (
    <section id="rf-know" aria-labelledby="rf-know-title" className="rf-part">
      <Heading id="rf-know-title" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
      <div ref={box} className="rf-know-row" data-two={gift || undefined}>
        <Entry km="ការឆ្លើយតប" en="Your reply" lines={rsvpsOpen ? REPLY : CLOSED} art={{ src: ART.envelope, w: 420, h: 286, show: 138 }}>
          {rsvpsOpen && <button type="button" onClick={() => openGuestSheet("rsvp")} className="rf-btn rf-btn-full"><ReplyIcon /><span lang="km">ឆ្លើយតបឥឡូវនេះ</span><span lang="en">Reply now</span></button>}
        </Entry>
        {gift && (
          <>
            <Divider className="rf-know-between" />
            <Entry km="ចំណងដៃ" en="Wedding gift" lines={GIFT} art={{ src: ART.giftbox, w: 340, h: 379, show: 98 }}>
              <button type="button" onClick={() => openGuestSheet("gift")} className="rf-btn rf-btn-line"><GiftIcon /><span lang="km">មើល KHQR</span><span lang="en">View KHQR</span></button>
            </Entry>
          </>
        )}
      </div>
    </section>
  );
}
