import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { DateKite } from "./DateKite";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Letter } from "./Letter";
import { CloseLines, MarginLines } from "./MarginLines";
import { coupleNames } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { CloudEdge } from "./Pictures";
import { Programme } from "./Programme";
import { Gift, Reply } from "./Reply";
import { Heading, Section } from "./text";
import { Venue } from "./Venue";
import "./theme.css";
import "./gallery.css";

/**
 * Khmer Kite (Premium): two Khleng Ek in one wide, bright sky, for a wedding or an engagement,
 * told as one film the guest scrolls (./film.ts), down and up, in daylight from beginning to
 * end. The wind takes both kites up; above the place where their lines cross once hangs the
 * couple's portrait (./Hero). The guest follows the two lines down: through a cloud whose white
 * is the paper of the letter, past the date and the programme, past the photographs that ride up
 * on them (./Gallery), to one bamboo reel in a quiet meadow (./Closing). The kites never come
 * down; the camera does.
 */
export function KhmerKiteLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), pin = hasMapPin(inv);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || pin;
  const pictures = shots.length > 0;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="kk-page @container relative min-h-full">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""}>
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />
        </Hero>

        {inv.eventDate && (
          <Section labelledBy="kk-date-title" className="pt-14 pb-20 kk-screen">
            <MarginLines />
            <h2 id="kk-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
            <DateKite invitation={inv} url={url} />
          </Section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="kk-schedule" labelledBy="kk-schedule-title" className="pt-32 pb-36 kk-screen">
            <CloseLines />
            <div className="kk-day">
              <Heading id="kk-schedule-title" km="កម្មវិធី" en="The day" />
              <Programme schedule={inv.schedule} />
            </div>
          </Section>
        )}

        {pictures && <div aria-hidden className="kk-into-sky"><MarginLines /><CloudEdge way="into" /></div>}
        <Gallery />
        {pictures && <div aria-hidden className="kk-out-of-sky"><CloudEdge way="out" /></div>}

        <div data-preview-section="venue" />
        {hasVenue && (
          <Section id="kk-venue" labelledBy="kk-venue-title" className="pt-16 pb-20 kk-screen">
            <MarginLines />
            <Venue invitation={inv} pin={pin} />
          </Section>
        )}

        <Section id="kk-reply" labelledBy="kk-reply-title" className="pt-16 pb-28 kk-screen">
          <MarginLines />
          <div className={cn("grid gap-y-14", inv.giftQrUrl && "kk-pair")}>
            <Reply />
            {inv.giftQrUrl && <Gift />}
          </div>
        </Section>

        <div aria-hidden className="kk-into-sky"><MarginLines /><CloudEdge way="into" /></div>
        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
