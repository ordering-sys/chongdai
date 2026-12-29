import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import { MadeWith } from "@/modules/guest/components/islands";
import type { LayoutProps } from "../types";
import { RoyalFrame } from "./art";
import { Cabinet } from "./Cabinet";
import { Closing } from "./Closing";
import { Divider } from "./Divider";
import { Hero } from "./Hero";
import { ArchIcon } from "./icons";
import { Know } from "./Know";
import { Letter } from "./Letter";
import { Margins } from "./Margins";
import { coupleNames, themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Heading } from "./text";
import { TheDay } from "./TheDay";
import { Venue } from "./Venue";
import "./scene.css";
import "./theme.css";

/**
 * Royal Maroon (Premium): the whole invitation inside one double kbach border on polished
 * lacquer. The couple stand in a gilded arch (./Hero); the arch's lower line becomes the top
 * edge of one ivory letter, which holds every part in turn, separated by diamond rules; the
 * photographs turn on brass pins in a lacquer recess (./Cabinet); and at the foot the gold
 * margins join (./Closing). It is one film the guest scrolls, down and up (./film.ts).
 */
export function RoyalFrameLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType, gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), pin = hasMapPin(inv), cover = coverPhoto(inv, photos);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || pin;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="rf-page @container relative min-h-full" style={themeVars(template.theme)}>
        <div aria-hidden className="rf-wall rf-lacquered"><RoyalFrame color="var(--rf-accent)" /></div>
        <Hero names={names} type={type} date={inv.eventDate} photo={cover?.url} alt={cover ? photoAlt(inv, Math.max(0, gallery.indexOf(cover)), gallery.length) : ""} />

        <div className="rf-letter">
          <span aria-hidden className="rf-paper" />
          <Margins />
          <span aria-hidden className="rf-letter-edge" />
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />

          {inv.eventDate && (
            <>
              <Divider />
              <section aria-labelledby="rf-date-title" className="rf-part">
                <h2 id="rf-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
                <TheDay invitation={inv} url={url} />
              </section>
            </>
          )}

          <div data-preview-section="schedule" />
          {inv.schedule.length > 0 && (
            <>
              <Divider />
              <section id="rf-schedule" aria-labelledby="rf-schedule-title" className="rf-part scroll-mt-6">
                <Heading id="rf-schedule-title" km="កម្មវិធី" en="Schedule" />
                <Programme schedule={inv.schedule} />
              </section>
            </>
          )}

          <div data-preview-section="gallery" />
          <Cabinet />

          <div data-preview-section="venue" />
          {hasVenue && (
            <>
              {shots.length === 0 && <Divider />}
              <section id="rf-venue" aria-labelledby="rf-venue-title" className="rf-part scroll-mt-4"><Venue invitation={inv} pin={pin} /></section>
            </>
          )}
          {(hasVenue || shots.length === 0) && <Divider />}
          <Know gift={!!inv.giftQrUrl} />
          <Divider />
          <Closing names={names} />
        </div>

        <footer className="rf-last">
          <a href="#invitation" className="rf-btn rf-btn-dark"><ArchIcon size={22} /><span lang="km">ទៅខាងលើ</span><span lang="en">To the top</span></a>
          <MadeWith tone="dark" />
        </footer>
      </div>
    </PhotographsProvider>
  );
}
