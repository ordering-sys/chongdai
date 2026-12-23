import type { ReactNode } from "react";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import type { EventType } from "@/lib/event-types";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation, ScheduleItem } from "@/lib/mock-data";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { hasMapPin } from "@/modules/guest/components/sections";
import { CancelWaves, InkRule, LetterPaper, Postmark, WeddingStamp } from "./art";
import { ceremonyIcon, PlCalendarIcon, PlClockIcon, PlPlanIcon } from "./icons";
import { BUTTON, PL, type Names } from "./palette";
import { TurnOver } from "./TurnOver";

/**
 * The chapters that render on the server. Their entrances are the guest page's
 * reveal wrappers, which wait for the letter to be opened.
 */

/** A chapter's title, written from the left margin and underlined with the letter's one blue line. */
export function PlHeading({ km, en, className, side = "left", id }: { km: string; en: string; className?: string; side?: "left" | "center" | "right"; id?: string }) {
  return (
    <GuestReveal className={cn(side === "center" ? "text-center" : side === "right" ? "text-right" : "text-left", className)}>
      <h2 id={id} style={{ color: PL.deep }}>
        <span lang="km" className="block font-moul text-[21px] leading-[1.9] text-balance">{km}</span>
        <span lang="en" className="block font-serif text-[clamp(30px,9cqw,36px)] leading-[1.12] text-balance">{en}</span>
      </h2>
      <InkRule className={cn("mt-2.5 max-w-24", side === "center" ? "mx-auto" : side === "right" && "ml-auto")} />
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

/** Chapter 3, With Our Families: the two families side by side, as names are set at the head of a letter, with the blue line between them. */
export function PlFamilies({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => hasParents(inv, s));
  return (
    <div className={cn("relative grid gap-x-4", sides.length === 2 && "grid-cols-[1fr_1px_1fr]")} style={{ color: PL.ink }}>
      {sides.map((side, i) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <GuestReveal key={side} delay={i * 0.12} className={cn("min-w-0", i === 1 && "col-start-3")}>
            <p className="text-[13.5px]" style={{ color: PL.french }}>
              <span lang="km" className="block leading-[1.8]">{groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"}</span>
              <span lang="en" className="block font-serif text-[16px] italic">{groom ? "His parents" : "Her parents"}</span>
            </p>
            {p.fatherKm && <p lang="km" className="mt-1.5 text-[16.5px] leading-[1.8] font-semibold wrap-anywhere">{p.fatherKm}</p>}
            {p.motherKm && <p lang="km" className="text-[16.5px] leading-[1.8] font-semibold wrap-anywhere">{p.motherKm}</p>}
            {p.fatherEn && <p lang="en" className="mt-2 font-serif text-[20px] leading-snug wrap-anywhere">{p.fatherEn}</p>}
            {p.motherEn && <p lang="en" className="mt-0.5 font-serif text-[20px] leading-snug wrap-anywhere">{p.motherEn}</p>}
          </GuestReveal>
        );
      })}
      {sides.length === 2 && <span aria-hidden className="col-start-2 row-start-1 my-1 w-[1.5px] rounded-full opacity-70" style={{ background: PL.french }} />}
    </div>
  );
}

/**
 * Chapter 5, Save Our Date: the day inside a postal cancellation, in each
 * language's own numerals, struck across the couple's stamp. It is the event's
 * date, never a made-up day of posting. Then the hour and "add to calendar".
 */
export function PlDate({ invitation: inv, names, type, url }: { invitation: Invitation; names: Names; type: EventType; url: string }) {
  if (!inv.eventDate) return null;
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <div style={{ color: PL.ink }}>
      <div className="relative -mx-2 pt-6">
        <GuestReveal delay={0.05} className="absolute -top-9 right-0 w-[33%] max-w-36 rotate-[5deg]">
          <WeddingStamp names={names} date={inv.eventDate} className="drop-shadow-[0_6px_8px_rgba(32,54,76,0.18)]" />
        </GuestReveal>
        <GuestReveal variant="zoomOut" delay={0.2} className="relative w-[73%] max-w-[330px]">
          <CancelWaves className="absolute top-[1%] left-[86%] h-[17%] w-[62%]" />
          <Postmark id="pl-date" names={names} type={type} className="w-full -rotate-[5deg]" style={{ color: PL.french }}>
            <span className="text-[15.5px]" style={{ color: PL.deep }}>
              <span lang="km" className="block leading-[1.7]">{km.weekday}</span>
              <span lang="en" className="block font-serif text-[19px] italic">{en({ weekday: "long" })}</span>
            </span>
            <span className="flex items-baseline justify-center gap-[3cqw]" style={{ color: PL.deep }}>
              <span lang="km" className="font-khmer text-[clamp(58px,19cqw,84px)] leading-[1.35] font-medium">{km.day}</span>
              <span lang="en" className="font-serif text-[clamp(70px,23cqw,100px)] leading-[1.05] lining-nums">{en({ day: "numeric" })}</span>
            </span>
            <span className="text-[14.5px]" style={{ color: PL.deep }}>
              <span lang="km" className="block leading-[1.7]">{km.monthYear}</span>
              <span lang="en" className="block font-serif text-[18px] lining-nums">{en({ month: "long", year: "numeric" })}</span>
            </span>
          </Postmark>
        </GuestReveal>
      </div>
      <GuestReveal className="mt-7 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        {inv.startTime && (
          <p className="flex items-center gap-2.5 text-[17px]">
            <span style={{ color: PL.french }}><PlClockIcon size={22} /></span>
            <span lang="km" className="leading-[1.8]">{formatTime(inv.startTime, "km")}</span>
            <span lang="en" className="font-serif text-[21px] lining-nums">{formatTime(inv.startTime, "en")}</span>
          </p>
        )}
        <AddToCalendar invitation={inv} url={url} icon={<PlCalendarIcon size={20} />} className={BUTTON.paper} />
      </GuestReveal>
    </div>
  );
}

