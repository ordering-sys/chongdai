import { coverPhoto, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { SILK } from "./art";
import { KhClosing } from "./Closing";
import { KhCountdown } from "./Countdown";
import { KhGallery, KhViewer } from "./Gallery";
import { KhHero } from "./Hero";
import { KhGift, KhReply } from "./Reply";
import { KH } from "./palette";
import { Chapter, KhAuspiciousDate, KhFamilies, KhHeading, KhInvitationCard, KhSchedule, KhVenue } from "./sections";

/**
 * Khmer Heritage (Premium): a royal Cambodian wedding or engagement, told in
 * the materials of a Khmer house: carved teak, kbach in gold leaf, emerald silk,
 * parchment and the golden shower tree. The Royal Khmer Gates (./Gates) swing
 * open onto a courtyard where the couple stand under the gable (./Hero); then
 * the chapters on parchment: the families, the formal invitation bound in silk,
 * the auspicious day, a countdown on emerald silk, the ceremonies down a silk
 * ribbon, Memories of the Kingdom (./Gallery), the venue, the guest book, the
 * gift, and Golden Blessings at sunset over the rice fields (./Closing).
 */
export function KhmerHeritageLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const cover = coverPhoto(inv, photos);
  const names = { groomKm: shortName(inv.groomKm), brideKm: shortName(inv.brideKm), groomEn: shortName(inv.groomEn), brideEn: shortName(inv.brideEn) };

  return (
    <KhViewer shots={shots}>
      <div className="relative overflow-clip" style={{ background: `linear-gradient(180deg, ${KH.parchment}, ${KH.silk} 30%, ${KH.parchment} 60%, #F3E6CC 100%)` }}>
        <KhHero names={names} date={inv.eventDate} type={type} photo={cover?.url} alt={shots[0]?.alt ?? ""} />

        <div data-preview-section="card" />
        <Chapter id="kh-families" className="pt-16">
          <KhHeading km="មាតាបិតាទាំងសងខាង" en="Our Families" className="mb-7" />
          <KhFamilies invitation={inv} />
        </Chapter>

        <Chapter id="kh-invitation" className="pt-16">
          <KhInvitationCard invitation={inv} type={type} guest={guest} />
        </Chapter>

        {inv.eventDate && (
          <Chapter id="kh-date" className="pt-20">
            <KhHeading km="ថ្ងៃដ៏មានសិរីមង្គល" en="The Auspicious Day" className="mb-6" />
            <KhAuspiciousDate invitation={inv} url={url} />
          </Chapter>
        )}

        {/* Counting the days on a length of emerald silk, edged in gold thread. */}
        {inv.eventDate && (
          <section aria-labelledby="kh-countdown-title" className="relative mt-20 py-14" style={SILK}>
            <span aria-hidden className="absolute inset-x-0 top-1.5 h-px" style={{ background: KH.champagne }} />
            <span aria-hidden className="absolute inset-x-0 top-0 h-px" style={{ background: `${KH.champagne}80` }} />
            <span aria-hidden className="absolute inset-x-0 bottom-1.5 h-px" style={{ background: KH.champagne }} />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={{ background: `${KH.champagne}80` }} />
            <div className="relative px-6">
              <KhHeading id="kh-countdown-title" km="រាប់ថ្ងៃរង់ចាំ" en="Counting the Days" dark className="mb-8" />
              <KhCountdown date={inv.eventDate} time={inv.startTime} />
            </div>
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Chapter id="kh-schedule" className="pt-20">
            <KhHeading km="កម្មវិធីពិធី" en="The Ceremonies" className="mb-9" />
            <KhSchedule schedule={inv.schedule} />
          </Chapter>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <Chapter id="kh-gallery" className="pt-20">
            <KhHeading km="កម្រងអនុស្សាវរីយ៍" en="Memories of the Kingdom" className="mb-10" />
            <KhGallery shots={shots} />
          </Chapter>
        )}

        <div data-preview-section="venue" />
        <Chapter id="kh-venue" className="pt-20">
          <KhHeading km="ទីកន្លែងប្រារព្ធពិធី" en="The Venue" className="mb-8" />
          <KhVenue invitation={inv} />
        </Chapter>

        <Chapter id="kh-reply" className="pt-20">
          <KhHeading km="សូមឆ្លើយតប" en="Kindly Reply" className="mb-7" />
          <KhReply />
        </Chapter>

        {inv.giftQrUrl && (
          <Chapter id="kh-gift" className="pt-20">
            <KhHeading km="ដោយក្ដីដឹងគុណ" en="With Our Gratitude" className="mb-6" />
            <KhGift />
          </Chapter>
        )}

        <div className="h-24" />
        <KhClosing groomEn={inv.groomEn} brideEn={inv.brideEn} groomKm={inv.groomKm} brideKm={inv.brideKm} />
      </div>
    </KhViewer>
  );
}
