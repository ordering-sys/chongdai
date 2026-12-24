import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Chandelier } from "./art";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { coupleNames } from "./palette";
import { Gift, Reply } from "./Reply";
import { Schedule } from "./Schedule";
import { DateStone, Heading, Letter, Section, Venue } from "./sections";
import { Viewer } from "./Viewer";
import "./theme.css";

/**
 * Crystal Palace (Premium): a private glass ballroom, for a wedding or an engagement.
 * At dusk one crystal pendant waits under an unlit chandelier; at a tap its light runs
 * up the silver line, the candles come on from the middle outward, and the couple
 * appears in a diamond-cut frame (./Hero, ./opening.css). The page then moves between
 * paper and the hall: the letter, the day cut into a crystal, the programme down a
 * silver line, the mirror hall of photographs, the place, the reply on marble, the
 * gift, and the hall again when the lights are far away (./Closing).
 */
export function CrystalPalaceLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv);

  return (
    <Viewer shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. */}
      <div className="relative overflow-clip bg-[#1B293B] [container-type:inline-size]">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} guest={guest} />

        <div data-preview-section="card" />
        <div className="cp-frost pb-16">
          <Letter invitation={inv} type={type} guest={guest} />
          {inv.eventDate && (
            <Section id="cp-date" className="pt-16">
              <Heading km="ថ្ងៃមង្គល" en="The date" className="mb-7" />
              <DateStone invitation={inv} url={url} />
              <div className="mt-10"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
            </Section>
          )}
        </div>

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="cp-schedule" className="cp-night cp-geo overflow-hidden pt-[calc(var(--sh)+18px)] pb-20 [--sh:min(56cqw,270px)]">
            {/* The chandelier hangs over the programme's line, so most of it is out of the picture. */}
            <span aria-hidden className="absolute top-0 left-[43.5px] h-[var(--sh)] w-0"><Chandelier lazy still className="cp-schedule-lamp" /></span>
            <div className="relative">
              <span aria-hidden className="cp-schedule-line -top-6 bottom-0 left-[19.25px]" />
              <Heading km="កម្មវិធី" en="The programme" className="mb-8 pl-14" />
              <Schedule schedule={inv.schedule} />
            </div>
          </Section>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <Section id="cp-gallery" className="cp-moon pt-16 pb-20">
            <Heading id="cp-gallery-title" km="រូបភាពរបស់យើង" en="Our photographs" />
            {shots.length > 1 && (
              <p className="mt-1.5 text-[15px] text-[#334B64]">
                <span lang="km" className="block leading-[1.8]">ជ្រើសរូបណាមួយ ដើម្បីពង្រីក</span>
                <span lang="en" className="block leading-normal">Choose a photograph to enlarge it</span>
              </p>
            )}
            <div className="-mx-6 mt-6"><Gallery shots={shots} labelledBy="cp-gallery-title" /></div>
          </Section>
        )}

        <div data-preview-section="venue" />
        <Section id="cp-venue" className={cn("cp-paper pb-18", shots.length > 0 ? "pt-16" : "pt-18")}>
          <Heading km="ទីកន្លែង" en="The place" />
          <Venue invitation={inv} />
        </Section>

        <Section id="cp-reply" className="cp-marble pt-16 pb-20">
          <Reply />
          {inv.giftQrUrl && <div className="mt-12"><Gift /></div>}
        </Section>

        <Closing names={names} hasGallery={shots.length > 0} />
      </div>
    </Viewer>
  );
}
