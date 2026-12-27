"use client";

import { useContext, useRef } from "react";
import { useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/khmer";
import type { Invitation, ScheduleItem } from "@/lib/mock-data";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { PartnerBlock, hasMapPin } from "@/modules/guest/components/sections";
import { RumdulCorner } from "./flora";
import { GcPinIcon } from "./icons";
import { GildedJoin, GildedRise, GildedSprig } from "./motion";
import { GOLD_INK, NIGHT } from "./night";
import { useScene } from "./scene";

/** Gilded Card's headings, programme, venue and buttons, in the card's inks. They move with the page (./scene). */

const GOLD = "#B08D3C";

/** A section's title: rumdul over it, the double rule meeting under it. `night`: on the navy cloth. */
export function GcHeading({ km, en, night }: { km: string; en: string; night?: boolean }) {
  return (
    <h2 className="mb-8 flex flex-col items-center text-center">
      <GildedSprig width={132} />
      <GildedRise className="flex flex-col items-center">
        <span lang="km" className="mt-1 font-moul text-[18px] leading-[1.9]" style={{ color: night ? "#F3DFA8" : NIGHT }}>{km}</span>
        <span lang="en" className="mt-0.5 font-serif text-[22px] italic" style={{ color: night ? "#F3DFA8" : GOLD_INK }}>{en}</span>
      </GildedRise>
      <GildedJoin className="mt-2.5 w-full" />
    </h2>
  );
}

/**
 * The order of ceremony: times in a narrow column of ink, a gold dot for each on the inner
 * rule, and one small light that keeps to the line the guest is reading, down and up.
 */
export function GcSchedule({ schedule }: { schedule: ScheduleItem[] }) {
  const ref = useScene<HTMLOListElement>({ from: [0, 0.72], to: [1, 0.6] });
  return (
    <ol ref={ref} className="gc-order">
      {schedule.length > 1 && <span aria-hidden className="gc-order-line"><i /><span /></span>}
      {schedule.map((ev, i) => <GcMoment key={ev.id ?? i} ev={ev} />)}
    </ol>
  );
}

function GcMoment({ ev }: { ev: ScheduleItem }) {
  const ref = useScene<HTMLLIElement>({ from: [0, 0.94], to: [0, 0.7] });
  return (
    <li ref={ref}>
      <div className="gc-order-time leading-[1.75] font-semibold" style={{ color: GOLD_INK }}>
        {ev.time && <><span lang="km" className="text-[13.5px]">{formatTime(ev.time, "km")}</span><span lang="en" className="font-serif text-[16px]">{formatTime(ev.time, "en")}</span></>}
      </div>
      <i aria-hidden />
      <div className="min-w-0 break-words">
        <div lang="km" className="text-[16px] leading-[1.75] font-semibold">{ev.titleKm || ev.titleEn}</div>
        <div lang="en" className="font-serif text-[17px] leading-[1.5]">{ev.titleEn || ev.titleKm}</div>
      </div>
    </li>
  );
}

/** The couple and their parents, side by side with a gold "&". */
export function GcCouple({ invitation: inv, ink }: { invitation: Invitation; ink: string }) {
  return (
    <GildedRise className="mt-7 grid">
      <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2">
        <div className="min-w-0"><PartnerBlock invitation={inv} side="groom" nameColor={ink} /></div>
        <span aria-hidden className="pt-6 font-serif text-2xl italic" style={{ color: GOLD }}>&amp;</span>
        <div className="min-w-0"><PartnerBlock invitation={inv} side="bride" nameColor={ink} /></div>
      </div>
    </GildedRise>
  );
}

const ARCH_RADIUS = "50% 50% 0 0 / 34% 34% 0 0";

/**
 * The venue: the map in an arched window like the portrait's, on its own ivory mat, with rumdul
 * in the corners above the arch. The first time it is seen the map comes down over the town.
 */
export function GcVenue({ invitation: inv }: { invitation: Invitation }) {
  const ref = useScene({ from: [0, 0.98], to: [0, 0.6] });
  const seen = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(seen, { once: true, margin: "0px 0px -80px 0px" });
  const reduce = useReducedMotion();
  const map = hasMapPin(inv);
  const place = inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn;
  if (!map && !place) return <DirectionsLink invitation={inv} className={GC_BUTTON + " w-full"} icon={<GcPinIcon size={20} />} />;
  return (
    <div ref={ref} className="mx-auto max-w-[620px]">
      <div ref={seen} className="relative bg-[#FFFDF8] p-2.5" style={{ boxShadow: `inset 0 0 0 1px ${GOLD}, 0 12px 26px -8px rgba(31,42,68,0.3)` }}>
        {map && (
          <div className="gc-map relative">
            <div className="gc-map-window relative overflow-hidden" style={{ borderRadius: ARCH_RADIUS }}>
              <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-full" pin={{ fill: GOLD, ink: NIGHT }} arrive={reduce ? undefined : opened && inView} />
            </div>
            <span aria-hidden className="gc-map-arch -inset-px border-[1.5px] border-b-0" style={{ borderRadius: ARCH_RADIUS, borderColor: GOLD }} />
            <span aria-hidden className="gc-map-arch inset-[5px] border border-b-0" style={{ borderRadius: ARCH_RADIUS, borderColor: `${GOLD}80` }} />
            <span aria-hidden className="gc-map-spray -left-1.5 h-[72px] w-[68px]"><RumdulCorner size={68} className="top-0 left-0" /></span>
            <span aria-hidden className="gc-map-spray -right-1.5 h-[72px] w-[68px] -scale-x-100"><RumdulCorner size={68} className="top-0 left-0" /></span>
          </div>
        )}
        <div className="flex flex-col items-center gap-0.5 px-3 pt-4 pb-2 text-center break-words" style={{ color: NIGHT }}>
          <span lang="km" className="text-[17px] leading-[1.7] font-bold">{inv.venueNameKm || inv.venueNameEn}</span>
          <span lang="en" className="font-serif text-[19px] leading-[1.4]">{inv.venueNameEn || inv.venueNameKm}</span>
          <span lang="km" className="mt-1 text-[13.5px] leading-[1.7] opacity-80">{inv.venueAddressKm || inv.venueAddressEn}</span>
          <span lang="en" className="mt-1 text-[14px] leading-[1.6] opacity-80">{inv.venueAddressEn || inv.venueAddressKm}</span>
          <DirectionsLink invitation={inv} className={cn(GC_BUTTON, "mt-3 w-full")} icon={<GcPinIcon size={20} />} />
        </div>
      </div>
    </div>
  );
}

/** Navy plate with a double gold edge and light gold ink: the card's one strong button. */
const GC_BUTTON =
  "flex min-h-12 items-center justify-center gap-2 bg-[#1F2A44] px-6 text-[15px] leading-[1.7] font-semibold text-[#F3DFA8] no-underline shadow-[inset_0_0_0_1px_#B08D3C,inset_0_0_0_3px_#1F2A44,inset_0_0_0_4px_#B08D3C80] cursor-pointer motion-safe:transition hover:brightness-115 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A44]";

/** "Add to calendar" in the card's quiet style: a gold outline on ivory, navy ink, the card's own calendar mark. */
export function GcCalendar({ invitation, url }: { invitation: Invitation; url: string }) {
  return (
    <AddToCalendar
      invitation={invitation}
      url={url}
      className="mx-auto mt-6 flex min-h-12 cursor-pointer items-center justify-center gap-2 bg-transparent px-6 text-[15px] leading-[1.7] font-semibold text-[#1F2A44] shadow-[inset_0_0_0_1px_#B08D3C,inset_0_0_0_3px_#FBF7EE,inset_0_0_0_4px_#B08D3C80] hover:bg-[#B08D3C14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A44]"
      icon={
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 6.5h16v13H4zM4 10.5h16M8.5 4v4M15.5 4v4" />
          <path d="M12 12.8l2 2-2 2-2-2Z" fill={GOLD} />
        </svg>
      }
    />
  );
}
