import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { DateDial } from "./DateDial";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Letter } from "./Letter";
import { coupleNames } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Gift, Reply } from "./Reply";
import { Heading, Section } from "./text";
import { Venue, Warmth } from "./Venue";
import "./settle.css";
import "./theme.css";
import "./gallery.css";

/**
 * Emerald Dynasty (Premium): a carved jade heirloom in a quiet courtyard, for a wedding or an
 * engagement, told as one film the guest scrolls (./film.ts), down and up. Two jade panels part
 * at a round gold seal and the portrait stands behind them (./Hero); one light goes from its
 * rim to the silk letter, along the programme's markers and round the dial that brings the
 * photographs by (./galleryFilm.ts); and at dusk the seal rests on the ledge beside one petal
 * (./Closing). Coming back to the top, the light goes once round the portrait's rim.
 */
export function EmeraldDynastyLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), pin = hasMapPin(inv);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || pin;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="ed-page relative bg-[#F4ECD9] [container-type:inline-size]">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""}>
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />
        </Hero>

        {inv.eventDate && (
          <Section labelledBy="ed-date-title" ground="ed-celadon" className="pt-24 pb-14 ed-screen">
            <h2 id="ed-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
            <DateDial invitation={inv} url={url} />
            <div className="ed-count-place mt-14"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
          </Section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="ed-schedule" labelledBy="ed-schedule-title" ground="ed-stone" className="pt-18 pb-3 ed-screen">
            <Heading id="ed-schedule-title" km="កម្មវិធី" en="The day" className="ed-programme-head" />
            <Programme schedule={inv.schedule} />
          </Section>
        )}

        <Gallery />

        <div data-preview-section="venue" />
        {hasVenue && (
          <Section id="ed-venue" labelledBy="ed-venue-title" ground="ed-ivory" className="pt-24 pb-18 ed-screen">
            {shots.length > 0 && <Warmth />}
            <Venue invitation={inv} pin={pin} />
          </Section>
        )}

        <Section id="ed-reply" labelledBy="ed-reply-title" ground="ed-silk" className="px-5! pt-16 pb-24 ed-screen">
          <div className={cn("grid gap-y-10", inv.giftQrUrl && "ed-pair")}>
            <Reply />
            {inv.giftQrUrl && <Gift />}
          </div>
        </Section>

        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
