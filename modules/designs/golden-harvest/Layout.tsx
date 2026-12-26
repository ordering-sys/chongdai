import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { DateTray } from "./DateTray";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Letter } from "./Letter";
import { Noon } from "./Noon";
import { coupleNames } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Gift, Reply } from "./Reply";
import { PalmShadow } from "./Shadow";
import { Heading, Section } from "./text";
import { Venue } from "./Venue";
import "./theme.css";
import "./gallery.css";

/**
 * Golden Harvest (Premium): one day in the rice fields, for a wedding or an engagement, told
 * as one film the guest scrolls (./film.ts), down and up. The sun comes up on the couple's
 * portrait in its woven frame (./Hero); the guest walks through the rice to the letter; the
 * palm's shadow grows short by noon; mats open over the photographs in the shade (./Gallery);
 * and at sunset two stalks of rice are bound together (./Closing). Coming back to the top, one
 * wind crosses the field.
 */
export function GoldenHarvestLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), pin = hasMapPin(inv);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || pin;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="gh-page @container relative min-h-full">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} greeted={!!guest}>
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />
        </Hero>

        {inv.eventDate && (
          <Section labelledBy="gh-date-title" ground="gh-noontime" className="pt-24 gh-screen">
            <h2 id="gh-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
            <DateTray invitation={inv} url={url} />
            <div className="gh-count-place mt-14"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
            <Noon />
          </Section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="gh-schedule" labelledBy="gh-schedule-title" ground="gh-straw" className="pt-18 pb-20 gh-screen">
            <div className="gh-day">
              <Heading id="gh-schedule-title" km="កម្មវិធី" en="The day" />
              <Programme schedule={inv.schedule} />
            </div>
          </Section>
        )}

        <Gallery />

        <div data-preview-section="venue" />
        {hasVenue && (
          <Section id="gh-venue" labelledBy="gh-venue-title" ground="gh-late" className="pt-10 pb-18 gh-screen">
            <PalmShadow hour="evening" />
            <Venue invitation={inv} pin={pin} />
          </Section>
        )}

        <Section id="gh-reply" labelledBy="gh-reply-title" ground="gh-later" className="px-5! pt-14 pb-24 gh-screen">
          <PalmShadow hour="evening" />
          <div className={cn("grid gap-y-10", inv.giftQrUrl && "gh-pair")}>
            <Reply />
            {inv.giftQrUrl && <Gift />}
          </div>
        </Section>

        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
