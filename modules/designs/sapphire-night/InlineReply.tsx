"use client";
/* eslint-disable @next/next/no-img-element -- host-uploaded KHQR image */

import { useContext, useRef } from "react";
import { motion, useInView } from "motion/react";
import { useReducedMotion } from "./useMedia";
import { EASE } from "@/components/motion/Motion";
import { cn } from "@/lib/cn";
import { useContent } from "@/lib/i18n";
import { saveImage } from "@/lib/save-image";
import type { Invitation } from "@/lib/mock-data";
import { guestContent } from "@/modules/guest/content";
import { DoorsOpenContext, GuestPageContext, GuestReveal } from "@/modules/guest/components/reveal";
import { RsvpForm } from "@/modules/guest/components/sheets/RsvpSheet";
import { SHEET_NAVY } from "@/modules/guest/components/sheets/sheet-theme";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { SAPPHIRE, SnScroll } from "./art";
import { SnBand, SnDivider, SnFramedCard, SnNudge, SnScanLight } from "./motion";

/** Lilies and petals thrown out from the panel's centre when a reply is sent. Fixed values, so server and browser agree. */
const BURST = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2 + 0.2;
  const reach = 110 + (i % 3) * 45;
  return {
    src: SAPPHIRE.art(i % 3 ? (`lily-petal-${1 + (i % 3)}` as "lily") : "lily"),
    width: i % 3 ? 18 : 34,
    x: Math.round(Math.cos(angle) * reach),
    y: Math.round(Math.sin(angle) * reach * 0.8),
    turn: (i % 2 ? 1 : -1) * (140 + i * 15),
    delay: (i % 4) * 0.05,
  };
});

/** The moment a reply is sent: lilies burst out from the centre of the panel, once. */
function ReplyBurst() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-10">
      {BURST.map((p, i) => (
        <motion.img
          key={i} src={p.src} alt="" draggable={false} className="absolute max-w-none"
          style={{ width: p.width, marginLeft: -p.width / 2, marginTop: -p.width / 2 }}
          initial={{ opacity: 0, transform: "translate(0px, 0px) rotate(0deg) scale(0.3)" }}
          animate={{ opacity: [0, 1, 0], transform: `translate(${p.x}px, ${p.y}px) rotate(${p.turn}deg) scale(1)` }}
          transition={{ duration: 1.4, delay: p.delay, ease: EASE }}
        />
      ))}
    </span>
  );
}

/**
 * The RSVP form straight in the page, under its heading; the bottom bar still
 * opens the same form in a sheet. The form sits on a soft glass panel: as it
 * scrolls into view a gold thread draws itself around the panel and the fields
 * rise in one by one (`.sn-rsvp` in app/globals.css). When a reply is sent,
 * lilies burst out from the panel.
 */
export function SnReply({ invitation: inv, guest, accent }: { invitation: Invitation; guest?: InvitedGuest; accent: string }) {
  const { demo, rsvpsOpen } = useContext(GuestPageContext);
  const opened = useContext(DoorsOpenContext);
  const c = useContent(guestContent);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const show = opened && inView;
  const reduce = useReducedMotion();
  return (
    <section>
      <SnBand km="ឆ្លើយតប" en="RSVP" accent={accent} />
      <SnScroll from="left" hold>
        <div ref={ref} className="mt-8 px-5 text-left">
          <div data-show={show || undefined} className="sn-rsvp relative rounded-[18px] bg-white/[0.035] px-5 py-6">
            {/* The gold thread around the panel. */}
            <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
              <defs>
                <linearGradient id="sn-rsvp-thread" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FBE9B0" />
                  <stop offset="50%" stopColor={accent} />
                  <stop offset="100%" stopColor="#8A6420" />
                </linearGradient>
              </defs>
              <motion.rect
                x="0.75" y="0.75" rx="17.5" fill="none" stroke="url(#sn-rsvp-thread)" strokeWidth="1.5"
                style={{ width: "calc(100% - 1.5px)", height: "calc(100% - 1.5px)" }}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={show ? { pathLength: 1, opacity: 1 } : undefined}
                transition={reduce ? { duration: 0 } : { pathLength: { duration: 1.8, ease: "easeInOut" }, opacity: { duration: 0.3 } }}
              />
            </svg>
            <div className="sn-rsvp-intro">
              <p lang="km" className="text-[16px] leading-[1.8]" style={{ color: "#F6EBD0" }}>សូមជូនដំណឹងពីការចូលរួមរបស់លោកអ្នក</p>
              <p lang="en" className="text-[12px]" style={{ color: SAPPHIRE.muted }}>Please let us know if you can join us</p>
            </div>
            <div className="mt-5">
              <RsvpForm invitation={inv} demo={demo} rsvpsOpen={rsvpsOpen} guest={guest} navy inline idPrefix="sn-rsvp" onClose={() => {}}>
                {(title, body) => (
                  <>
                    {title === c.rsvpClosedTitle && (
                      <p className="mb-3 text-[15px] font-semibold" style={{ color: SAPPHIRE.goldLight }}>{title}</p>
                    )}
                    {/* No title means the reply was just sent. */}
                    {title === undefined && <ReplyBurst />}
                    {body}
                  </>
                )}
              </RsvpForm>
            </div>
          </div>
        </div>
      </SnScroll>
    </section>
  );
}

export function SnGift({ invitation: inv, accent }: { invitation: Invitation; accent: string }) {
  const c = useContent(guestContent);
  if (!inv.giftQrUrl) return null;
  const qr = inv.giftQrUrl;
  return (
    <section>
      <SnBand km="ចំណងដៃ" en="Gift" accent={accent} />
      <SnScroll from="zoom"><SnFramedCard className="mx-11 mt-10 mb-10" cardClassName="p-3">
        <div className="relative overflow-hidden rounded-[8px]">
          <img src={qr} alt={c.qrAlt} loading="lazy" decoding="async" className="w-full" />
          <SnScanLight />
        </div>
      </SnFramedCard></SnScroll>
      <SnScroll from="right"><GuestReveal className="px-6">
        <p lang="km" className="text-[16px] leading-[1.8]" style={{ color: "#F6EBD0" }}>ស្កេន KHQR ដើម្បីផ្ញើចំណងដៃ</p>
        <p lang="en" className="text-[15px]" style={{ color: SAPPHIRE.muted }}>Scan to send a gift</p>
        {(inv.giftNoteKm || inv.giftNoteEn) && (
          <div className={cn("mt-3 rounded-card px-3.5 py-2.5 text-sm", SHEET_NAVY.note)}>
            {inv.giftNoteKm && <div lang="km" className="leading-[1.7]">{inv.giftNoteKm}</div>}
            {inv.giftNoteEn && <div lang="en" className="text-[13px] text-[#A9B6CC]">{inv.giftNoteEn}</div>}
          </div>
        )}
        <button
          type="button"
          onClick={() => void saveImage(qr, `khqr-${inv.slug}`)}
          className="mt-4 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-gold/60 px-5 text-[15px] font-semibold text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <SnNudge delay={1.8}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
            </svg>
          </SnNudge>
          {c.save}
        </button>
        <p className="mt-2 text-[11px] text-[#A9B6CC]">{c.never}</p>
      </GuestReveal></SnScroll>
      <SnDivider className="mt-8" width={210} />
    </section>
  );
}
