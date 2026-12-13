import { Lotus } from "@/components/invitation/Lotus";
import { JasmineDivider, KbachCorners } from "@/components/invitation/Kbach";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestReveal } from "@/modules/guest/components/reveal";
import { CoupleSides, EventDate, GuestGreeting, InviteText, PhotoGrid, ScheduleList, SectionTitle, VenueDetails, galleryPhotos } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";

/**
 * The classic arrangement under the cover: an invitation card overlapping the
 * cover, then schedule, gallery and venue cards, then the footer.
 */
export function ClassicSections({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { accent } = template.theme;
  return (
    <>
      {/* data-preview-section markers let the editor's side preview scroll to the part being edited. */}
      <div data-preview-section="card" />
      <GuestReveal
        as="section"
        delay={0.4}
        className="relative mx-4 -mt-6 rounded-[18px] bg-white px-[22px] pt-10 pb-8 text-center shadow-lift ring-1"
        style={{ ["--tw-ring-color" as string]: `${accent}40` }}
      >
        <KbachCorners color={accent} />
        <div className="flex justify-center"><Lotus size={40} color={accent} strokeWidth={1.2} /></div>
        {guest && <GuestGreeting guest={guest} accent={accent} />}
        <InviteText eventType={template.eventType} />
        <CoupleSides invitation={inv} accent={accent} />
        <JasmineDivider color={accent} className="mt-7 mb-4" />
        <EventDate invitation={inv} url={url} />
      </GuestReveal>

      <div data-preview-section="schedule" />
      {inv.schedule.length > 0 && (
        <GuestReveal as="section" className="mx-4 mt-5 rounded-[18px] bg-white px-5 pt-6 pb-3 shadow-card">
          <SectionTitle km="កម្មវិធី" en="Schedule" accent={accent} />
          <ScheduleList schedule={inv.schedule} />
        </GuestReveal>
      )}

      <div data-preview-section="gallery" />
      {galleryPhotos(inv, photos).length > 0 && (
        <section className="mt-7">
          <GuestReveal>
            <SectionTitle km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" accent={accent} />
          </GuestReveal>
          <PhotoGrid invitation={inv} photos={photos} />
        </section>
      )}

      <div data-preview-section="venue" />
      <section className="mt-7">
        <GuestReveal>
          <SectionTitle km="ទីកន្លែង" en="Venue" accent={accent} />
        </GuestReveal>
        <GuestReveal className="mx-4 overflow-hidden rounded-[18px] bg-white shadow-card">
          <VenueDetails invitation={inv} />
        </GuestReveal>
      </section>

      <MadeWith />
    </>
  );
}
