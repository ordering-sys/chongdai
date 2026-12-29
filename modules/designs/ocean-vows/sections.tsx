/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties, ReactNode } from "react";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation, ScheduleItem } from "@/lib/mock-data";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { GuestGreeting, hasMapPin, inviteText } from "@/modules/guest/components/sections";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { Pearl, TideLine } from "./art";
import { DateRing } from "./DateRing";
import { OvCalendarIcon, OvClockIcon, OvDirectionsIcon, OvPinIcon, scheduleIcon } from "./icons";
import { ART, OV, fitWords } from "./palette";
import { Programme } from "./Programme";
import { Rise } from "./Rise";

/**
 * Ocean Vows' chapters, rendered on the server. What moves with the scroll sits in small client
 * wrappers: ./Rise, ./DateRing and ./Programme.
 */

/**
 * Handmade pearl-white paper: a fine fibre grain (an SVG noise, very faint), a
 * warmer edge, and a soft daylight at the top. Used for the stationery chapters.
 */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.45 0 0 0 0 0.38 0 0 0 0 0.28 0 0 0 0.09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
export const PAPER: CSSProperties = {
  backgroundColor: OV.pearl,
  backgroundImage: `${GRAIN}, radial-gradient(120% 60% at 50% 0%, #FFFFFF, transparent 70%), radial-gradient(140% 100% at 50% 50%, transparent 62%, rgba(233,221,202,0.55))`,
};

/** A chapter's title: a small pearl, the Khmer title in Moul, the English in italic serif, a tide line under. */
export function OvHeading({ km, en, className }: { km: string; en: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center text-center", className)}>
      <Rise from="drop"><Pearl size={14} /></Rise>
      <Rise hold="mt-2">
        <h2 className="flex flex-col items-center" style={{ color: OV.deep }}>
          <span lang="km" className="font-moul text-[19px] leading-[1.9]">{km}</span>
          <span lang="en" className="font-serif text-[28px] leading-tight italic">{en}</span>
        </h2>
      </Rise>
      <Rise draw hold="mt-3"><TideLine className="w-32" /></Rise>
    </div>
  );
}

/** Chapter 3, With Our Families: both sets of parents on pearl stationery, the groom's side first as is customary. */
export function OvFamilies({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => {
    const p = inv.parents[s];
    return p.fatherKm || p.motherKm || p.fatherEn || p.motherEn;
  });
  if (sides.length === 0) return null;
  return (
    <Rise from="lay" className="relative px-6 py-9 shadow-[0_20px_44px_-24px_rgba(18,63,75,0.4),0_0_0_1px_rgba(184,160,120,0.3)]" style={PAPER}>
      <div className={cn("grid gap-6", sides.length === 2 && "grid-cols-2 gap-4")}>
        {sides.map((side) => {
          const p = inv.parents[side];
          const groom = side === "groom";
          return (
            <Rise key={side} from={groom ? "left" : "right"} hold="min-w-0" className="flex flex-col items-center text-center" style={{ color: OV.deep }}>
              <span lang="km" className="text-[13px] leading-[1.8]" style={{ color: OV.lagoon }}>{groom ? "ខាងកូនប្រុស" : "ខាងកូនស្រី"}</span>
              <span lang="en" className="font-serif text-[15px] italic" style={{ color: OV.lagoon }}>{groom ? "His parents" : "Her parents"}</span>
              <span aria-hidden className="my-2.5 h-px w-8" style={{ background: OV.champagne }} />
              {p.fatherKm && <span lang="km" className="text-[15px] leading-[1.8] font-semibold wrap-anywhere">{p.fatherKm}</span>}
              {p.motherKm && <span lang="km" className="text-[15px] leading-[1.8] font-semibold wrap-anywhere">{p.motherKm}</span>}
              {p.fatherEn && <span lang="en" className="font-serif text-[16px] leading-snug wrap-anywhere">{p.fatherEn}</span>}
              {p.motherEn && <span lang="en" className="font-serif text-[16px] leading-snug wrap-anywhere">{p.motherEn}</span>}
            </Rise>
          );
        })}
      </div>
    </Rise>
  );
}

const initial = (s: string) => (s.split(" ").at(-1) || s).charAt(0).toUpperCase();

/** The couple's initials under a small scallop shell. */
export function ShellMonogram({ groomEn, brideEn, className }: { groomEn: string; brideEn: string; className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex flex-col items-center", className)} style={{ color: OV.champagneInk }}>
      <img src={ART.shell} width={360} height={280} alt="" className="w-full drop-shadow-[0_3px_3px_rgba(18,63,75,0.22)]" />
      <span lang="en" className="lang-both mt-[0.15em] font-serif text-[1em] leading-none italic drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">
        {initial(groomEn)}&amp;{initial(brideEn)}
      </span>
    </span>
  );
}

/**
 * Chapter 4, You Are Invited: the formal invitation on handmade paper with a
 * fine double rule, the shell monogram at its head, the guest's name when the
 * link is personal, the invitation sentence for this kind of event, the couple
 * and their parents' wish, then the day, hour and place.
 */
