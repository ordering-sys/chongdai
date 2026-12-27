"use client";
/* eslint-disable @next/next/no-img-element -- host-uploaded KHQR image; static design art sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { useContent } from "@/lib/i18n";
import type { Invitation } from "@/lib/mock-data";
import { saveImage } from "@/lib/save-image";
import { guestContent } from "@/modules/guest/content";
import { ease, going, mix } from "./film";
import { SaveIcon } from "./icons";
import { ART } from "./palette";
import { Settle } from "./Settle";
import { Both, Heading } from "./text";

/** The lid when it is closed, and leaning back open (degrees). */
const CLOSED = 172, OPEN = 52;

/**
 * "The Royal Jewellery Box": the host's own KHQR, flat and still on white in a velvet tray. The
 * satin-lined lid lifts as the box comes up the screen and is back out of the way before the
 * code is high enough to scan; nothing is ever drawn over the code or its white margin. The
 * page never handles gift money.
 */
export function Gift({ invitation: inv }: { invitation: Invitation }) {
  const c = useContent(guestContent);
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const qr = inv.giftQrUrl;
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const lid = el.querySelector<HTMLElement>(".sn-lid")!;
    const stop = going(el, { from: 0.92, to: 0.36, edge: "top" }, {
      draw: (at) => { lid.style.transform = `rotateX(${mix(CLOSED, OPEN, ease(0, 0.86, at)).toFixed(2)}deg)`; },
    });
    return () => { stop(); lid.removeAttribute("style"); };
  }, [reduced]);
  if (!qr) return null;
  return (
    <div>
      <Heading km="ចំណងដៃ" en="Gift" id="sn-gift-title" />
      <div ref={box} className="sn-box">
        <span aria-hidden className="sn-lid"><img src={ART.box.lid} width={760} height={426} alt="" loading="lazy" decoding="async" /><span className="sn-lid-back"><img src={ART.jewel} width={320} height={368} alt="" loading="lazy" decoding="async" /></span></span>
        <img src={ART.box.tray} width={720} height={720} alt="" aria-hidden loading="lazy" decoding="async" className="sn-tray" />
        <span aria-hidden className="sn-hinge" data-side="left" /><span aria-hidden className="sn-hinge" data-side="right" />
        <div className="sn-code"><img src={qr} alt={c.qrAlt} loading="lazy" decoding="async" /></div>
        <img src={ART.jewel} width={320} height={368} alt="" aria-hidden loading="lazy" decoding="async" className="sn-clasp" />
      </div>
      <Settle className="mt-6 text-center">
        <p className="sn-rise text-[17px]"><Both km="ស្កេន KHQR ដើម្បីផ្ញើចំណងដៃ" en="Scan to send a gift" /></p>
        {(inv.giftNoteKm || inv.giftNoteEn) && <p className="sn-rise mx-auto mt-3 max-w-[360px] text-[16px] wrap-anywhere text-[#DEE8FA]"><Both km={inv.giftNoteKm} en={inv.giftNoteEn} /></p>}
        <button type="button" onClick={() => void saveImage(qr, `khqr-${inv.slug}`)} className="sn-btn sn-btn-line mx-auto mt-5"><SaveIcon size={21} />{c.save}</button>
        <p className="mx-auto mt-3 max-w-[330px] text-[13.5px] leading-[1.7] text-[#B9C6DC]">{c.never}</p>
      </Settle>
    </div>
  );
}

/** The bottom bar's gift sheet: the same box's velvet round the white card, wholly outside it. */
export function SnGiftQrFrame() {
  return <span aria-hidden className="sn-qr-frame" />;
}
