import type { CSSProperties, ReactNode } from "react";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation, ScheduleItem } from "@/lib/mock-data";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { GuestGreeting, hasMapPin, inviteText } from "@/modules/guest/components/sections";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { Pearl, Scallop, TideLine } from "./art";
import { OvCalendarIcon, OvClockIcon, OvDirectionsIcon, OvPinIcon, scheduleIcon } from "./icons";
import { OV, fitWords } from "./palette";

/**
 * Ocean Vows' chapters, rendered on the server; their entrances are the guest
 * page's reveal wrappers, which wait for the cover to open.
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
    <GuestReveal className={cn("flex flex-col items-center text-center", className)}>
      <Pearl id={`ov-h-${en.replace(/\W/g, "")}`} size={12} />
      <h2 className="mt-2 flex flex-col items-center" style={{ color: OV.deep }}>
        <span lang="km" className="font-moul text-[18px] leading-[1.9]">{km}</span>
        <span lang="en" className="font-serif text-[26px] leading-tight italic">{en}</span>
      </h2>
      <TideLine className="mt-3 w-28" />
    </GuestReveal>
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
    <GuestReveal className="relative px-6 py-9 shadow-[0_20px_44px_-24px_rgba(18,63,75,0.4),0_0_0_1px_rgba(184,160,120,0.3)]" style={PAPER}>
      <div className={cn("grid gap-6", sides.length === 2 && "grid-cols-2 gap-4")}>
        {sides.map((side) => {
          const p = inv.parents[side];
          const groom = side === "groom";
          return (
            <div key={side} className="flex min-w-0 flex-col items-center text-center" style={{ color: OV.deep }}>
              <span lang="km" className="text-[13px] leading-[1.8]" style={{ color: OV.lagoon }}>{groom ? "ខាងកូនប្រុស" : "ខាងកូនស្រី"}</span>
              <span lang="en" className="font-serif text-[15px] italic" style={{ color: OV.lagoon }}>{groom ? "His parents" : "Her parents"}</span>
              <span aria-hidden className="my-2.5 h-px w-8" style={{ background: OV.champagne }} />
              {p.fatherKm && <span lang="km" className="text-[15px] leading-[1.8] font-semibold wrap-anywhere">{p.fatherKm}</span>}
              {p.motherKm && <span lang="km" className="text-[15px] leading-[1.8] font-semibold wrap-anywhere">{p.motherKm}</span>}
              {p.fatherEn && <span lang="en" className="font-serif text-[16px] leading-snug wrap-anywhere">{p.fatherEn}</span>}
              {p.motherEn && <span lang="en" className="font-serif text-[16px] leading-snug wrap-anywhere">{p.motherEn}</span>}
            </div>
          );
        })}
      </div>
    </GuestReveal>
  );
}

const initial = (s: string) => (s.split(" ").at(-1) || s).charAt(0).toUpperCase();

/** The couple's initials inside a scallop, pressed into the paper. */
export function ShellMonogram({ groomEn, brideEn, className }: { groomEn: string; brideEn: string; className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex flex-col items-center", className)} style={{ color: OV.champagneInk }}>
      <Scallop className="w-[62%] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]" strokeWidth={1.8} />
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
    <GuestReveal variant="blurUp" className="relative p-2 shadow-[0_26px_50px_-24px_rgba(18,63,75,0.45)]" style={PAPER}>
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
    </GuestReveal>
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

/** A ring of pearls, drawn round the date. */
function PearlRing({ className }: { className?: string }) {
  const n = 44;
  return (
    <svg viewBox="0 0 200 200" className={cn("pointer-events-none", className)} aria-hidden>
      <defs>
        <radialGradient id="ov-ring-p" cx="0.36" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#FBF7F1" />
          <stop offset="0.7" stopColor="#E6DED2" />
          <stop offset="0.9" stopColor="#E3D3CF" />
          <stop offset="1" stopColor="#B7AFA2" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="84" fill="none" stroke={OV.champagne} strokeWidth="0.8" />
      <circle cx="100" cy="100" r="80" fill="none" stroke={OV.champagne} strokeOpacity="0.4" strokeWidth="0.5" />
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 ? 3 : 4.1;
        const x = Math.round((100 + 93 * Math.cos(a)) * 100) / 100;
        const y = Math.round((100 + 93 * Math.sin(a)) * 100) / 100;
        return (
          <g key={i}>
            <circle cx={x} cy={y + 0.7} r={r} fill="#123F4B" opacity="0.12" />
            <circle cx={x} cy={y} r={r} fill="url(#ov-ring-p)" />
          </g>
        );
      })}
    </svg>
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
      <GuestReveal variant="zoomOut" className="relative aspect-square w-[min(74vw,290px)]">
        <PearlRing className="absolute inset-0 size-full" />
        <div className="absolute inset-[16%] flex flex-col items-center justify-center rounded-full" style={{ background: "radial-gradient(circle at 40% 30%, #FFFFFF, #F7F2E9 70%)" }}>
          <span lang="km" className="text-[14px] leading-[1.8]" style={{ color: OV.lagoon }}>{km.weekday}</span>
          <span lang="en" className="text-[11px] tracking-[0.32em] uppercase" style={{ color: OV.lagoon }}>{en({ weekday: "long" })}</span>
          <span lang="km" className="font-moul text-[56px] leading-[1.6]">{km.day}</span>
          <span lang="en" className="font-serif text-[72px] leading-[1.05]">{en({ day: "numeric" })}</span>
          <TideLine className="w-14" />
          <span lang="km" className="mt-1 text-[14px] leading-[1.8]">{km.monthYear}</span>
          <span lang="en" className="mt-1 text-[12px] tracking-[0.28em] uppercase">{en({ month: "long", year: "numeric" })}</span>
        </div>
      </GuestReveal>
      {inv.startTime && (
        <GuestReveal delay={0.2} className="mt-6 flex items-center gap-2" >
          <span style={{ color: OV.lagoon }}><OvClockIcon size={18} /></span>
          <span lang="km" className="text-[16px] leading-[1.8] font-semibold">{formatTime(inv.startTime, "km")}</span>
          <span lang="en" className="font-serif text-[20px] italic">{formatTime(inv.startTime, "en")}</span>
        </GuestReveal>
      )}
      <GuestReveal delay={0.3}>
        <AddToCalendar
          invitation={inv}
          url={url}
          icon={<OvCalendarIcon size={18} />}
          className="mx-auto mt-4 flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#247C80] bg-[#FCFBF7] px-5 text-[13.5px] font-semibold text-[#123F4B] transition-colors hover:bg-[#E5F2F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C80]"
        />
      </GuestReveal>
    </div>
  );
}

