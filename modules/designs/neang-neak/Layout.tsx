import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { DatePearl } from "./DatePearl";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Letter } from "./Letter";
import { coupleNames } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Gift, Reply } from "./Reply";
import { Heading, Section } from "./text";
import { Venue } from "./Venue";
import "./theme.css";
import "./gallery.css";

/**
 * Neang Neak Legend (Premium): one pool at first light, for a wedding or an engagement, told as
 * one film the guest scrolls (./film.ts), down and up. The page rises out of the water with a
 * pearl, between two Nagas, to the couple's portrait under their arch (./Hero); it goes down
 * through the arch to the legend of the golden cloth, which becomes the letter's border; the
 * photographs come up out of the pool over their own reflections (./Gallery); and two wakes
 * meet in one gold ring round the pearl (./Closing). After that whole way, coming back to the
 * top brings the pearl home into the crown.
 */
export function NeangNeakLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), pin = hasMapPin(inv);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || pin;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="nn-page @container relative min-h-full">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} greeted={!!guest}>
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />
        </Hero>

        {inv.eventDate && (
          <Section labelledBy="nn-date-title" ground="nn-shallow" className="pt-12 pb-20 nn-screen">
            <h2 id="nn-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
            <DatePearl invitation={inv} url={url} />
            <div className="nn-count-place mt-12"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
          </Section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="nn-schedule" labelledBy="nn-schedule-title" ground="nn-lake" className="pt-20 pb-24 nn-screen">
            <div className="nn-day">
              <Heading id="nn-schedule-title" km="កម្មវិធី" en="The day" />
              <Programme schedule={inv.schedule} />
            </div>
          </Section>
        )}

        <Gallery />

        <div data-preview-section="venue" />
        {hasVenue && (
          <Section id="nn-venue" labelledBy="nn-venue-title" ground="nn-shore" className="pt-18 pb-20 nn-screen">
            <Venue invitation={inv} pin={pin} />
          </Section>
        )}

        <Section id="nn-reply" labelledBy="nn-reply-title" ground="nn-shore-low" className="px-5! pt-14 pb-24 nn-screen">
          <div className={cn("grid gap-y-10", inv.giftQrUrl && "nn-pair")}>
            <Reply />
            {inv.giftQrUrl && <Gift />}
          </div>
        </Section>

        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
