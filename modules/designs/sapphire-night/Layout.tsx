import { eventType } from "@/lib/event-types";
import { SAPPHIRE, SapphireSky, SnScroll } from "./art";
import { SnBand, SnCoverArch, SnCoverPetals, SnCrestIn, SnDivider, SnRisingLilies, SnFramedCard, SnFilmPhoto, SnInviteCard, SnPhotoReel, SnPageFireflies, SnCalmScroll, SnRoundFrame, SnScheduleItem, SnShine, SnShootingStars, SnStars } from "./motion";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { AddToCalendar, DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { VenueMap } from "@/components/ui/VenueMap";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { GuestGreeting, coverPhoto, hasMapPin, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import { ParentsBlock } from "@/modules/guest/components/sections/CoupleSides";
import { inviteText } from "@/modules/guest/components/sections/helpers";
import type { LayoutProps } from "../types";
import { SnGift, SnReply } from "./InlineReply";

const { goldLight: GOLD_LIGHT, muted: MUTED } = SAPPHIRE;

/**
 * Sapphire Night, page for page from the Canva design "Cambodian engagement
 * phone invitation" (DAHdmHoYcl0):
 * 1. Cover: the gold crown at the top edge with the title and names inside it,
 *    the couple in the Angkor frame between gold rules, Khmer names, date,
 *    divider, time and venue side by side, the invitation sentence.
 * 2. Invitation: an ivory card with a gold flourish on top, lotus corners,
 *    the names between short gold rules, the date.
 * 3–5. Schedule, photos, venue: each opens with a solid navy band (flourish,
 *    Khmer title, English, gold bar and a thin second rule).
 * Its motion (./motion): gold lighting up in the night. Below the cover, blocks
 * glide in from alternating sides as they scroll in (SnScroll), both ways.
 */
export function SapphireNightLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { bg, fg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  const gallery = galleryPhotos(inv, photos);
  const type = eventType(template.eventType);
  const invite = inviteText(template.eventType);
  const rule = <span aria-hidden className="mx-auto block h-[3px] w-24 rounded-full" style={{ background: accent }} />;

  // `overflow-clip`, not `hidden`: a hidden box is a scroll container, which would tie the
  // scroll-linked motion (.sn-scroll, .sn-cover-*) to this box instead of the page.
  return (
    <div className="relative overflow-clip pb-28 text-center" style={{ background: bg, color: fg }}>
      <SapphireSky />
      <SnPageFireflies />
      <SnCalmScroll />

      {/* ── 1. Cover ── */}
      <GuestStagger onMount delay={0.55} stagger={0.12} as="header" className="relative flex flex-col items-center">
        <SnStars className="inset-x-0 top-0 h-[45%]" />
        <SnShootingStars className="inset-x-0 top-0 h-[45%]" />
        <SnCoverPetals />
        {/* Title and names, then the couple's photo large in a temple-window arch with a gold double edge. */}
        <div className="sn-cover-title flex flex-col items-center pt-16">
          <SnCrestIn onMount lily delay={0.4} width={200} />
          <GuestStaggerItem lang="km" className="font-moul text-[16px] leading-[1.8]" style={{ color: GOLD_LIGHT }}>
            {type.headingKm}
          </GuestStaggerItem>
          <GuestStaggerItem lang="en" className="text-[10px] font-bold tracking-[0.32em] uppercase" style={{ color: accent }}>
            {type.en}
          </GuestStaggerItem>
          <GuestStaggerItem as="h1" lang="en" className="mt-1 font-serif text-[38px] leading-[1.1]">
            {shortName(inv.groomEn)}
            <span className="block"><SnShine onMount delay={1.05} className="italic">&amp; {shortName(inv.brideEn)}</SnShine></span>
          </GuestStaggerItem>
        </div>
        {cover && (
          <SnCoverArch src={cover.url} accent={accent} />
        )}

        <GuestStaggerItem lang="km" className="relative mt-8 font-moul text-[20px] leading-[1.8]" style={{ color: GOLD_LIGHT }}>
          <SnShine onMount delay={2.1} className="font-moul">{inv.groomKm} &amp; {inv.brideKm}</SnShine>
        </GuestStaggerItem>
        <GuestStaggerItem lang="km" className="text-[15px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</GuestStaggerItem>
        <GuestStaggerItem lang="en" className="text-[11px] tracking-[0.18em]" style={{ color: accent }}>{formatEnglishDate(inv.eventDate)}</GuestStaggerItem>
        <SnDivider onMount delay={1.6} className="mt-2" width={210} />

        {/* Time and venue side by side, left-aligned as in Canva. */}
        <GuestStaggerItem className="mt-3 grid w-full grid-cols-2 gap-4 px-8 text-left">
          <div>
            {inv.startTime && (
              <>
                <div lang="km" className="text-[14px] leading-[1.7]">{formatTime(inv.startTime, "km")}</div>
                <div lang="en" className="text-[11px] tracking-[0.12em]" style={{ color: MUTED }}>{formatTime(inv.startTime, "en")}</div>
              </>
            )}
          </div>
          <div className="min-w-0">
            <div lang="km" className="text-[14px] leading-[1.7] break-words">{inv.venueNameKm || inv.venueNameEn}</div>
            {inv.venueNameEn && <div lang="en" className="text-[11px] tracking-[0.12em] break-words" style={{ color: MUTED }}>{inv.venueNameEn}</div>}
          </div>
        </GuestStaggerItem>
        <GuestStaggerItem className="mt-4 px-8">
          <p lang="km" className="text-[13px] leading-[1.8]">{invite.km}</p>
          <p lang="en" className="mt-1 text-[11px] tracking-[0.08em]" style={{ color: MUTED }}>{invite.en}</p>
        </GuestStaggerItem>
        <GuestStaggerItem className="mt-2 flex w-full justify-center px-6 pb-2"><AddToCalendar invitation={inv} url={url} tone="navy" /></GuestStaggerItem>
      </GuestStagger>

      <div className="relative">
        {/* ── 2. Invitation card (no band, as in Canva) ── */}
        <div data-preview-section="card" />
        {/* Solid as it arrives (a fading ivory card reads as a grey box); its lines rise in instead. */}
        <SnInviteCard className="mx-6 mt-6">
        {/* Each line rises in softly as it scrolls into view (`.sn-lines` in app/globals.css). */}
        <div className="sn-lines">
          {guest && <GuestGreeting guest={guest} accent="#8A6A1F" />}
          <h2 lang="km" className="font-moul text-[21px] leading-[1.9] text-maroon">សូមគោរពអញ្ជើញ</h2>
          <p lang="en" className="font-serif text-[13px] italic" style={{ color: "#8A6D2F" }}>With joy, we invite you</p>
          <p lang="km" className="mt-5 text-[14px] leading-[1.9] text-charcoal">{invite.km}</p>
          <p lang="en" className="mt-4 font-serif text-[12px] italic text-muted">{invite.en}</p>
          <div className="mt-4">{rule}</div>
          <p lang="km" className="mt-3 font-moul text-[26px] leading-[1.8]" style={{ color: SAPPHIRE.navy }}>{inv.groomKm} &amp; {inv.brideKm}</p>
          <p lang="en" className="font-serif text-[19px] italic" style={{ color: accent }}>{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</p>
          <div className="mt-3">{rule}</div>
          <p lang="km" className="mt-5 text-[16px] leading-[1.8]" style={{ color: SAPPHIRE.navy }}>{formatKhmerDate(inv.eventDate)}</p>
          <p lang="en" className="text-[11px] text-muted">{formatEnglishDate(inv.eventDate)}</p>
          {/* Parents, when the host filled them in. */}
          <div className="mt-2 grid grid-cols-2 gap-2 text-left empty:hidden">
            <ParentsBlock invitation={inv} side="groom" />
            <ParentsBlock invitation={inv} side="bride" />
          </div>
          <SnDivider className="mt-6" width={190} lily={32} delay={0.2} />
        </div>
        </SnInviteCard>

        {/* ── 3. Schedule ── */}
        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section>
            <SnBand km="កម្មវិធី" en="Schedule" accent={accent} />
            {/* Lily bullets on a gold line; the time large in gold, then the title in Khmer and English. */}
            <ol className="mt-12 px-8 text-left">
              {inv.schedule.map((ev, i) => (
                <SnScheduleItem key={ev.id ?? i} from={i % 2 ? "left" : "right"} first={i === 0} last={i === inv.schedule.length - 1} accent={accent}>
                  <span lang="km" className="block text-[19px] leading-[1.7] font-bold" style={{ color: GOLD_LIGHT }}>{formatTime(ev.time, "km")}</span>
                  <span lang="en" className="block text-[19px] font-bold" style={{ color: GOLD_LIGHT }}>{formatTime(ev.time, "en")}</span>
                  <span lang="km" className="block text-[16px] leading-[1.8]" style={{ color: "#F6EBD0" }}>{ev.titleKm}</span>
                  <span lang="en" className="block text-[12px]" style={{ color: MUTED }}>{ev.titleEn}</span>
                </SnScheduleItem>
              ))}
            </ol>
          </section>
        )}

        {/* ── 4. Photos: the gold ring, then pairs ── */}
        <div data-preview-section="gallery" />
        {gallery.length > 0 && (
          <section>
            <SnBand km="រូបភាពអនុស្សាវរីយ៍" en="Our moments" accent={accent} />
            <SnScroll from="zoom"><SnRoundFrame src={gallery[0].url} alt={photoAlt(inv, 0, gallery.length)} className="mx-auto mt-8 w-[60%]" /></SnScroll>
            {gallery.length > 2 ? (
              // The rest as a reel: the section pins and each photo glides in from the right.
              <SnPhotoReel photos={gallery.slice(1).map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i + 1, gallery.length) }))} />
            ) : gallery.length === 2 && (
              <ul className="mx-auto mt-10 w-[62%] pb-12">
                <SnFilmPhoto src={gallery[1].url} alt={photoAlt(inv, 1, gallery.length)} />
              </ul>
            )}
            <SnScroll><p className="mt-5 px-6 text-[12px]" style={{ color: MUTED }}>
              <span lang="km" className="leading-[1.8]">យើងនឹករំលឹកជានិច្ច</span><span className="lang-sep"> · </span><span lang="en">Moments we will always remember</span>
            </p></SnScroll>
          </section>
        )}

        {/* ── 5. Venue: name, address and time above; the map framed by gold vines ── */}
        <div data-preview-section="venue" />
        <section>
          <SnBand km="ទីកន្លែង" en="Venue" accent={accent} />
          <SnScroll from="left"><GuestReveal className="mt-8 px-6">
            <p lang="km" className="text-[20px] leading-[1.7] font-bold" style={{ color: "#F6EBD0" }}>{inv.venueNameKm || inv.venueNameEn}</p>
            {inv.venueNameEn && <p lang="en" className="text-[12px]" style={{ color: MUTED }}>{inv.venueNameEn}</p>}
            {(inv.venueAddressKm || inv.venueAddressEn) && <p className="text-[12px] leading-[1.7]" style={{ color: MUTED }}><span lang="km" className="block">{inv.venueAddressKm}</span><span lang="en" className="block">{inv.venueAddressEn}</span></p>}
            <p lang="km" className="mt-1 text-[13px] leading-[1.8]" style={{ color: GOLD_LIGHT }}>
              {formatKhmerDate(inv.eventDate)}{inv.startTime && <> · {formatTime(inv.startTime, "km")}</>}
            </p>
            <p lang="en" className="mt-1 text-[13px]" style={{ color: GOLD_LIGHT }}>
              {formatEnglishDate(inv.eventDate)}{inv.startTime && <> · {formatTime(inv.startTime, "en")}</>}
            </p>
          </GuestReveal></SnScroll>
          {hasMapPin(inv) && (
            <SnScroll from="right"><SnFramedCard small className="mx-12 mt-14 mb-14" cardClassName="overflow-hidden">
              <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-60" />
            </SnFramedCard></SnScroll>
          )}
          <SnScroll><GuestReveal className="mx-6 mb-10"><DirectionsLink invitation={inv} tone="gold" /></GuestReveal></SnScroll>
        </section>

        {/* ── 6–7. RSVP and gift, in the page as in Canva ── */}
        <SnReply invitation={inv} guest={guest} accent={accent} />
        <SnGift invitation={inv} accent={accent} />

        {/* ── Thanks ── */}
        <div className="relative mt-10 flex flex-col items-center px-6 pb-4">
          <SnStars />
          <SnShootingStars />
          <SnRisingLilies />
          <SnScroll from="zoom" className="flex flex-col items-center">
          <p lang="km" className="text-[26px]"><SnShine className="font-moul leading-[1.9]">សូមអរគុណ</SnShine></p>
          <p lang="en" className="font-serif text-base italic" style={{ color: accent }}>Thank you for celebrating with us</p>
          <p className="mt-2 text-sm"><span lang="km">{inv.groomKm} &amp; {inv.brideKm}</span><span className="lang-sep"> · </span><span lang="en">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</span></p>
          </SnScroll>
          <SnDivider className="mt-6" width={210} />
        </div>

        <MadeWith tone="dark" />
      </div>
    </div>
  );
}