/**
 * Chapter 7, Our Celebration: the day's programme along a shoreline that winds
 * down the page, a pearl at each moment, the time and the title on alternate
 * sides with an icon chosen from the title. Works for one item or many.
 */
export function OvSchedule({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <div className="relative">
      {/* The shoreline: a long soft wave down the middle. */}
      <svg aria-hidden viewBox="0 0 40 400" preserveAspectRatio="none" className="absolute inset-y-2 left-1/2 h-[calc(100%-1rem)] w-10 -translate-x-1/2" fill="none">
        <path d="M20 0 C 6 50, 34 100, 20 150 S 6 250, 20 300 S 34 370, 20 400" stroke={OV.aqua} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        <path d="M24 0 C 10 50, 38 100, 24 150 S 10 250, 24 300 S 38 370, 24 400" stroke={OV.champagne} strokeOpacity="0.5" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      </svg>
      <GuestStagger as="ol" stagger={0.14} className="relative flex flex-col gap-9">
        {schedule.map((item, i) => {
          const Icon = scheduleIcon(item.titleEn);
          const right = i % 2 === 1;
          return (
            <GuestStaggerItem as="li" key={item.id ?? i} className="grid grid-cols-[1fr_28px_1fr] items-center min-[360px]:grid-cols-[1fr_40px_1fr]" style={{ color: OV.deep }}>
              <div className={cn("min-w-0", right ? "col-start-3 row-start-1 pl-2 text-left min-[360px]:pl-3" : "pr-2 text-right min-[360px]:pr-3")}>
                <p className={cn("flex flex-wrap items-center gap-x-1.5", right ? "justify-start" : "justify-end")} style={{ color: OV.lagoonInk }}>
                  <Icon size={16} />
                  <span lang="km" className="text-[13px] leading-[1.8] font-semibold whitespace-nowrap">{formatTime(item.time, "km")}</span>
                  <span lang="en" className="text-[13px] font-semibold whitespace-nowrap">{formatTime(item.time, "en")}</span>
                </p>
                <p lang="km" className="mt-0.5 text-[15px] leading-[1.8] wrap-anywhere">{item.titleKm || item.titleEn}</p>
                <p lang="en" className="mt-0.5 font-serif text-[17px] leading-snug wrap-anywhere">{item.titleEn || item.titleKm}</p>
              </div>
              <span className="col-start-2 row-start-1 flex justify-center">
                <Pearl id={`ov-sch-${i}`} size={18} />
              </span>
            </GuestStaggerItem>
          );
        })}
      </GuestStagger>
    </div>
  );
}

/**
 * Chapter 9, Meet Us Here: the place on pearl stationery: the map (when the
 * host has pinned it) under a fine champagne edge, the venue's name, the
 * address and the hour, and one clear "directions" action.
 */
export function OvVenue({ invitation: inv }: { invitation: Invitation }) {
  return (
    <GuestReveal className="relative overflow-hidden shadow-[0_22px_46px_-24px_rgba(18,63,75,0.45),0_0_0_1px_rgba(184,160,120,0.35)]" style={PAPER}>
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
    </GuestReveal>
  );
}

/** A chapter's frame: generous space, an id for the bar's links, and its preview marker. */
export function Chapter({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={cn("relative scroll-mt-6 px-6", className)}>{children}</section>;
}

