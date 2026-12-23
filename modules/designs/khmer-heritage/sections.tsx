import type { ReactNode } from "react";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatTime, khmerDateParts, toKhmerNumerals } from "@/lib/khmer";
import type { Invitation, ScheduleItem } from "@/lib/mock-data";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { hasMapPin, inviteText } from "@/modules/guest/components/sections";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { CrestRule, GoldRule, Medallion, PAPER, Rosette, SilkBand, TeakBoard } from "./art";
import { KhCalendarIcon, KhClockIcon, KhDirectionsIcon, KhPinIcon, ceremonyIcon } from "./icons";
import { KH, fitWords, initials } from "./palette";

/**
 * Khmer Heritage's chapters that render on the server. Their entrances are the
 * guest page's reveal wrappers, which wait for the gates to open.
 */

/** A chapter's title: the gilded crest between gold rules, Khmer in Moul, English in italic serif. */
export function KhHeading({ km, en, className, dark = false, id }: { km: string; en: string; className?: string; dark?: boolean; id?: string }) {
  return (
    <GuestReveal className={cn("flex flex-col items-center text-center", className)}>
      <CrestRule crestClassName="w-[18px]" />
      <h2 id={id} className="mt-3 flex flex-col items-center">
        <span lang="km" className="font-moul text-[18px] leading-[1.9]" style={{ color: dark ? KH.softGold : KH.emerald }}>{km}</span>
        <span lang="en" className="font-serif text-[26px] leading-tight italic" style={{ color: dark ? KH.parchment : KH.rosewood }}>{en}</span>
      </h2>
    </GuestReveal>
  );
}

/** A real kbach rosette in each corner of a card. */
function Corners({ size = "w-5" }: { size?: string }) {
  return (
    <>
      <Rosette className={cn("absolute top-2 left-2", size)} />
      <Rosette className={cn("absolute top-2 right-2", size)} />
      <Rosette className={cn("absolute bottom-2 left-2", size)} />
      <Rosette className={cn("absolute right-2 bottom-2", size)} />
    </>
  );
}

/** Ivory stationery with a fine double gold rule inside its edge. */
const RULED = { boxShadow: `inset 0 0 0 1px ${KH.gold}99, inset 0 0 0 4px ${KH.silk}, inset 0 0 0 5px ${KH.gold}4D` };
const CARD_SHADOW = "shadow-[0_24px_48px_-24px_rgba(48,37,28,0.5),0_0_0_1px_rgba(180,147,81,0.28)]";

/** Chapter 3, Our Families: both sets of parents, the groom's side first as is customary. */
export function KhFamilies({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => {
    const p = inv.parents[s];
    return p.fatherKm || p.motherKm || p.fatherEn || p.motherEn;
  });
  if (sides.length === 0) return null;
  return (
    <GuestReveal className={cn("relative p-2", CARD_SHADOW)} style={PAPER}>
      <div className="relative px-5 py-9" style={RULED}>
        <Corners size="w-4" />
        <div className={cn("grid gap-7", sides.length === 2 && "grid-cols-2 gap-3")}>
          {sides.map((side, i) => {
            const p = inv.parents[side];
            const groom = side === "groom";
            return (
              <div key={side} className={cn("flex min-w-0 flex-col items-center text-center", i === 1 && "border-l border-[#B49351]/35 pl-3")} style={{ color: KH.ink }}>
                <span lang="km" className="text-[13px] leading-[1.8] font-semibold" style={{ color: KH.goldInk }}>{groom ? "ខាងកូនប្រុស" : "ខាងកូនស្រី"}</span>
                <span lang="en" className="text-[13px] font-semibold" style={{ color: KH.goldInk }}>{groom ? "His parents" : "Her parents"}</span>
                <span aria-hidden className="my-3 size-1.5 rotate-45" style={{ background: KH.gold }} />
                {p.fatherKm && <span lang="km" className="text-[15px] leading-[1.8] font-semibold wrap-anywhere">{p.fatherKm}</span>}
                {p.motherKm && <span lang="km" className="text-[15px] leading-[1.8] font-semibold wrap-anywhere">{p.motherKm}</span>}
                {p.fatherEn && <span lang="en" className="font-serif text-[16px] leading-snug wrap-anywhere">{p.fatherEn}</span>}
                {p.motherEn && <span lang="en" className="mt-0.5 font-serif text-[16px] leading-snug wrap-anywhere">{p.motherEn}</span>}
              </div>
            );
          })}
        </div>
      </div>
    </GuestReveal>
  );
}

