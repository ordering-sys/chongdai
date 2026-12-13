/* eslint-disable @next/next/no-img-element -- sample photos are SVGs; real ones come from Supabase Storage */
import { eventType } from "@/lib/event-types";
import { SAPPHIRE, SapphireOrnament, SapphirePattern } from "./art";
import { SnBand, SnCoverPhoto, SnCrestCard, SnFireflies, SnRoundFrame, SnScheduleItem, SnShine, SnWipe } from "./motion";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { AddToCalendar, MadeWith } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { CoupleSides, GuestGreeting, InviteText, PhotoGrid, VenueDetails, coverPhoto, galleryPhotos, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";

const { goldLight: GOLD_LIGHT, muted: MUTED } = SAPPHIRE;

/**
 * Sapphire Night: the Canva design "Cambodian engagement phone invitation".
 * Deep navy with a faint Khmer flower pattern. The cover has a gold scroll
 * crown over the names and the couple's photo set in the Angkor Wat frame,
 * then the date, a gold flower divider, time and venue. Each later page opens
 * with a raised navy band: a gold flourish, the Khmer title in light gold, the
 * English under it and a gold rule. The invitation text sits on an ivory card
 * between gold crests; the gallery opens with the round gold frame.
 * Its motion (./motion): gold lighting up in the night.
 */
export function SapphireNightLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { bg, fg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  const gallery = galleryPhotos(inv, photos);
  const eventEn = eventType(template.eventType).en;

  return (
    <div className="relative overflow-hidden pb-28 text-center" style={{ background: bg, color: fg }}>
      <SapphirePattern />

      {/* ── Cover ── */}
      <GuestStagger onMount delay={0.55} stagger={0.12} as="header" className="relative flex flex-col items-center">
        <SnWipe onMount delay={0.45} className="-mb-16 w-full">
          <SapphireOrnament name="cover-top" width="78%" className="mx-auto" />
        </SnWipe>
        <GuestStaggerItem lang="km" className="relative font-moul text-[19px] leading-[1.9]" style={{ color: GOLD_LIGHT }}>
          {eventType(template.eventType).headingKm}
        </GuestStaggerItem>
        <GuestStaggerItem lang="en" className="relative text-[10px] font-bold tracking-[0.32em] uppercase" style={{ color: accent }}>
          {eventEn}
        </GuestStaggerItem>
        <GuestStaggerItem as="h1" lang="en" className="relative mt-1 font-serif text-[44px] leading-[1.1]">
          {shortName(inv.groomEn)}
          <span className="block"><SnShine onMount delay={1.05} className="italic">&amp; {shortName(inv.brideEn)}</SnShine></span>
        </GuestStaggerItem>

        {/* Angkor frame with the couple's photo in its upper window, the temple showing below. */}
        <GuestStaggerItem variant="popIn" className="relative mt-8 w-full border-y-[3px]" style={{ borderColor: accent }}>
          <div className="relative aspect-[3/2] w-full">
            <img src={SAPPHIRE.art("angkor-frame")} alt="" aria-hidden className="absolute inset-0 size-full" />
            {cover && (
              <SnCoverPhoto src={cover.url} className="absolute top-[13%] left-[9%] h-[56%] w-[82%] rounded-[6px] shadow-[0_0_0_2px_rgba(201,162,75,0.8)]" />
            )}
          </div>
        </GuestStaggerItem>

        <GuestStaggerItem lang="km" className="mt-7 font-moul text-[22px] leading-[1.9]" style={{ color: GOLD_LIGHT }}>
          {inv.groomKm} &amp; {inv.brideKm}
        </GuestStaggerItem>
        <GuestStaggerItem lang="km" className="mt-1 text-base leading-[1.8]">{formatKhmerDate(inv.eventDate)}</GuestStaggerItem>
        <GuestStaggerItem lang="en" className="text-xs tracking-[0.18em]" style={{ color: accent }}>{formatEnglishDate(inv.eventDate)}</GuestStaggerItem>
        <SnWipe onMount delay={1.6} className="mt-3"><SapphireOrnament name="divider" width={190} /></SnWipe>

        <GuestStaggerItem className="mt-4 grid w-full grid-cols-[1fr_1px_1fr] gap-4 px-6">
          <div>
            {inv.startTime ? (
              <>
                <div lang="km" className="text-[15px] leading-[1.7]">{formatTime(inv.startTime, "km")}</div>
                <div lang="en" className="text-xs tracking-[0.12em]" style={{ color: MUTED }}>{formatTime(inv.startTime, "en")}</div>
              </>
            ) : null}
          </div>
          <span aria-hidden style={{ background: `${accent}66` }} />
          <div className="min-w-0">
            <div lang="km" className="text-[15px] leading-[1.7] break-words">{inv.venueNameKm || inv.venueNameEn}</div>
            {inv.venueNameEn && <div lang="en" className="text-xs tracking-[0.12em] break-words" style={{ color: MUTED }}>{inv.venueNameEn}</div>}
          </div>
        </GuestStaggerItem>
        <GuestStaggerItem className="mt-4"><AddToCalendar invitation={inv} url={url} tone="navy" /></GuestStaggerItem>
      </GuestStagger>

      <div className="relative">
        {/* ── Invitation ── */}
        <div data-preview-section="card" />
        <SnBand km="សូមគោរពអញ្ជើញ" en="Invitation" accent={accent} />
        {/* Gold crests above and below the ivory card, as round the gift card in Canva. */}
        <SnCrestCard className="mx-5 mt-20 mb-24" cardClassName="px-5 pt-20 pb-20 text-charcoal">
          {guest && <GuestGreeting guest={guest} accent="#8A6A1F" />}
          <InviteText eventType={template.eventType} />
          <CoupleSides invitation={inv} accent="#8A6A1F" />
        </SnCrestCard>

        {/* ── Schedule ── */}
        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section>
            <SnBand km="កម្មវិធី" en="Schedule" accent={accent} />
            {/* A gold line runs from one time to the next as they scroll into view. */}
            <ol className="mx-auto mt-10 max-w-[340px] px-6 text-left">
              {inv.schedule.map((ev, i) => (
                <SnScheduleItem key={ev.id ?? i} first={i === 0} last={i === inv.schedule.length - 1} accent={accent}>
                  <span className="w-[112px] shrink-0">
                    <span lang="km" className="block text-[15px] leading-[1.7]" style={{ color: GOLD_LIGHT }}>{formatTime(ev.time, "km")}</span>
                    <span lang="en" className="block text-xs" style={{ color: MUTED }}>{formatTime(ev.time, "en")}</span>
                  </span>
                  <span className="min-w-0">
                    <span lang="km" className="block text-[15px] leading-[1.7]">{ev.titleKm}</span>
                    <span lang="en" className="block text-[13px]" style={{ color: MUTED }}>{ev.titleEn}</span>
                  </span>
                </SnScheduleItem>
              ))}
            </ol>
            <SnWipe className="mt-8 flex justify-center"><SapphireOrnament name="divider" width={190} /></SnWipe>
          </section>
        )}

        {/* ── Gallery: the first photo in the round gold frame, the rest below. ── */}
        <div data-preview-section="gallery" />
        {gallery.length > 0 && (
          <section>
            <SnBand km="រូបភាពអនុស្សាវរីយ៍" en="Our moments" accent={accent} />
            <SnRoundFrame src={gallery[0].url} className="mx-auto mt-8 w-[78%]" />
            {gallery.length > 1 && (
              <GuestReveal className="mt-6 px-4">
                <PhotoGrid invitation={inv} photos={photos} />
              </GuestReveal>
            )}
          </section>
        )}

        {/* ── Venue: the map between gold crests. ── */}
        <div data-preview-section="venue" />
        <section>
          <SnBand km="ទីកន្លែង" en="Venue" accent={accent} />
          <SnCrestCard className="mx-5 mt-20 mb-24" cardClassName="overflow-hidden pt-24 pb-16 text-left text-charcoal">
            <VenueDetails invitation={inv} tone="navy" />
          </SnCrestCard>
        </section>

        {/* ── Thanks ── */}
        <div className="relative mt-8 flex flex-col items-center px-6 pb-4">
          <SnFireflies />
          <SnWipe><SapphireOrnament name="flourish" width={200} className="opacity-80" /></SnWipe>
          <p lang="km" className="mt-3 text-[26px]"><SnShine className="font-moul leading-[1.9]">សូមអរគុណ</SnShine></p>
          <p lang="en" className="font-serif text-base italic" style={{ color: accent }}>Thank you for celebrating with us</p>
          <p className="mt-2 text-sm"><span lang="km">{inv.groomKm} &amp; {inv.brideKm}</span> · <span lang="en">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</span></p>
          <SnWipe className="mt-6"><SapphireOrnament name="divider" width={190} /></SnWipe>
        </div>

        <MadeWith tone="dark" />
      </div>
    </div>
  );
}
