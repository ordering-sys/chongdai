/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation, ScheduleItem } from "@/lib/mock-data";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { hasMapPin, inviteText } from "@/modules/guest/components/sections";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { PaperSheet } from "./art";
import { GuestLine } from "./Gates";
import { OmCalendarIcon, OmClockIcon, OmPathIcon, ceremonyIcon } from "./icons";
import { ART, OM, fitWords } from "./palette";

/**
 * Orchid Mist's chapters that render on the server. Their entrances are the
 * guest page's reveal wrappers, which wait for the gate to open.
 */

/** A chapter's title: Khmer in Moul, English in italic serif, set to one side or the middle. */
export function OmHeading({ km, en, className, side = "center", id }: { km: string; en: string; className?: string; side?: "left" | "center" | "right"; id?: string }) {
  return (
    <GuestReveal className={cn(side === "center" ? "text-center" : side === "right" ? "text-right" : "text-left", className)}>
      <h2 id={id} style={{ color: OM.forest }}>
        <span lang="km" className="block font-moul text-[21px] leading-[1.9] text-balance">{km}</span>
        <span lang="en" className="block font-serif text-[34px] leading-[1.12] italic text-balance">{en}</span>
      </h2>
    </GuestReveal>
  );
}

/** A chapter's frame: generous space, and an id for links. */
export function Chapter({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={cn("relative scroll-mt-6 px-6", className)}>{children}</section>;
}

const hasParents = (inv: Invitation, s: "groom" | "bride") => {
  const p = inv.parents[s];
  return !!(p.fatherKm || p.motherKm || p.fatherEn || p.motherEn);
};
/** Whether there is anyone to name in the families chapter. */
export const anyParents = (inv: Invitation) => hasParents(inv, "groom") || hasParents(inv, "bride");

/**
 * Chapter 3, With Our Families: the groom's parents to the left and the bride's
 * to the right, stepping down the page like stones on a path, with an orchid
 * stem growing between them. No box: the names stand on the page itself.
 */
export function OmFamilies({ invitation: inv }: { invitation: Invitation }) {
  const both = hasParents(inv, "groom") && hasParents(inv, "bride");
  return (
    <div className="relative" style={{ color: OM.ink }}>
      {(["groom", "bride"] as const).filter((s) => hasParents(inv, s)).map((side) => {
        const p = inv.parents[side];
        const groom = side === "groom";
        return (
          <GuestReveal key={side} delay={groom ? 0 : 0.12} className={cn("relative", !both ? "text-center" : groom ? "w-[72%] text-left" : "mt-8 ml-auto w-[72%] text-right")}>
            <p className="text-[14px]" style={{ color: OM.botanical }}>
              <span lang="km" className="leading-[1.8]">{groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"}</span>
              <span lang="en">{groom ? "His parents" : "Her parents"}</span>
            </p>
            {p.fatherKm && <p lang="km" className="mt-1 text-[18px] leading-[1.8] font-semibold wrap-anywhere">{p.fatherKm}</p>}
            {p.motherKm && <p lang="km" className="text-[18px] leading-[1.8] font-semibold wrap-anywhere">{p.motherKm}</p>}
            {p.fatherEn && <p lang="en" className="mt-1 font-serif text-[23px] leading-snug wrap-anywhere">{p.fatherEn}</p>}
            {p.motherEn && <p lang="en" className="font-serif text-[23px] leading-snug wrap-anywhere">{p.motherEn}</p>}
          </GuestReveal>
        );
      })}
      {both && (
        <>
          <img src={ART.sprigA} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute top-[-6px] right-[-34px] w-[38%] rotate-[14deg] -scale-x-100" />
          <img src={ART.cluster} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute bottom-[-22px] left-[-52px] w-[41%] drop-shadow-[0_8px_10px_rgba(28,53,43,0.22)]" />
        </>
      )}
    </div>
  );
}

/**
 * Chapter 4, A Letter Among Orchids: a sheet of handmade cotton paper with the
 * invitation, a slip of vellum over its middle carrying the couple's full names,
 * and a cascade of orchids laid across its top corner. The guest is greeted by
 * name when the link is personal.
 */
export function OmLetter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const text = inviteText(type);
  const t = eventType(type);
  const km = khmerDateParts(inv.eventDate);
  const en = inv.eventDate && new Date(`${inv.eventDate}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <GuestReveal variant="blurUp" className="relative -mx-3">
      <PaperSheet>
        <div className="relative px-5 pt-[136px] pb-9 text-center">
          <p>
            <span lang="km" className="block font-moul text-[17px] leading-[1.9]" style={{ color: OM.botanical }}>{t.headingKm}</span>
            <span lang="en" className="block font-serif text-[21px] italic" style={{ color: OM.botanical }}>{t.headingEn}</span>
          </p>
          {guest && <p className="mt-5"><GuestLine guest={guest} /></p>}
          <p lang="km" className="mt-5 text-[15.5px] leading-[2.05]">{text.km}</p>
          <p lang="en" className="mt-5 font-serif text-[18px] leading-relaxed text-balance">{text.en}</p>

          <div className="om-vellum relative -mx-9 my-8 px-9 py-6">
            <p>
              <span lang="km" className="font-moul text-[21px] leading-[1.9] wrap-anywhere">{inv.groomKm}</span>
              <span lang="en" className="block font-serif leading-tight wrap-anywhere" style={{ fontSize: fitWords("31px", inv.groomEn, "100cqw - 110px", 16) }}>{inv.groomEn}</span>
              <span aria-hidden className="block font-serif text-[22px] leading-[1.35] italic" style={{ color: OM.champagneInk }}>&amp;</span>
              <span lang="km" className="font-moul text-[21px] leading-[1.9] wrap-anywhere">{inv.brideKm}</span>
              <span lang="en" className="block font-serif leading-tight wrap-anywhere" style={{ fontSize: fitWords("31px", inv.brideEn, "100cqw - 110px", 16) }}>{inv.brideEn}</span>
            </p>
          </div>

          <p className="flex flex-col items-center gap-0.5 text-[15px]">
            {inv.eventDate && (
              <>
                <span lang="km" className="leading-[1.9]">{km.weekday} ទី{km.day} {km.monthYear}</span>
                <span lang="en">{en}</span>
              </>
            )}
            {inv.startTime && (
              <>
                <span lang="km" className="leading-[1.9]">វេលា{formatTime(inv.startTime, "km")}</span>
                <span lang="en">at {formatTime(inv.startTime, "en")}</span>
              </>
            )}
            {(inv.venueNameKm || inv.venueNameEn) && (
              <>
                <span lang="km" className="mt-1 leading-[1.9] font-semibold wrap-anywhere">{inv.venueNameKm || inv.venueNameEn}</span>
                <span lang="en" className="mt-1 font-semibold wrap-anywhere">{inv.venueNameEn || inv.venueNameKm}</span>
              </>
            )}
          </p>
        </div>
      </PaperSheet>
      <img src={ART.cascadeMid} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute top-[-78px] left-[-46px] w-[54%] max-w-[225px] drop-shadow-[0_10px_12px_rgba(28,53,43,0.26)]" />
    </GuestReveal>
  );
}

/**
 * Chapter 5, Save Our Date: the day inside an open wreath of orchids and
 * eucalyptus on a fine champagne ring, in each language's own numerals. No
 * lunar date is invented. Then the hour and "add to calendar".
 */
export function OmDate({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  if (!inv.eventDate) return null;
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <div className="text-center" style={{ color: OM.ink }}>
      <GuestReveal variant="zoomOut" className="relative mx-auto -my-3 aspect-square w-[min(92cqw,410px)] [container-type:inline-size] max-w-none -translate-x-[2%]">
        <img src={ART.wreath} alt="" aria-hidden loading="lazy" className="absolute inset-0 size-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center pb-[10%] pl-[8%]">
          <span lang="km" className="text-[17px] leading-[1.8]">{km.weekday}</span>
          <span lang="en" className="font-serif text-[20px] italic">{en({ weekday: "long" })}</span>
          <span lang="km" className="font-khmer text-[24cqw] leading-[1.35] font-light" style={{ color: OM.forest }}>{km.day}</span>
          <span lang="en" className="font-serif text-[27cqw] leading-[1.02] lining-nums" style={{ color: OM.forest }}>{en({ day: "numeric" })}</span>
          <span lang="km" className="text-[clamp(14px,4.6cqw,18px)] leading-[1.8]">{km.monthYear}</span>
          <span lang="en" className="font-serif text-[clamp(15px,5.2cqw,21px)] lining-nums">{en({ month: "long", year: "numeric" })}</span>
        </div>
      </GuestReveal>
      {inv.startTime && (
        <GuestReveal className="mt-2 flex items-center justify-center gap-2 text-[16px]">
          <span style={{ color: OM.botanical }}><OmClockIcon size={20} /></span>
          <span lang="km" className="leading-[1.8]">{formatTime(inv.startTime, "km")}</span>
          <span lang="en">{formatTime(inv.startTime, "en")}</span>
        </GuestReveal>
      )}
      <GuestReveal delay={0.1}>
        <AddToCalendar
          invitation={inv}
          url={url}
          icon={<OmCalendarIcon size={20} />}
          className="mx-auto mt-4 flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-[#91AB92] bg-[#FCFCF8] px-6 text-[14.5px] font-semibold text-[#244936] transition-colors hover:bg-[#E7EEEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#365B46]"
        />
      </GuestReveal>
    </div>
  );
}

/** One period of a climbing stem (drawn once, repeated down the list), in the garden's green. */
const STEM = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='150' viewBox='0 0 36 150' fill='none'><path d='M18 0C28 25 28 50 18 75S8 125 18 150' stroke='#6E8F6F' stroke-width='2.2'/><path d='M18 0C28 25 28 50 18 75S8 125 18 150' stroke='#C5D6BE' stroke-width='.7' transform='translate(-.6)'/><path d='M25 38c5-7 8-8 11-8-1 5-5 9-11 8zM11 112c-5-7-8-8-11-8 1 5 5 9 11 8z' fill='#7E9D7E'/></svg>`,
)}")`;

/**
 * Chapter 7, The Garden Celebration: the day climbs an orchid stem. It starts
 * as a bud, and the flowers open wider as the hours go on. One column, so long
 * Khmer titles keep their room; each part has an icon chosen from its own title.
 */
export function OmSchedule({ schedule }: { schedule: ScheduleItem[] }) {
  const n = schedule.length;
  return (
    <div className="relative" style={{ color: OM.ink }}>
      <span aria-hidden className="absolute top-3 bottom-6 left-[6px] w-9" style={{ backgroundImage: STEM, backgroundRepeat: "repeat-y" }} />
      <GuestStagger as="ol" stagger={0.12} className="relative flex flex-col gap-9">
        {schedule.map((item, i) => {
          const Icon = ceremonyIcon(item.titleEn, item.titleKm);
          const open = n < 2 ? 1 : i / (n - 1);
          return (
            <GuestStaggerItem as="li" key={item.id ?? i} className="grid grid-cols-[48px_1fr] items-start gap-4">
              <span aria-hidden className="flex h-12 items-center justify-center">
                {i === 0 && n > 1
                  ? <img src={ART.bud} alt="" className="h-9 w-auto drop-shadow-[0_3px_3px_rgba(28,53,43,0.3)]" />
                  : <img src={ART.bloom} alt="" className="max-w-none drop-shadow-[0_4px_4px_rgba(28,53,43,0.28)]" style={{ width: 36 + open * 22 }} />}
              </span>
              <div className="min-w-0 pt-0.5">
                <p className="flex items-center gap-2 text-[15px]" style={{ color: OM.botanical }}>
                  <Icon size={22} />
                  <span lang="km" className="leading-[1.8]">{formatTime(item.time, "km")}</span>
                  <span lang="en">{formatTime(item.time, "en")}</span>
                </p>
                <p lang="km" className="text-[18px] leading-[1.8] font-semibold wrap-anywhere">{item.titleKm || item.titleEn}</p>
                <p lang="en" className="mt-0.5 font-serif text-[23px] leading-snug wrap-anywhere">{item.titleEn || item.titleKm}</p>
              </div>
            </GuestStaggerItem>
          );
        })}
      </GuestStagger>
    </div>
  );
}

/**
 * Chapter 9, Meet Us in the Garden: the map laid on the page like a printed
 * plan (only when the host has pinned it), its credit left clear, then the
 * venue's name and address, and one clear "directions" action.
 */
export function OmVenue({ invitation: inv }: { invitation: Invitation }) {
  const map = hasMapPin(inv);
  return (
    <GuestReveal className="relative text-center">
      {map && (
        <div className="relative -mx-6 overflow-hidden [&>*]:!rounded-none">
          <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-72" />
        </div>
      )}
      <div className={cn("relative", map ? "pt-7" : "pt-1")} style={{ color: OM.ink }}>
        <p lang="km" className="text-[20px] leading-[1.8] font-bold wrap-anywhere">{inv.venueNameKm || inv.venueNameEn}</p>
        <p lang="en" className="font-serif text-[27px] leading-snug wrap-anywhere">{inv.venueNameEn || inv.venueNameKm}</p>
        {(inv.venueAddressKm || inv.venueAddressEn) && (
          <>
            <p lang="km" className="mt-1.5 text-[14.5px] leading-[1.9] wrap-anywhere" style={{ color: OM.botanical }}>{inv.venueAddressKm || inv.venueAddressEn}</p>
            <p lang="en" className="mt-1.5 text-[14.5px] wrap-anywhere" style={{ color: OM.botanical }}>{inv.venueAddressEn || inv.venueAddressKm}</p>
          </>
        )}
        <DirectionsLink
          invitation={inv}
          icon={<OmPathIcon size={21} />}
          className="mx-auto mt-5 flex min-h-12 w-full max-w-[290px] items-center justify-center gap-2 rounded-full bg-[#365B46] px-6 text-[15.5px] font-semibold text-white no-underline transition-colors hover:bg-[#244936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#365B46]"
        />
      </div>
    </GuestReveal>
  );
}
