/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { DateDial } from "./DateDial";
import { Gift } from "./Gift";
import { Hall, Stairs } from "./Hall";
import { Hero } from "./Hero";
import { Letter } from "./Letter";
import { ART, coupleNames } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Prism } from "./Prism";
import { Programme } from "./Programme";
import { Reply } from "./Reply";
import { Heading } from "./text";
import { Thread } from "./Thread";
import { Venue } from "./Venue";
import "./scene.css";
import "./theme.css";

/**
 * Sapphire Night (Premium): one moon over a blue marble palace, told as one film the guest
 * scrolls (./film.ts), down and up. The doors' sapphire rises into the crown over the portrait
 * (./Hero); its light runs round the frame onto the letter, down the engraved line past the
 * date and the programme, and along the steps of the palace (./Hall), whose last gold edge
 * closes round the photographs in their cut stone (./Prism). Two halves of a sapphire become
 * one heart at the end (./Closing). After that whole way the crown answers with one glint.
 */
export function SapphireNightLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType, gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), pin = hasMapPin(inv), cover = coverPhoto(inv, photos);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || pin;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="sn-page @container relative min-h-full">
        <Hall>
          <Hero names={names} type={type} date={inv.eventDate} venueKm={inv.venueNameKm || inv.venueNameEn} venueEn={inv.venueNameEn || inv.venueNameKm} photo={cover?.url} alt={cover ? photoAlt(inv, Math.max(0, gallery.indexOf(cover)), gallery.length) : ""} />
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />

          {inv.eventDate && (
            <>
              <Thread />
              <section aria-labelledby="sn-date-title" className="sn-part pt-3!">
                <h2 id="sn-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
                <DateDial invitation={inv} url={url} />
                <div className="mt-10"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
              </section>
            </>
          )}

          <div data-preview-section="schedule" />
          {inv.schedule.length > 0 && (
            <>
              <Thread />
              <section id="sn-schedule" aria-labelledby="sn-schedule-title" className="sn-part scroll-mt-10 pt-4! pb-24!">
                <Heading id="sn-schedule-title" km="កម្មវិធី" en="Schedule" />
                <Programme schedule={inv.schedule} />
              </section>
            </>
          )}
          {shots.length > 0 && (
            <Stairs>
              <span className="sn-pass" data-side="left"><img src={ART.lily.pad} width={520} height={393} alt="" loading="lazy" decoding="async" /><img src={ART.lily.wide} width={680} height={450} alt="" loading="lazy" decoding="async" /></span>
              <span className="sn-pass" data-side="right"><img src={ART.lily.pad} width={520} height={393} alt="" loading="lazy" decoding="async" /><img src={ART.lily.stem} width={460} height={418} alt="" loading="lazy" decoding="async" /></span>
            </Stairs>
          )}
        </Hall>

        <Prism />

        <div data-preview-section="venue" />
        <div className="sn-velvet">
          {hasVenue && <section id="sn-venue" aria-labelledby="sn-venue-title" className="sn-part scroll-mt-4 pt-14!"><Venue invitation={inv} pin={pin} /></section>}
          {hasVenue && <Thread />}
          <div className={cn("sn-part", hasVenue && "pt-4!")}>
            <div className={inv.giftQrUrl ? "sn-pair" : undefined}>
              <section aria-labelledby="sn-reply-title"><Reply invitation={inv} guest={guest} names={names} /></section>
              {inv.giftQrUrl && <section aria-labelledby="sn-gift-title"><Gift invitation={inv} /></section>}
            </div>
          </div>
        </div>
        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