export function OvInvitationCard({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const text = inviteText(type);
  const t = eventType(type);
  return (
    <Rise from="lay" className="relative p-2 shadow-[0_26px_50px_-24px_rgba(18,63,75,0.45)]" style={PAPER}>
      <div className="relative border px-6 pt-8 pb-9 text-center" style={{ borderColor: `${OV.champagne}B3`, boxShadow: `inset 0 0 0 4px ${OV.pearl}, inset 0 0 0 5px ${OV.champagne}59`, color: OV.deep }}>
        <ShellMonogram groomEn={inv.groomEn} brideEn={inv.brideEn} className="w-14 text-[17px]" />
        <p className="mt-3 flex flex-col items-center">
          <span lang="km" className="font-moul text-[15px] leading-[1.9]" style={{ color: OV.lagoon }}>សូមគោរពអញ្ជើញ</span>
          <span lang="en" className="font-serif text-[18px]" style={{ color: OV.lagoon }}>You are invited</span>
        </p>
        {guest && (
          <div className="mt-4 [&>div]:mx-auto [&>div]:bg-[#E5F2F0]/70">
            <GuestGreeting guest={guest} accent={OV.lagoon} />
          </div>
        )}
        <p lang="km" className="mt-5 text-[14.5px] leading-[2]">{text.km}</p>
        <p lang="en" className="mt-4 font-serif text-[16px] leading-relaxed italic">{text.en}</p>

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-start gap-3">
          {(["groom", "bride"] as const).map((side, i) => (
            <div key={side} className={cn("flex min-w-0 flex-col items-center", i === 1 && "col-start-3")}>
              <span lang="km" className="text-[13px] leading-[1.8]" style={{ color: OV.champagneInk }}>{side === "groom" ? "កូនប្រុស" : "កូនស្រី"}</span>
              <span lang="km" className="mt-1 font-moul text-[17px] leading-[1.9] wrap-anywhere">{side === "groom" ? inv.groomKm : inv.brideKm}</span>
              <span lang="en" className="font-serif leading-snug wrap-anywhere" style={{ fontSize: fitWords("19px", side === "groom" ? inv.groomEn : inv.brideEn, "(min(100vw, 480px) - 150px) / 2", 15) }}>{side === "groom" ? inv.groomEn : inv.brideEn}</span>
            </div>
          ))}
          <span aria-hidden className="col-start-2 row-start-1 self-center font-serif text-2xl italic" style={{ color: OV.champagne }}>&amp;</span>
        </div>

        <TideLine className="mx-auto mt-7 w-32" />
        <p className="mt-5 flex flex-col items-center gap-1 text-[14px]">
          <span lang="km" className="leading-[1.8]">នៅក្នុង{t.ceremonyKm}</span>
          <span lang="en">at the {t.ceremonyEn} celebration</span>
          {inv.eventDate && <DateLine date={inv.eventDate} time={inv.startTime} />}
          {(inv.venueNameKm || inv.venueNameEn) && (
            <>
              <span lang="km" className="leading-[1.8] font-semibold wrap-anywhere">{inv.venueNameKm || inv.venueNameEn}</span>
              <span lang="en" className="font-semibold wrap-anywhere">{inv.venueNameEn || inv.venueNameKm}</span>
            </>
          )}
        </p>
      </div>
    </Rise>
  );
}

function DateLine({ date, time }: { date: string; time: string }) {
  const km = khmerDateParts(date);
  const d = new Date(`${date}T00:00:00Z`);
  const en = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <span lang="km" className="leading-[1.8]">{km.weekday} ទី{km.day} {km.monthYear}{time && ` · ${formatTime(time, "km")}`}</span>
      <span lang="en">{en}{time && ` · ${formatTime(time, "en")}`}</span>
    </>
  );
}

/**
 * Chapter 5, Save the Date: the day set large inside a ring of pearls, the
 * weekday above and the month and year below, a small tide line under the
 * numeral. Each language has its own numerals and month. Then the hour and
 * "add to calendar".
 */
export function OvSaveTheDate({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  if (!inv.eventDate) return null;
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <div className="flex flex-col items-center text-center" style={{ color: OV.deep }}>
      <DateRing>
          <span lang="km" className="text-[14px] leading-[1.8]" style={{ color: OV.lagoon }}>{km.weekday}</span>
          <span lang="en" className="font-serif text-[17px] italic" style={{ color: OV.lagoon }}>{en({ weekday: "long" })}</span>
          <span lang="km" className="font-moul text-[56px] leading-[1.6]">{km.day}</span>
          <span lang="en" className="font-serif text-[72px] leading-[1.05]">{en({ day: "numeric" })}</span>
          <TideLine className="w-14" />
          <span lang="km" className="mt-1 text-[14px] leading-[1.8]">{km.monthYear}</span>
          <span lang="en" className="mt-1 text-[15px]">{en({ month: "long", year: "numeric" })}</span>
      </DateRing>
      {inv.startTime && (
        <Rise className="mt-6 flex items-center gap-2">
          <span style={{ color: OV.lagoon }}><OvClockIcon size={18} /></span>
          <span lang="km" className="text-[16px] leading-[1.8] font-semibold">{formatTime(inv.startTime, "km")}</span>
          <span lang="en" className="font-serif text-[20px] italic">{formatTime(inv.startTime, "en")}</span>
        </Rise>
      )}
      <Rise>
        <AddToCalendar
          invitation={inv}
          url={url}
          icon={<OvCalendarIcon size={18} />}
          className="mx-auto mt-4 flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#247C80] bg-[#FCFBF7] px-5 text-[13.5px] font-semibold text-[#123F4B] transition-colors hover:bg-[#E5F2F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C80]"
        />
      </Rise>
    </div>
  );
}

