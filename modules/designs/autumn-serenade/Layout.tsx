import { coverPhoto, galleryPhotos, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { Gust } from "./Gust";
import { Hero } from "./Hero";
import { MusicBook } from "./MusicBook";
import { coupleNames } from "./palette";
import { Gift, Reply } from "./Reply";
import { AutumnRise } from "./Reveal";
import { Schedule } from "./Schedule";
import { DateScore, Heading, Hour, Letter, Section, Title, Venue } from "./sections";
import { Traveller } from "./Traveller";
import { Viewer } from "./Viewer";
import { Walk } from "./Walk";
import "./reveal.css";
import "./scene.css";
import "./theme.css";
import "./wide.css";

/**
 * Autumn Serenade (Premium): a private concert at a country house, for a wedding or an
 * engagement, told as one film that the guest plays by scrolling, forwards and backwards
 * (./film). Maple leaves lie on a walnut-framed portrait; at a tap a first breeze carries
 * them off (./Hero). The camera goes in to the couple, the piano's keys and the letter come
 * up over them, it walks down the avenue into the light where the date is written (./Walk),
 * the programme stands up, the photographs turn by themselves in a music book (./MusicBook),
 * and in the end it is blue hour in the room again (./Dusk). One copper leaf flies the whole
 * way (./Traveller), and the breeze crosses the page between its parts (./Gust).
 */
export function AutumnSerenadeLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv);

  return (
    <Viewer shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. Scenes and grounds are wider than the column on computers (scene.css). */}
      <div className="as-page as-paper [container-type:inline-size]">
        <Traveller />
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} guest={guest} />
        <Letter invitation={inv} type={type} guest={guest} />

        {inv.eventDate && (
          <>
            <Walk label="as-date-title">
              <Title id="as-date-title" km="ថ្ងៃមង្គល" en="The date" className="mb-5 text-center" />
              <DateScore date={inv.eventDate} />
              <Hour invitation={inv} url={url} />
            </Walk>
            <div className="as-ground as-on-paper px-7 pt-4 pb-24"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
          </>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <>
            <Gust seed={3} side={-1} />
            <Section id="as-schedule" labelledBy="as-schedule-title" className="as-ground as-on-linen px-4! py-16">
              <AutumnRise className="as-programme-place" from={1} to={0.3}>
                <div className="as-programme-sheet">
                  <Heading id="as-schedule-title" km="កម្មវិធី" en="Programme" className="mb-7 text-center" />
                  <Schedule schedule={inv.schedule} />
                </div>
              </AutumnRise>
            </Section>
          </>
        )}

        {shots.length > 0 ? <><Gust seed={5} leaves={7} /><MusicBook shots={shots} /></> : <div data-preview-section="gallery" />}

        <div data-preview-section="venue" />
        <Gust seed={8} side={-1} />
        <Section id="as-venue" className="as-ground as-on-paper pt-12 pb-20">
          <Venue invitation={inv} />
        </Section>

        <Section id="as-reply" className="as-ground as-on-linen px-5! pt-16 pb-24">
          <div className="as-tables">
            <Reply />
            {inv.giftQrUrl && <Gift />}
          </div>
        </Section>

        <Gust seed={11} leaves={7} />
        <Closing names={names} hasGallery={shots.length > 0} />
      </div>
    </Viewer>
  );
}
