/* eslint-disable @next/next/no-img-element -- sample photos are SVGs; real ones come from Supabase Storage */
import { eventType } from "@/lib/event-types";
import { Lotus } from "@/components/invitation/Lotus";
import { RoyalFrame, RoyalRule } from "@/modules/designs/royal-frame/art";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { CoupleSides, EventDate, GuestGreeting, InviteText, PhotoGrid, ScheduleList, SectionTitle, VenueDetails, coverPhoto, galleryPhotos, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";

/**
 * Royal Frame: the whole invitation sits inside one double kbach border, like a
 * printed card. A symmetric crest and arched photo at the top, then a single
 * ivory "paper" panel that holds every section in turn, separated by rules
 * instead of separate cards.
 */
export function RoyalFrameLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { bg, fg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  const hasGallery = galleryPhotos(inv, photos).length > 0;

  return (
    <div className="relative px-5 pt-12 pb-28" style={{ background: bg, color: fg }}>
      <RoyalFrame color={accent} />

      {/* Crest: lotus, heading, arched photo, names and date, all centred. */}
      <GuestStagger onMount delay={0.55} stagger={0.12} as="header" className="relative flex flex-col items-center text-center">
        <GuestStaggerItem><Lotus size={34} color={accent} strokeWidth={1.3} /></GuestStaggerItem>
        <GuestStaggerItem lang="km" className="mt-1 font-moul text-[15px] leading-[1.9]" style={{ color: accent }}>
          {eventType(template.eventType).headingKm}
        </GuestStaggerItem>
        <GuestStaggerItem lang="en" className="mt-1 font-serif text-[17px] italic" style={{ color: accent }}>
          {eventType(template.eventType).headingEn}
        </GuestStaggerItem>
        {cover && (
          <GuestStaggerItem variant="popIn" className="mt-5 rounded-t-full border-[1.5px] p-1.5" style={{ borderColor: accent }}>
            <img src={cover.url} alt="" className="h-[260px] w-[200px] rounded-t-full object-cover" />
          </GuestStaggerItem>
        )}
        <GuestStaggerItem lang="km" className="mt-5 text-lg leading-[1.8] font-semibold">
          {inv.groomKm} &amp; {inv.brideKm}
        </GuestStaggerItem>
        <GuestStaggerItem as="h1" lang="en" className="font-serif text-[36px] leading-[1.15] italic">
          {shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}
        </GuestStaggerItem>
        <GuestStaggerItem className="mt-4">
          <RoyalRule color={accent} />
          <div lang="km" className="mt-3 text-sm leading-[1.8]">{formatKhmerDate(inv.eventDate)}</div>
          <div lang="en" className="text-xs opacity-80">{formatEnglishDate(inv.eventDate)}</div>
        </GuestStaggerItem>
      </GuestStagger>

      {/* One paper panel for every section. data-preview-section markers keep the editor preview in step. */}
      <GuestReveal
        delay={0.3}
        className="relative mt-10 rounded-[16px] bg-ivory px-5 pt-9 pb-7 text-center text-charcoal shadow-lift ring-1"
        style={{ ["--tw-ring-color" as string]: `${accent}55` }}
      >
        <span aria-hidden className="pointer-events-none absolute inset-2 rounded-[10px] border" style={{ borderColor: `${accent}66` }} />

        <section className="relative">
          <div data-preview-section="card" />
          {guest && <GuestGreeting guest={guest} accent={accent} />}
          <InviteText eventType={template.eventType} />
          <CoupleSides invitation={inv} accent={accent} />
          <RoyalRule color={accent} className="mt-7 mb-4" />
          <EventDate invitation={inv} url={url} />
        </section>

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section className="relative mt-9 text-left">
            <SectionTitle km="កម្មវិធី" en="Schedule" accent={accent} />
            <ScheduleList schedule={inv.schedule} />
          </section>
        )}

        <div data-preview-section="gallery" />
        {hasGallery && (
          <section className="relative mt-7 -mx-4">
            <SectionTitle km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" accent={accent} />
            <PhotoGrid invitation={inv} photos={photos} />
          </section>
        )}

        <div data-preview-section="venue" />
        <section className="relative mt-9">
          <SectionTitle km="ទីកន្លែង" en="Venue" accent={accent} />
          <div className="overflow-hidden rounded-[14px] bg-white text-left shadow-card">
            <VenueDetails invitation={inv} />
          </div>
        </section>
      </GuestReveal>

      <div className="relative">
        <MadeWith />
      </div>
    </div>
  );
}
