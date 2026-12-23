/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { coverPhoto, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { LeafShade } from "./art";
import { OmClosing } from "./Closing";
import { OmCountdown } from "./Countdown";
import { OmGallery } from "./Gallery";
import { OmHero } from "./Hero";
import { OmViewer } from "./Viewer";
import { OmGift, OmReply } from "./Reply";
import { ART, OM } from "./palette";
import { Chapter, OmDate, OmFamilies, OmHeading, OmLetter, OmSchedule, OmVenue, anyParents } from "./sections";

/**
 * Orchid Mist (Premium): one morning in a secret garden, for a wedding or an
 * engagement. Iron gates open on a glasshouse full of white orchids and the mist
 * clears (./Gates, ./Hero); then the walk goes on through the families, a letter
 * on cotton paper, the date in a wreath, the days until it, the celebration up an
 * orchid stem, the photographs (./Gallery), the place, the guest book and the
 * gift, and ends where it began, at golden hour (./Closing). The page has almost
 * no boxes: paper and vellum appear only where a real letter or slip would lie.
 */
export function OrchidMistLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const cover = coverPhoto(inv, photos);
  const names = { groomKm: shortName(inv.groomKm), brideKm: shortName(inv.brideKm), groomEn: shortName(inv.groomEn), brideEn: shortName(inv.brideEn) };

  return (
    <OmViewer shots={shots}>
      {/* A size container: the chapters measure this column (cqw), not the window, so they also fit the narrower previews. */}
      <div className="relative overflow-clip [container-type:inline-size]" style={{ background: OM.orchid }}>
        <OmHero names={names} date={inv.eventDate} type={type} photo={cover?.url} alt={shots[0]?.alt ?? ""} />

        <div data-preview-section="card" />
        {anyParents(inv) && (
          <Chapter id="om-families" className="pt-20">
            <OmHeading km="ជាមួយក្រុមគ្រួសារយើងខ្ញុំ" en="With Our Families" side="left" className="mb-7" />
            <OmFamilies invitation={inv} />
          </Chapter>
        )}

        <Chapter id="om-letter" className="pt-24">
          <LeafShade className="top-0 right-[-16%] w-[92%]" />
          <OmHeading km="សំបុត្រក្នុងចម្ការអ័រគីដេ" en="A Letter Among Orchids" side="right" className="mb-20" />
          <OmLetter invitation={inv} type={type} guest={guest} />
        </Chapter>

        {inv.eventDate && (
          <Chapter id="om-date" className="pt-24">
            <OmHeading km="ថ្ងៃមង្គលរបស់យើង" en="Save Our Date" className="mb-2" />
            <OmDate invitation={inv} url={url} />
          </Chapter>
        )}

        {/* The days left, in a clearing of mist. */}
        {inv.eventDate && (
          <section aria-labelledby="om-countdown-title" className="relative mt-20 overflow-hidden px-6 py-20" style={{ background: `linear-gradient(180deg, ${OM.orchid}, ${OM.eucalyptus} 26%, ${OM.eucalyptus} 74%, ${OM.orchid})` }}>
            <OmHeading id="om-countdown-title" km="រង់ចាំថ្ងៃផ្ការីក" en="Until We Bloom" className="relative mb-4" />
            <div className="relative"><OmCountdown date={inv.eventDate} time={inv.startTime} /></div>
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Chapter id="om-schedule" className="pt-14">
            <OmHeading km="កម្មវិធីក្នុងសួន" en="The Garden Celebration" side="left" className="mb-9" />
            <OmSchedule schedule={inv.schedule} />
          </Chapter>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <Chapter id="om-gallery" className="pt-24">
            <OmHeading km="សួននៃអនុស្សាវរីយ៍" en="Garden of Memories" side="right" className="mb-9" />
            <OmGallery shots={shots} />
          </Chapter>
        )}

        <div data-preview-section="venue" />
        <Chapter id="om-venue" className="pt-24">
          <OmHeading km="ជួបគ្នាក្នុងសួន" en="Meet Us in the Garden" className="mb-8" />
          <OmVenue invitation={inv} />
        </Chapter>

        <Chapter id="om-reply" className="pt-24">
          <LeafShade flip className="top-2 left-[-18%] w-[88%]" />
          <OmHeading km="សៀវភៅភ្ញៀវក្នុងសួន" en="The Garden Guest Book" side="left" className="mb-8" />
          <OmReply />
        </Chapter>

        {inv.giftQrUrl && (
          <Chapter id="om-gift" className="pt-24">
            <img src={ART.cluster} alt="" aria-hidden loading="lazy" className="mx-auto mb-3 w-32 drop-shadow-[0_8px_10px_rgba(28,53,43,0.22)]" />
            <OmHeading km="អំណោយនៃក្ដីស្រឡាញ់" en="A Gift of Love" className="mb-4" />
            <OmGift />
          </Chapter>
        )}

        <div className="h-20" />
        <OmClosing groomEn={inv.groomEn} brideEn={inv.brideEn} groomKm={inv.groomKm} brideKm={inv.brideKm} />
      </div>
    </OmViewer>
  );
}
