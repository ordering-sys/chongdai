import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Ceremony } from "./Ceremony";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { DateSetting } from "./DateSetting";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Letter } from "./Letter";
import { coupleNames, initials } from "./palette";
import { Petals } from "./Petals";
import { PhotographsProvider } from "./Photographs";
import { Gift, Reply } from "./Reply";
import { Heading, Section } from "./text";
import { Venue } from "./Venue";
import "./settle.css";
import "./theme.css";

/**
 * Pearl Sonata (Premium): a bride's jewellery case on a satin dressing table, for a wedding or
 * an engagement, told as one film the guest scrolls (./film.ts), down and up. They open the
 * case and go down into the pendant of a pearl necklace, where the letter is (./Hero,
 * ./dive.ts); they put two photographs of their own choice in a locket (./Gallery); and at dusk
 * the same two are in it on the table (./Closing, ./dusk.ts). Coming back to the top, one
 * light goes down the pearls (./light.ts).
 */
export function PearlSonataLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), letters = initials(names);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || hasMapPin(inv);

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (case.css). */}
      <div className="ps-page relative bg-[#FCFAF6] [container-type:inline-size]">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""}>
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />
        </Hero>

        {inv.eventDate && (
          <Section labelledBy="ps-date-title" className="ps-seam ps-blushing px-5! pt-20 pb-16">
            <Petals />
            <h2 id="ps-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
            <div className="ps-wide">
              <DateSetting invitation={inv} url={url} />
              <div className="mt-14"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
            </div>
          </Section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="ps-schedule" labelledBy="ps-schedule-title" className="ps-seam pt-20 pb-20">
            <Heading id="ps-schedule-title" km="កម្មវិធី" en="The day" className="mb-10" />
            <Ceremony schedule={inv.schedule} />
          </Section>
        )}

        <Gallery initials={letters} />

        <div data-preview-section="venue" />
        {hasVenue && (
          <Section id="ps-venue" labelledBy="ps-venue-title" className="ps-seam pt-20 pb-18">
            <Venue invitation={inv} />
          </Section>
        )}

        <Section id="ps-reply" labelledBy="ps-reply-title" className="ps-seam ps-silk px-5! pt-18 pb-20">
          <Petals from={1} />
          <div className={cn(inv.giftQrUrl && "ps-wide")}>
            <Reply />
            {inv.giftQrUrl && <div className="mt-12"><Gift /></div>}
          </div>
        </Section>

        <Closing names={names} initials={letters} />
      </div>
    </PhotographsProvider>
  );
}
