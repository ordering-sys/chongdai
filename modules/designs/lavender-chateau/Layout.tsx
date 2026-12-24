import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { DatePlaque } from "./DatePlaque";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Itinerary } from "./Itinerary";
import { Letter } from "./Letter";
import { coupleNames } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Gift, Reply } from "./Reply";
import { Heading, Section } from "./text";
import { Venue } from "./Venue";
import "./reveal.css";
import "./theme.css";

/**
 * Lavender Château (Premium): a French country house in summer, for a wedding or an
 * engagement, told as one film the guest scrolls (./film.ts). They open tall windows and go
 * out over the lavender, where the letter lies (./Hero, ./flight.ts); later they walk up to
 * the same house and its shutters open one after another on the photographs (./Gallery,
 * ./walk.ts); and at the end the day goes and a lamp comes on in the window it began in
 * (./Closing, ./evening.ts). Coming back to the top, the linen lifts once (./summer.ts).
 */
export function LavenderChateauLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv);
  // The section before the gallery, and the one before the evening, rise off the scene behind them.
  const lifts = (last: boolean) => last && shots.length > 0 && "lc-lifts";
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || hasMapPin(inv);

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="lc-page relative bg-[#FCF9F2] [container-type:inline-size]">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""}>
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />
        </Hero>

        {/* What stands in front of the garden, and later of the evening: at least a screen of it, or the scene waiting behind would show too soon (.lc-ahead in scene.css). */}
        <div className={inv.eventDate || inv.schedule.length > 0 ? "lc-ahead" : undefined}>
          {inv.eventDate && (
            <Section labelledBy="lc-date-title" className={cn("lc-over lc-haze px-5! pt-20 pb-16", lifts(inv.schedule.length === 0))}>
              <h2 id="lc-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
              <div className="lc-wide">
                <DatePlaque invitation={inv} url={url} />
                <div className="mt-14"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
              </div>
            </Section>
          )}

          <div data-preview-section="schedule" />
          {inv.schedule.length > 0 && (
            <Section id="lc-schedule" labelledBy="lc-schedule-title" className={cn("lc-over lc-linen-white pt-20 pb-16", lifts(true))}>
              <Heading id="lc-schedule-title" km="កម្មវិធី" en="The day" className="mb-9" />
              <Itinerary schedule={inv.schedule} />
            </Section>
          )}
        </div>

        <Gallery />

        <div className="lc-ahead">
          <div data-preview-section="venue" />
          {hasVenue && (
            <Section id="lc-venue" labelledBy="lc-venue-title" className="lc-over lc-linen-white pt-20 pb-18">
              <Venue invitation={inv} />
            </Section>
          )}

          <Section id="lc-reply" labelledBy="lc-reply-title" className={cn(!hasVenue && "lc-over", "lc-lifts lc-haze px-5! pt-18 pb-20")}>
            <div className={inv.giftQrUrl ? "lc-wide" : undefined}>
              <Reply />
              {inv.giftQrUrl && <div className="mt-20"><Gift /></div>}
            </div>
          </Section>
        </div>

        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