function DateLine({ date, time }: { date: string; time: string }) {
  const km = khmerDateParts(date);
  const en = new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <span lang="km" className="leading-[1.8] font-semibold">{km.weekday} ទី{km.day} {km.monthYear}</span>
      <span lang="en" className="font-semibold">{en}</span>
      {time && (
        <>
          <span lang="km" className="leading-[1.8]">វេលា{formatTime(time, "km")}</span>
          <span lang="en">at {formatTime(time, "en")}</span>
        </>
      )}
    </>
  );
}

/**
 * Chapter 4, The Formal Invitation: ivory stationery bound with a band of
 * emerald silk, the couple's gold seal as its clasp, a kbach rosette in each
 * corner and fine gold rules. The guest's name when the link is personal, the
 * invitation sentence for this kind of event, the couple, then the day, hour
 * and place.
 */
export function KhInvitationCard({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const text = inviteText(type);
  const t = eventType(type);
  return (
    <GuestReveal variant="blurUp" className={cn("relative mt-8 p-2", CARD_SHADOW)} style={PAPER}>
      {/* The silk binding across the head of the card, the seal holding it. */}
      <SilkBand className="absolute inset-x-0 top-[34px] h-[22px]" />
      <span className="absolute top-[45px] left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Medallion size={78} monogram={initials(inv.groomEn, inv.brideEn)} />
      </span>
      <div className="relative px-6 pt-[86px] pb-10 text-center" style={{ ...RULED, color: KH.ink }}>
        <Corners />
        <p className="flex flex-col items-center">
          <span lang="km" className="font-moul text-[17px] leading-[1.9]" style={{ color: KH.burgundy }}>{t.headingKm}</span>
          <span lang="en" className="font-serif text-[13px] tracking-[0.3em] uppercase" style={{ color: KH.burgundy }}>{t.headingEn}</span>
        </p>
        <GoldRule className="mx-auto mt-3 w-32" />
        {guest && (
          <div className="mx-auto mt-5 max-w-[300px] border-y px-3 py-3" style={{ borderColor: `${KH.gold}80` }}>
            <p lang="km" className="text-[12.5px] leading-[1.7]" style={{ color: KH.goldInk }}>សូមគោរពអញ្ជើញ</p>
            <p lang="en" className="text-[12.5px]" style={{ color: KH.goldInk }}>Specially invited</p>
            <p lang="km" className="mt-0.5 font-moul text-[16px] leading-[1.9] wrap-anywhere" style={{ color: KH.emerald }}>{guestNameKm(guest)}</p>
            <p lang="en" className="mt-0.5 font-serif text-[18px] italic wrap-anywhere" style={{ color: KH.emerald }}>{guestNameEn(guest)}</p>
          </div>
        )}
        <p lang="km" className="mt-5 text-[14.5px] leading-[2]">{text.km}</p>
        <p lang="en" className="mt-5 font-serif text-[16px] leading-relaxed italic">{text.en}</p>

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-start gap-3">
          {(["groom", "bride"] as const).map((side, i) => (
            <div key={side} className={cn("flex min-w-0 flex-col items-center", i === 1 && "col-start-3")}>
              <span lang="km" className="text-[13px] leading-[1.8]" style={{ color: KH.goldInk }}>{side === "groom" ? "កូនប្រុស" : "កូនស្រី"}</span>
              <span lang="km" className="mt-1 font-moul text-[17px] leading-[1.9] wrap-anywhere" style={{ color: KH.emerald }}>{side === "groom" ? inv.groomKm : inv.brideKm}</span>
              <span lang="en" className="font-serif leading-snug wrap-anywhere" style={{ color: KH.emerald, fontSize: fitWords("20px", side === "groom" ? inv.groomEn : inv.brideEn, "(min(100vw, 480px) - 150px) / 2", 15) }}>
                {side === "groom" ? inv.groomEn : inv.brideEn}
              </span>
            </div>
          ))}
          <span aria-hidden className="col-start-2 row-start-1 self-center font-serif text-2xl italic" style={{ color: KH.gold }}>&amp;</span>
        </div>

        <GoldRule className="mx-auto mt-7 w-32" />
        <p className="mt-5 flex flex-col items-center gap-1 text-[14px]">
          <span lang="km" className="leading-[1.8]">ក្នុងឱកាស{t.ceremonyKm}</span>
          <span lang="en">for the {t.ceremonyEn} celebration</span>
          {inv.eventDate && <DateLine date={inv.eventDate} time={inv.startTime} />}
          {(inv.venueNameKm || inv.venueNameEn) && (
            <>
              <span lang="km" className="mt-1 leading-[1.8] font-semibold wrap-anywhere" style={{ color: KH.emerald }}>{inv.venueNameKm || inv.venueNameEn}</span>
              <span lang="en" className="mt-1 font-semibold wrap-anywhere" style={{ color: KH.emerald }}>{inv.venueNameEn || inv.venueNameKm}</span>
            </>
          )}
        </p>
      </div>
    </GuestReveal>
  );
}

/** The week's day names, Sunday first, as Khmer calendars abbreviate them. */
const WEEK_KM = ["អា", "ច", "អ", "ពុ", "ព្រ", "សុ", "ស"];
const WEEK_EN = ["S", "M", "T", "W", "T", "F", "S"];

/**
 * Chapter 5, The Auspicious Day: the day set large inside a gilded lozenge (the
 * shape of the kbach crest), the weekday above and the month and year below, and
 * the week around it with the day marked, like a page torn from a wall calendar.
 * Each language has its own numerals and month; no lunar date is invented.
 * Then the hour and "add to calendar".
 */
export function KhAuspiciousDate({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  if (!inv.eventDate) return null;
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const dow = d.getUTCDay();
  const week = Array.from({ length: 7 }, (_, i) => new Date(d.getTime() + (i - dow) * 86_400_000).getUTCDate());
  return (
    <div className="flex flex-col items-center text-center" style={{ color: KH.ink }}>
      <GuestReveal variant="zoomOut" className="relative aspect-square w-[min(72vw,280px)]">
        {/* The lozenge: a square turned on its point, gilded edge, ivory face. */}
        <span aria-hidden className="absolute inset-[13%] rotate-45 shadow-[0_22px_40px_-20px_rgba(48,37,28,0.55)]" style={{ ...PAPER, boxShadow: `0 0 0 1.5px ${KH.gold}, 0 0 0 5px ${KH.silk}, 0 0 0 6px ${KH.gold}80, 0 22px 40px -20px rgba(48,37,28,0.55)` }} />
        <Rosette className="absolute top-[3%] left-1/2 w-7 -translate-x-1/2" />
        <Rosette className="absolute bottom-[3%] left-1/2 w-7 -translate-x-1/2" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span lang="km" className="text-[14px] leading-[1.8] font-semibold" style={{ color: KH.goldInk }}>{km.weekday}</span>
          <span lang="en" className="text-[11px] font-semibold tracking-[0.32em] uppercase" style={{ color: KH.goldInk }}>{en({ weekday: "long" })}</span>
          <span lang="km" className="font-moul text-[52px] leading-[1.6]" style={{ color: KH.emerald }}>{km.day}</span>
          <span lang="en" className="font-serif text-[68px] leading-[1.05]" style={{ color: KH.emerald }}>{en({ day: "numeric" })}</span>
          <span lang="km" className="text-[14px] leading-[1.8]">{km.monthYear}</span>
          <span lang="en" className="mt-1 text-[11.5px] tracking-[0.26em] uppercase">{en({ month: "long", year: "numeric" })}</span>
        </div>
      </GuestReveal>

      <GuestReveal delay={0.15} className="mt-7 w-full max-w-[320px]">
        <ol aria-hidden className="grid grid-cols-7 gap-1 border-y py-2.5" style={{ borderColor: `${KH.gold}66` }}>
          {week.map((n, i) => {
            const day = i === dow;
            return (
              <li key={i} className="flex flex-col items-center gap-1">
                <span lang="km" className="text-[12px] leading-[1.7]" style={{ color: KH.goldInk }}>{WEEK_KM[i]}</span>
                <span lang="en" className="text-[11px] font-semibold" style={{ color: KH.goldInk }}>{WEEK_EN[i]}</span>
                <span className="relative flex size-8 items-center justify-center text-[14px] font-semibold" style={{ color: day ? KH.silk : KH.ink }}>
                  {day && <span className="absolute inset-[3px] rotate-45" style={{ background: KH.jade, boxShadow: `0 0 0 1px ${KH.champagne}` }} />}
                  <span lang="km" className="relative">{toKhmerNumerals(n)}</span>
                  <span lang="en" className="relative">{n}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </GuestReveal>

      {inv.startTime && (
        <GuestReveal delay={0.25} className="mt-5 flex items-center gap-2">
          <span style={{ color: KH.goldInk }}><KhClockIcon size={18} /></span>
          <span lang="km" className="text-[16px] leading-[1.8] font-semibold">{formatTime(inv.startTime, "km")}</span>
          <span lang="en" className="font-serif text-[20px] italic">{formatTime(inv.startTime, "en")}</span>
        </GuestReveal>
      )}
      <GuestReveal delay={0.3}>
        <AddToCalendar
          invitation={inv}
          url={url}
          icon={<KhCalendarIcon size={18} />}
          className="mx-auto mt-4 flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#B49351] bg-[#FBF6E9] px-5 text-[13.5px] font-semibold text-[#123F35] transition-colors hover:bg-[#F3E8CF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174E40]"
        />
      </GuestReveal>
    </div>
  );
}

/**
 * Chapter 7, The Ceremonies: the day's programme down a ribbon of emerald silk,
 * a gilded rosette at each moment, and beside it the hour and the ceremony with
 * an icon chosen from its own title (a plain blossom when nothing matches).
 * One column, so long Khmer titles keep their room.
 */
export function KhSchedule({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <div className="relative">
      <SilkBand vertical className="absolute top-2 bottom-2 left-[19px] w-[10px]" />
      <GuestStagger as="ol" stagger={0.14} className="relative flex flex-col gap-5">
        {schedule.map((item, i) => {
          const Icon = ceremonyIcon(item.titleEn, item.titleKm);
          return (
            <GuestStaggerItem as="li" key={item.id ?? i} className="grid grid-cols-[48px_1fr] items-center gap-3">
              <span className="flex justify-center">
                <Rosette className="w-[30px]" />
              </span>
              <div className="relative min-w-0 px-4 py-3.5 shadow-[0_14px_28px_-18px_rgba(48,37,28,0.5),0_0_0_1px_rgba(180,147,81,0.3)]" style={{ ...PAPER, color: KH.ink }}>
                <p className="flex flex-wrap items-center gap-x-2" style={{ color: KH.goldInk }}>
                  <span style={{ color: KH.jade }}><Icon size={20} /></span>
                  <span lang="km" className="text-[13px] leading-[1.8] font-semibold whitespace-nowrap">{formatTime(item.time, "km")}</span>
                  <span lang="en" className="text-[13px] font-semibold whitespace-nowrap">{formatTime(item.time, "en")}</span>
                </p>
                <p lang="km" className="mt-0.5 text-[15.5px] leading-[1.8] font-semibold wrap-anywhere">{item.titleKm || item.titleEn}</p>
                <p lang="en" className="mt-0.5 font-serif text-[18px] leading-snug wrap-anywhere">{item.titleEn || item.titleKm}</p>
              </div>
            </GuestStaggerItem>
          );
        })}
      </GuestStagger>
    </div>
  );
}

/**
 * Chapter 9, The Venue: the place under a carved teak header: the map (when the
 * host has pinned it) in a gold fillet, the venue's name, address and hour, and
 * one clear "directions" action in emerald.
 */
export function KhVenue({ invitation: inv }: { invitation: Invitation }) {
  return (
    <GuestReveal className={cn("relative overflow-hidden", CARD_SHADOW)} style={PAPER}>
      <TeakBoard className="h-12">
        <span className="flex h-full items-center justify-center" style={{ color: KH.champagne }}><KhPinIcon size={22} /></span>
      </TeakBoard>
      {hasMapPin(inv) && (
        <div className="relative m-3 mb-0 p-[3px]" style={{ boxShadow: `0 0 0 1px ${KH.gold}, inset 0 0 0 3px ${KH.silk}` }}>
          <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-52" />
        </div>
      )}
      <div className="flex flex-col items-center px-6 pt-5 pb-7 text-center" style={{ color: KH.ink }}>
        <p lang="km" className="text-[17px] leading-[1.8] font-bold wrap-anywhere" style={{ color: KH.emerald }}>{inv.venueNameKm || inv.venueNameEn}</p>
        <p lang="en" className="font-serif text-[22px] leading-snug wrap-anywhere" style={{ color: KH.emerald }}>{inv.venueNameEn || inv.venueNameKm}</p>
        {(inv.venueAddressKm || inv.venueAddressEn) && (
          <>
            <p lang="km" className="mt-1.5 text-[13.5px] leading-[1.8] wrap-anywhere" style={{ color: "#5A4A3A" }}>{inv.venueAddressKm || inv.venueAddressEn}</p>
            <p lang="en" className="mt-1.5 text-[13.5px] wrap-anywhere" style={{ color: "#5A4A3A" }}>{inv.venueAddressEn || inv.venueAddressKm}</p>
          </>
        )}
        {inv.startTime && (
          <p className="mt-2 flex items-center gap-1.5 text-[13.5px] font-semibold" style={{ color: KH.goldInk }}>
            <KhClockIcon size={15} />
            <span lang="km" className="leading-[1.8]">{formatTime(inv.startTime, "km")}</span>
            <span lang="en">{formatTime(inv.startTime, "en")}</span>
          </p>
        )}
        <DirectionsLink
          invitation={inv}
          icon={<KhDirectionsIcon size={18} />}
          className="mt-5 flex min-h-12 w-full max-w-[280px] items-center justify-center gap-2 rounded-full bg-[#174E40] px-6 text-[15px] font-semibold text-white no-underline shadow-[0_10px_20px_-10px_rgba(16,46,39,0.7),inset_0_1px_0_rgba(229,208,154,0.35)] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174E40]"
        />
      </div>
    </GuestReveal>
  );
}

/** A chapter's frame: generous space and an id for the bar's links. */
export function Chapter({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={cn("relative scroll-mt-6 px-6", className)}>{children}</section>;
}
