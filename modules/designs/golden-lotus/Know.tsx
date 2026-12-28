"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { GuestPageContext } from "@/modules/guest/components/reveal";
import { openGuestSheet } from "@/modules/guest/lib/open-sheet";
import { ease, going } from "./film";
import { GiftIcon, ReplyIcon } from "./icons";
import { ART } from "./palette";
import { Settle } from "./Settle";
import { GoldBud, Heading } from "./text";

type Line = { km: string; en: string };

const REPLY: Line[] = [
  { km: "ការឆ្លើយតបមួយ គ្រប់គ្រាន់សម្រាប់គ្រួសារទាំងមូល រហូតដល់ ១០ នាក់។", en: "One reply is enough for your whole family, up to 10 people." },
  { km: "បើមិនអាចចូលរួមបាន ក៏សូមជួយប្រាប់ផងដែរ។", en: "If you can't come, please let us know too." },
  { km: "អ្នកអាចសរសេរពាក្យជូនពរ ជាមួយការឆ្លើយតប។", en: "You can write your wishes with your reply." },
];
const CLOSED: Line[] = [{ km: "ការឆ្លើយតបតាមអនឡាញបានបិទហើយ។ សូមប្រាប់កូនកំលោះ កូនក្រមុំដោយផ្ទាល់។", en: "Online replies are closed. Please tell the couple directly." }];
const GIFT: Line[] = [
  { km: "ស្កេន KHQR ដោយកម្មវិធីធនាគារណាមួយ។", en: "Scan the KHQR with any banking app." },
  { km: "បើប្រើទូរស័ព្ទតែមួយ សូមរក្សាទុករូប KHQR រួចបើកវាក្នុងកម្មវិធីធនាគារ។", en: "On this same phone? Save the KHQR image, then open it in your banking app." },
  { km: "សូមពិនិត្យឈ្មោះអ្នកទទួល មុនពេលផ្ញើ។", en: "Check the receiver's name before you send." },
];

function Card({ side, art, km, en, lines, children }: { side?: "left" | "right"; art: ReactNode; km: string; en: string; lines: Line[]; children?: ReactNode }) {
  return (
    <Settle className="gl-know">
      <div data-from={side} className="gl-set gl-know-card">
        {art}
        <h3 className="text-[#6F5418]">
          <span lang="km" className="block font-moul text-[18px] leading-[1.95]">{km}</span>
          <span lang="en" className="block font-serif text-[25px] leading-[1.3] italic">{en}</span>
        </h3>
        <ul className="gl-know-lines">
          {lines.map((l) => <li key={l.en}><span lang="km" className="block leading-[1.9]">{l.km}</span><span lang="en" className="block leading-[1.6]">{l.en}</span></li>)}
        </ul>
        {children}
      </div>
    </Settle>
  );
}

/**
 * What a guest needs to know to reply and to send a gift, each with the button that does it. As
 * the cards come up the screen a lotus opens over the reply, and two petals part round a gold
 * bud over the gift; they close again on the way back. Without the host's KHQR there is no gift card.
 */
export function Know({ gift }: { gift: boolean }) {
  const { rsvpsOpen } = useContext(GuestPageContext);
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const stops = [...el.querySelectorAll<HTMLElement>(".gl-know-art")].map((art) => {
      const one = (name: string) => art.querySelector<HTMLElement>(name);
      const bud = one(".gl-key-bud"), half = one(".gl-key-half"), full = one(".gl-key-full"), lit = one(".gl-lit"), petals = [...art.querySelectorAll<HTMLElement>(".gl-know-petal")];
      const stop = going(art, { from: 0.9, to: 0.42 }, {
        lag: 120,
        draw: (at) => {
          if (bud && half && full) {
            bud.style.opacity = `${1 - ease(0.26, 0.48, at)}`;
            half.style.opacity = `${ease(0.12, 0.32, at) * (1 - ease(0.62, 0.86, at))}`;
            full.style.opacity = `${ease(0.46, 0.7, at)}`;
            art.style.setProperty("--grow", `${0.86 + ease(0, 1, at) * 0.14}`);
          }
          const out = ease(0.05, 0.9, at);
          for (const p of petals) p.style.transform = `rotate(${(78 - out * 78).toFixed(1)}deg) scale(${(0.7 + out * 0.3).toFixed(3)})`;
          if (lit) lit.style.opacity = `${ease(0.55, 1, at)}`;
        },
      });
      return () => { stop(); art.style.removeProperty("--grow"); for (const e of [bud, half, full, lit, ...petals]) e?.removeAttribute("style"); };
    });
    return () => { for (const stop of stops) stop(); };
  }, [reduced, gift]);

  return (
    <section id="gl-know" aria-labelledby="gl-know-title" className="gl-part">
      <Heading id="gl-know-title" km="សូមជ្រាបជូន" en="Good to know" />
      <div ref={box} className="gl-know-row" data-two={gift || undefined}>
        <Card
          side={gift ? "left" : undefined} km="ការឆ្លើយតប" en="Your reply" lines={rsvpsOpen ? REPLY : CLOSED}
          art={<span aria-hidden className="gl-know-art gl-know-flower"><img src={ART.full} width={1000} height={750} alt="" loading="lazy" className="gl-key-full" /><img src={ART.half} width={820} height={613} alt="" loading="lazy" className="gl-key-half" /><img src={ART.bud} width={560} height={650} alt="" loading="lazy" className="gl-key-bud" /></span>}
        >
          {rsvpsOpen && <button type="button" onClick={() => openGuestSheet("rsvp")} className="gl-btn gl-btn-gold w-full"><ReplyIcon /><span lang="km">ឆ្លើយតបឥឡូវនេះ</span><span lang="en">Reply now</span></button>}
        </Card>
        {gift && (
          <Card
            side="right" km="ចំណងដៃ" en="Sending a gift" lines={GIFT}
            art={<span aria-hidden className="gl-know-art gl-know-gold">{(["left", "right"] as const).map((s) => <i key={s} data-side={s}><img src={ART.petal} width={620} height={198} alt="" loading="lazy" className="gl-know-petal" /></i>)}<GoldBud className="gl-know-bud" /></span>}
          >
            <button type="button" onClick={() => openGuestSheet("gift")} className="gl-btn gl-btn-line w-full"><GiftIcon /><span lang="km">បើកមើល KHQR</span><span lang="en">Open the KHQR</span></button>
          </Card>
        )}
      </div>
    </section>
  );
}
