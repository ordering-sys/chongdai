/* eslint-disable @next/next/no-img-element -- sample photos are SVGs; real ones come from Supabase Storage */
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, khmerDateParts } from "@/lib/khmer";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { CoupleSides, EventDate, GuestGreeting, InviteText, PhotoGrid, ScheduleList, VenueDetails, coverPhoto, galleryPhotos, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";

/** A section head: a hairline, then a small Khmer label with the English beside it, left-aligned. */
function Label({ km, en, accent }: { km: string; en: string; accent: string }) {
  return (
    <h2 className="mb-5 flex items-baseline gap-2 border-t border-charcoal/10 pt-5 text-sm">
      <span lang="km" className="leading-[1.7] font-semibold" style={{ color: accent }}>{km}</span>
      <span lang="en" className="text-xs tracking-[0.14em] text-muted uppercase">{en}</span>
    </h2>
  );
}

/**
 * Modern Minimal: large type, lots of white space and almost no ornament. The
 * day of the month is set as a huge Khmer numeral, the names run left-aligned,
 * the cover photo sits off-centre, and sections are divided by hairlines only.
 */
export function ModernMinimalLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { bg, fg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  const date = khmerDateParts(inv.eventDate);
  const hasGallery = galleryPhotos(inv, photos).length > 0;
  const type = eventType(template.eventType);
  const event = { km: type.headingKm, en: type.en };

  return (
    <div className="px-7 pt-14 pb-28" style={{ background: bg, color: fg }}>
      <GuestStagger onMount delay={0.55} stagger={0.12} as="header">
        <GuestStaggerItem className="flex items-baseline gap-2 text-sm">
          <span lang="km" className="leading-[1.7] font-semibold" style={{ color: accent }}>{event.km}</span>
          <span lang="en" className="text-xs tracking-[0.14em] text-muted uppercase">{event.en}</span>
        </GuestStaggerItem>

        {/* Big date: the day as a huge numeral, weekday and month stacked beside it. */}
        {date.day && (
          <GuestStaggerItem className="mt-6 flex items-end gap-4">
            <span lang="km" className="text-[120px] leading-[0.95] font-semibold tracking-tight" style={{ color: accent }}>{date.day}</span>
            <span className="flex flex-col pb-3">
              <span lang="km" className="text-base leading-[1.7] font-semibold">{date.weekday}</span>
              <span lang="km" className="text-base leading-[1.7]">{date.monthYear}</span>
              <span lang="en" className="text-xs text-muted">{formatEnglishDate(inv.eventDate)}</span>
            </span>
          </GuestStaggerItem>
        )}

        <GuestStaggerItem lang="km" className="mt-8 text-xl leading-[1.8] font-semibold">{inv.groomKm} &amp; {inv.brideKm}</GuestStaggerItem>
        <GuestStaggerItem as="h1" lang="en" className="font-serif text-[52px] leading-[1.02]">
          {shortName(inv.groomEn)}
          <span className="block italic" style={{ color: accent }}>&amp; {shortName(inv.brideEn)}</span>
        </GuestStaggerItem>
      </GuestStagger>

      {cover && (
        <GuestReveal variant="fadeUp" className="mt-10 -mr-7 ml-12">
          <img src={cover.url} alt="" className="aspect-[3/4] w-full object-cover" />
        </GuestReveal>
      )}

      <GuestReveal as="section" className="mt-14">
        <div data-preview-section="card" />
        <Label km="សូមគោរពអញ្ជើញ" en="Invitation" accent={accent} />
        {guest && <GuestGreeting guest={guest} accent={accent} />}
        <InviteText eventType={template.eventType} />
        <CoupleSides invitation={inv} accent={accent} />
      </GuestReveal>

      <GuestReveal as="section" className="mt-12">
        <Label km="ពេលវេលា" en="When" accent={accent} />
        <EventDate invitation={inv} url={url} />
      </GuestReveal>

      <div data-preview-section="schedule" />
      {inv.schedule.length > 0 && (
        <GuestReveal as="section" className="mt-12">
          <Label km="កម្មវិធី" en="Schedule" accent={accent} />
          <ScheduleList schedule={inv.schedule} />
        </GuestReveal>
      )}

      <div data-preview-section="gallery" />
      {hasGallery && (
        <section className="mt-12">
          <Label km="រូបភាព" en="Gallery" accent={accent} />
          <div className="-mx-4"><PhotoGrid invitation={inv} photos={photos} /></div>
        </section>
      )}

      <div data-preview-section="venue" />
      <GuestReveal as="section" className="mt-12">
        <Label km="ទីកន្លែង" en="Venue" accent={accent} />
        <div className="-mx-1 overflow-hidden border border-charcoal/10 bg-white">
          <VenueDetails invitation={inv} />
        </div>
      </GuestReveal>

      <MadeWith />
    </div>
  );
}
