/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { Crescent, Firefly, KmName } from "./art";
import { serif } from "./fonts";
import { ART, coupleNames, fitWords, type Names } from "./palette";
import "./opening.css";
import "./theme.css";

/** The pond and what floats on it. The first image of the page, so it is not lazy unless told so. */
export function Pond({ lazy = false }: { lazy?: boolean }) {
  return (
    <>
      <img src={ART.pond.src} srcSet={ART.pond.srcSet} sizes="(min-width: 480px) 560px, 130vw" alt="" aria-hidden loading={lazy ? "lazy" : "eager"} fetchPriority={lazy ? undefined : "high"} className="mg-scene" />
      <span aria-hidden className="mg-shade" />
      <span aria-hidden className="mg-shade-cover" />
      <span aria-hidden className="mg-pond">
        <span className="mg-crescent-water block"><Crescent lazy={lazy} /></span>
        <span className="mg-ripple" />
        <span className="mg-ripple" />
        <span className="mg-glow" />
      </span>
    </>
  );
}

/** Wisteria over the water: a long spray from the upper left, a shorter one from the right. */
export function Sprays({ lazy = false }: { lazy?: boolean }) {
  const loading = lazy ? "lazy" : "eager";
  return (
    <span aria-hidden className="contents">
      <span className="mg-spray mg-spray-left block"><img src={ART.sprayLeft.src} srcSet={ART.sprayLeft.srcSet} sizes="(min-width: 480px) 384px, 80vw" alt="" loading={loading} /></span>
      <span className="mg-spray mg-spray-right block"><img src={ART.sprayRight.src} srcSet={ART.sprayRight.srcSet} sizes="215px" alt="" loading={loading} /></span>
    </span>
  );
}

/** The lights: three on the far bank, and the two that fly. */
export function Lights() {
  return (
    <span aria-hidden className="contents">
      {[["38%", 0.585], ["67%", 0.545], ["26%", 0.625]].map(([left, y], i) => (
        <span key={i} className="mg-far" style={{ left, top: `calc(var(--ph) * ${y})`, "--i": i } as CSSProperties}><Firefly /></span>
      ))}
      <span className="mg-lead"><span><Firefly /></span></span>
      <span className="mg-second"><span><Firefly /></span></span>
    </span>
  );
}

/** The couple's names, one line per language. `room` is the width one word may take. */
export function NamesLines({ names, size, sizeEn, room, floor = 20, both = false }: { names: Names; size: string; sizeEn: string; room: string; floor?: number; both?: boolean }) {
  const amp = <span className={cn(serif.className, "mx-[0.18em] text-[0.8em] text-[#D6C9EC] italic")}>&amp;</span>;
  return (
    <>
      <span lang="km" className={cn("block font-moul text-balance wrap-anywhere", both ? "leading-[1.7]" : "leading-[1.78]")} style={{ fontSize: fitWords(size, `${names.groomKm} ${names.brideKm}`, room, floor - 2, 0.55) }}>
        <KmName className="font-moul">{names.groomKm}</KmName><span className="inline-block font-moul">{amp}{names.brideKm}</span>
      </span>
      <span lang="en" className={cn(serif.className, "block leading-[1.12] font-light text-balance wrap-anywhere")} style={{ fontSize: fitWords(sizeEn, `${names.groomEn} ${names.brideEn}`, room, floor, 0.52) }}>
        {names.groomEn}<span className="inline-block">{amp}{names.brideEn}</span>
      </span>
    </>
  );
}

/** The words over the pond before it opens: the event, the names, the date and, on a personal link, the guest. */
function CoverWords({ names, date, type, guest, both }: { names: Names; date: string; type: EventType; guest?: InvitedGuest; both?: boolean }) {
  const t = eventType(type);
  const small = both ? "calc(var(--ph) * 0.0185)" : "clamp(14px, calc(var(--ph) * 0.0185), 16.5px)";
  return (
    <span className="mg-cover-words flex flex-col items-center text-center text-[#F8F6FA]">
      <span lang="km" className="block font-moul leading-[1.9] text-[#DDE5EE]" style={{ fontSize: both ? "calc(var(--ph) * 0.0175)" : "clamp(13px, calc(var(--ph) * 0.0175), 16px)" }}>{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "block leading-[1.4] text-[#DDE5EE] italic")} style={{ fontSize: both ? "calc(var(--ph) * 0.0225)" : "clamp(17px, calc(var(--ph) * 0.0245), 22px)" }}>{t.headingEn}</span>
      <span className="mt-[calc(var(--ph)*0.008)] block w-full">
        <NamesLines names={names} both={both} floor={both ? 10 : 22} room="var(--pw) * 0.72" size={both ? "calc(var(--ph) * 0.029)" : "min(7.4cqw, calc(var(--ph) * 0.036))"} sizeEn={both ? "calc(var(--ph) * 0.041)" : "min(11.5cqw, calc(var(--ph) * 0.056))"} />
      </span>
      {date && (
        <span className="mt-[calc(var(--ph)*0.012)] block" style={{ fontSize: small }}>
          <span lang="km" className="block leading-[1.8]">{formatKhmerDate(date)}</span>
          <span lang="en" className="block leading-[1.6]">{formatEnglishDate(date)}</span>
        </span>
      )}
      {guest && (
        <span className="mt-[calc(var(--ph)*0.02)] block max-w-full">
          <span lang="km" className="block leading-[1.75] text-[#D6C9EC]" style={{ fontSize: small }}>សូមគោរពអញ្ជើញ</span>
          <span lang="km" className="block font-moul leading-[1.85] text-balance wrap-anywhere" style={{ fontSize: "clamp(15px, calc(var(--ph) * 0.0205), 18px)" }}><KmName className="font-moul">{guestNameKm(guest)}</KmName></span>
          <span lang="en" className={cn(serif.className, "block leading-[1.3] text-balance wrap-anywhere")} style={{ fontSize: "clamp(18px, calc(var(--ph) * 0.0265), 24px)" }}><span className="text-[#D6C9EC] italic">Dear</span> {guestNameEn(guest)}</span>
        </span>
      )}
    </span>
  );
}

/** The closed cover's own parts: the words, and the ring round the waiting light with what to do. */
export function CoverLayer(props: { names: Names; date: string; type: EventType; guest?: InvitedGuest; both?: boolean }) {
  return (
    <span aria-hidden className="mg-cover contents">
      <CoverWords {...props} />
      <span className="mg-tap block text-center text-[#F8F6FA]">
        <span className="mg-ring" />
        <span className="mg-tap-words mt-[calc(var(--ph)*0.009)] block font-semibold" style={{ fontSize: props.both ? "calc(var(--ph) * 0.0185)" : "clamp(15px, calc(var(--ph) * 0.0185), 17px)" }}>
          <span lang="km" className="leading-[1.75]">ចុចដើម្បីបើក</span>{props.both && <span> · </span>}<span lang="en">Tap to open</span>
        </span>
      </span>
    </span>
  );
}

/** The closed cover held still: preview cards (`card`, always in both languages) and the Basic plan's opening. */
export function SealedPond({ invitation: inv, type, guest, card = false }: { invitation: Invitation; type: EventType; guest?: InvitedGuest; card?: boolean }) {
  return (
    <span data-state="sealed" data-paused="" className={cn("mg-geo mg-hero absolute inset-0 block overflow-hidden [container-type:size]", card && "mg-geo-card")}>
      <Pond lazy={card} />
      <Sprays lazy={card} />
      <CoverLayer names={coupleNames(inv)} date={inv.eventDate} type={type} guest={guest} both={card} />
      <Lights />
    </span>
  );
}