/** "ម៉ោង ៧:០០ ព្រឹក" → the hour and its part of the day, to stand under each other in the margin. */
function marginTime(time: string, lang: "km" | "en"): [string, string] {
  const [hour, ...rest] = formatTime(time, lang).replace(/^ម៉ោង\s*/, "").split(" ");
  return [hour, rest.join(" ")];
}

/**
 * Chapter 7, Our Itinerary: a page from a French exercise book. The hours stand
 * in the margin, the blue line runs beside them, and every line of text sits on
 * a ruled one (32 px, the ruling in theme.css).
 */
export function PlItinerary({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <GuestReveal className="relative -mr-6 -ml-3 bg-[#FDFBF6] shadow-[0_1px_1.5px_rgba(32,54,76,0.2),0_16px_26px_-14px_rgba(32,54,76,0.3)]" >
      <div className="pl-ruled relative py-8 pr-5 pl-3" style={{ color: PL.ink }}>
        <span aria-hidden className="absolute inset-y-0 left-[88px] w-[1.5px]" style={{ background: PL.french }} />
        <GuestStagger as="ol" stagger={0.14} className="relative flex flex-col gap-8">
          {schedule.map((item, i) => {
            const Icon = ceremonyIcon(item.titleEn, item.titleKm);
            const km = marginTime(item.time, "km"), en = marginTime(item.time, "en");
            return (
              <GuestStaggerItem as="li" key={item.id ?? i} className="grid grid-cols-[66px_1fr] gap-x-6">
                <p className="text-right" style={{ color: PL.deep }}>
                  <span lang="km" className="block text-[20px] leading-8 font-semibold">{km[0]}</span>
                  <span lang="km" className="block text-[13.5px] leading-8">{km[1]}</span>
                  <span lang="en" className="block font-serif text-[22px] leading-8 lining-nums">{en[0]}</span>
                  <span lang="en" className="block text-[13px] leading-8 tracking-wide">{en[1]}</span>
                </p>
                <div className="flex min-w-0 gap-3">
                  <div className="min-w-0 flex-1">
                    <p lang="km" className="text-[17.5px] leading-8 font-semibold wrap-anywhere">{item.titleKm || item.titleEn}</p>
                    <p lang="en" className="font-serif text-[20px] leading-8 wrap-anywhere">{item.titleEn || item.titleKm}</p>
                  </div>
                  <span className="mt-1" style={{ color: PL.french }}><Icon size={25} /></span>
                </div>
              </GuestStaggerItem>
            );
          })}
        </GuestStagger>
      </div>
    </GuestReveal>
  );
}

/**
 * Chapter 9, The Address: the reverse of a postcard. The venue is written on the
 * address lines beside a stamp, the street plan is printed below it (only when
 * the host has pinned it), and one clear action gives directions.
 */
export function PlVenue({ invitation: inv, names }: { invitation: Invitation; names: Names }) {
  const map = hasMapPin(inv);
  const lines: { km: string; en: string; strong?: boolean }[] = [
    { km: inv.venueNameKm || inv.venueNameEn, en: inv.venueNameEn || inv.venueNameKm, strong: true },
    { km: inv.venueAddressKm || inv.venueAddressEn, en: inv.venueAddressEn || inv.venueAddressKm },
  ].filter((l) => l.km);
  return (
    <TurnOver className="relative -mx-3">
      <LetterPaper>
        <div className="px-3 pt-3 pb-2">
          <div className="flex items-start justify-between gap-4">
            <address className="min-w-0 flex-1 pt-1 not-italic">
              {lines.map((l) => (
                <span key={l.km} className="mb-2 block border-b border-dotted border-[#426587]/70 pb-2">
                  <span lang="km" className={cn("block leading-[1.75] wrap-anywhere", l.strong ? "text-[18px] font-bold" : "text-[14.5px]")}>{l.km}</span>
                  <span lang="en" className={cn("block leading-snug wrap-anywhere", l.strong ? "font-serif text-[23px]" : "text-[14.5px]")}>{l.en}</span>
                </span>
              ))}
            </address>
            <WeddingStamp names={names} date={inv.eventDate} className="w-[74px] shrink-0 rotate-2" />
          </div>
          {map && (
            <div className="mt-3 border border-[#426587]/50 p-1 [&>*]:!rounded-none">
              <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: PL.deep, ink: PL.porcelain }} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-60" />
            </div>
          )}
          <DirectionsLink invitation={inv} icon={<PlPlanIcon size={21} />} className={cn(BUTTON.ink, "mt-4 mb-2")} />
        </div>
      </LetterPaper>
    </TurnOver>
  );
}
