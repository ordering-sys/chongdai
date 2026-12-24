/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { coverPhoto, galleryPhotos, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { Hero } from "./Hero";
import { MusicBook } from "./MusicBook";
import { ART, coupleNames } from "./palette";
import { Gift, Reply } from "./Reply";
import { AutumnReveal } from "./Reveal";
import { Schedule } from "./Schedule";
import { DateScore, Heading, Letter, Section, Venue } from "./sections";
import { Viewer } from "./Viewer";
import "./reveal.css";
import "./theme.css";

/**
 * Autumn Serenade (Premium): a private concert at a country house, for a wedding or an
 * engagement. Maple leaves lie on a walnut-framed portrait; at a tap a first breeze
 * carries them off, and one copper leaf settles beside a dahlia (./Hero, ./opening.css).
 * The page then goes from the piano to paper and back: the folio laid on its keys, the
 * date pencilled on a score, the programme, the photographs in a music book the guest
 * turns (./MusicBook), the venue, the guest book, the gift, and the room again at blue
 * hour (./Closing). Coming back to the top, a second breeze passes (./useSecondBreeze).
 */
export function AutumnSerenadeLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv);

  return (
    <Viewer shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. Nothing is clipped here: the music book is wider than the column on computers. */}
      <div className="as-paper relative [container-type:inline-size]">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} guest={guest} />

        <div data-preview-section="card" />
        <Letter invitation={inv} type={type} guest={guest} />

        {inv.eventDate && (
          <section aria-labelledby="as-date-title" className="relative overflow-hidden pb-18">
            <AutumnReveal><img src={ART.avenue.src} srcSet={ART.avenue.srcSet} sizes="(min-width: 480px) 480px, 100vw" alt="" aria-hidden loading="lazy" decoding="async" className="as-avenue as-bloom" /></AutumnReveal>
            <div className="relative -mt-14 px-7">
              <Heading id="as-date-title" km="ថ្ងៃមង្គល" en="The date" className="mb-6 text-center" />
              <DateScore invitation={inv} url={url} />
              <div className="mt-12"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
            </div>
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="as-schedule" labelledBy="as-schedule-title" className="as-linen px-4! py-14">
            <div className="as-programme-sheet">
              <Heading id="as-schedule-title" km="កម្មវិធី" en="Programme" className="mb-7 text-center" />
              <Schedule schedule={inv.schedule} />
            </div>
          </Section>
        )}

        <div data-preview-section="gallery" />
        <MusicBook shots={shots} />

        <div data-preview-section="venue" />
        <Section id="as-venue" className="overflow-hidden pt-12 pb-18">
          <Venue invitation={inv} />
        </Section>

        <Section id="as-reply" className="as-linen px-5! pt-14 pb-18">
          <Reply />
          {inv.giftQrUrl && <div className="mt-16"><Gift /></div>}
        </Section>

        <Closing names={names} hasGallery={shots.length > 0} />
      </div>
    </Viewer>
  );
}