/**
 * Chapter 7, Our Celebration: the day's programme along a shoreline that winds
 * down the page, a pearl at each moment, the time and the title on alternate
 * sides with an icon chosen from the title. ./Programme moves it.
 */
export function OvSchedule({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <Programme count={schedule.length}>
      <ol className="relative flex flex-col gap-9">
        {schedule.map((item, i) => {
          const Icon = scheduleIcon(item.titleEn);
          const right = i % 2 === 1;
          return (
            <li key={item.id ?? i} className="grid grid-cols-[1fr_28px_1fr] items-center min-[360px]:grid-cols-[1fr_44px_1fr]" style={{ color: OV.deep }}>
              <Rise from={right ? "right" : "left"} hold={cn("min-w-0", right ? "col-start-3 row-start-1 pl-1.5 min-[360px]:pl-3" : "pr-1.5 min-[360px]:pr-3")} className={cn("flex flex-col", right ? "items-start text-left" : "items-end text-right")}>
                <span className="ov-moment-icon"><Icon size={20} /></span>
                <p className="mt-1 text-[14px] font-semibold whitespace-nowrap" style={{ color: OV.lagoonInk }}>
                  <span lang="km" className="leading-[1.8]">{formatTime(item.time, "km")}</span>
                  <span lang="en">{formatTime(item.time, "en")}</span>
                </p>
                <p lang="km" className="text-[15.5px] leading-[1.8] wrap-anywhere">{item.titleKm || item.titleEn}</p>
                <p lang="en" className="font-serif text-[18px] leading-snug wrap-anywhere">{item.titleEn || item.titleKm}</p>
              </Rise>
              <span className="col-start-2 row-start-1 flex justify-center">
                <Pearl size={16} />
              </span>
            </li>
          );
        })}
      </ol>
    </Programme>
  );
}

/**
 * Chapter 9, Meet Us Here: the place on pearl stationery: the map (when the
 * host has pinned it) under a fine champagne edge, the venue's name, the
 * address and the hour, and one clear "directions" action.
 */
export function OvVenue({ invitation: inv }: { invitation: Invitation }) {
  return (
    <Rise from="lay" className="relative overflow-hidden shadow-[0_22px_46px_-24px_rgba(18,63,75,0.45),0_0_0_1px_rgba(184,160,120,0.35)]" style={PAPER}>
      {hasMapPin(inv) && (
        <div className="relative border-b" style={{ borderColor: `${OV.champagne}80` }}>
          <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-52" />
        </div>
      )}
      <div className="flex flex-col items-center px-6 pt-6 pb-7 text-center" style={{ color: OV.deep }}>
        <span style={{ color: OV.lagoon }}><OvPinIcon size={26} /></span>
        <p lang="km" className="mt-2 text-[17px] leading-[1.8] font-bold wrap-anywhere">{inv.venueNameKm || inv.venueNameEn}</p>
        <p lang="en" className="mt-1 font-serif text-[21px] leading-snug wrap-anywhere">{inv.venueNameEn || inv.venueNameKm}</p>
        {(inv.venueAddressKm || inv.venueAddressEn) && (
          <>
            <p lang="km" className="mt-1.5 text-[13.5px] leading-[1.8] opacity-80 wrap-anywhere">{inv.venueAddressKm || inv.venueAddressEn}</p>
            <p lang="en" className="mt-1.5 text-[13.5px] opacity-80 wrap-anywhere">{inv.venueAddressEn || inv.venueAddressKm}</p>
          </>
        )}
        {inv.startTime && (
          <p className="mt-2 flex items-center gap-1.5 text-[13.5px]" style={{ color: OV.lagoon }}>
            <OvClockIcon size={15} />
            <span lang="km" className="leading-[1.8]">{formatTime(inv.startTime, "km")}</span>
            <span lang="en">{formatTime(inv.startTime, "en")}</span>
          </p>
        )}
        <DirectionsLink
          invitation={inv}
          icon={<OvDirectionsIcon size={18} />}
          className="mt-5 flex min-h-12 w-full max-w-[280px] items-center justify-center gap-2 rounded-full bg-[#247C80] px-6 text-[15px] font-semibold text-white no-underline shadow-[0_8px_18px_-8px_rgba(18,63,75,0.6)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C80]"
        />
      </div>
    </Rise>
  );
}

/** A chapter's frame: generous space, an id for the bar's links, and its preview marker. */
export function Chapter({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={cn("relative scroll-mt-6 px-6", className)}>{children}</section>;
}

