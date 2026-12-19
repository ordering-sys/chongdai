/* eslint-disable @next/next/no-img-element -- sample photos are SVGs; real ones come from Supabase Storage */
import { eventType } from "@/lib/event-types";
import { LeafHoles, LeafRule, PALM_FIBRES, PALM_PAPER, ScrollRoller } from "@/modules/designs/palm-scroll/art";
import { Lotus } from "@/components/invitation/Lotus";
import { MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, PhotoGrid, ScheduleList, SectionTitle, VenueDetails, coverPhoto, galleryPhotos, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";

/**
 * Palm-Leaf Scroll: one narrow sheet of palm-leaf paper between two rollers,
 * read top to bottom like a letter. No cards: every section is written straight
 * on the paper, separated by leaf rules. The sheet unrolls once on open
 * (CSS `animate-unroll`, skipped with reduced motion).
 */
export function PalmScrollLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { bg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  const hasGallery = galleryPhotos(inv, photos).length > 0;

  return (
    <div className="px-4 pt-8 pb-28" style={{ background: bg }}>
      <div className="mx-auto max-w-[360px] motion-safe:animate-unroll">
        <ScrollRoller color={accent} className="relative z-1 -mx-2" />
        <article
          className="relative -my-1.5 px-6 pt-9 pb-10 text-center text-charcoal shadow-lift"
          style={{ background: `${PALM_FIBRES}, ${PALM_PAPER}` }}
        >
          <LeafHoles color={`${accent}99`} className="absolute inset-x-8 top-4" />

          {/* Heading, names and date, written like the top of a letter. */}
          <header className="flex flex-col items-center">
            <Lotus size={30} color={accent} strokeWidth={1.3} />
            <div lang="km" className="mt-1 font-moul text-[15px] leading-[1.9]" style={{ color: accent }}>{eventType(template.eventType).headingKm}</div>
            <div lang="en" className="mt-1 font-serif text-[17px] italic" style={{ color: accent }}>{eventType(template.eventType).headingEn}</div>
            {cover && (
              <img src={cover.url} alt="" className="mt-5 aspect-[4/3] w-full rounded-[10px] object-cover sepia-[.15]" />
            )}
            <div lang="km" className="mt-5 text-lg leading-[1.8] font-semibold">{inv.groomKm} &amp; {inv.brideKm}</div>
            <h1 lang="en" className="font-serif text-[34px] leading-[1.15] italic">
              {shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}
            </h1>
          </header>

          <LeafRule color={accent} className="my-6" />

          <section>
            <div data-preview-section="card" />
            {guest && <GuestGreeting guest={guest} accent={accent} />}
            <InviteText eventType={template.eventType} />
            <CoupleSides invitation={inv} accent={accent} />
            <LeafRule color={accent} className="mt-7 mb-4" />
            <EventDate invitation={inv} url={url} />
          </section>

          <div data-preview-section="schedule" />
          {inv.schedule.length > 0 && (
            <section className="mt-9 text-left">
              <SectionTitle km="កម្មវិធី" en="Schedule" accent={accent} />
              <ScheduleList schedule={inv.schedule} />
            </section>
          )}

          <div data-preview-section="gallery" />
          {hasGallery && (
            <section className="mt-7 -mx-4">
              <SectionTitle km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" accent={accent} />
              <PhotoGrid invitation={inv} photos={photos} />
            </section>
          )}

          <div data-preview-section="venue" />
          <section className="mt-9">
            <SectionTitle km="ទីកន្លែង" en="Venue" accent={accent} />
            <div className="-mx-1 overflow-hidden rounded-[12px] text-left ring-1" style={{ ["--tw-ring-color" as string]: `${accent}33` }}>
              <VenueDetails invitation={inv} />
            </div>
          </section>

          <LeafRule color={accent} className="mt-9" />
        </article>
        <ScrollRoller color={accent} className="relative z-1 -mx-2" />
      </div>
      <MadeWith />
    </div>
  );
}
