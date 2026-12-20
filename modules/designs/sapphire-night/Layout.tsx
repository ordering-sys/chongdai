import { eventType } from "@/lib/event-types";
import { SAPPHIRE, SapphireSky, SnScroll } from "./art";
import { SnBand, SnCoverArch, SnDetail, SnDivider, SnRisingLilies, SnFilmPhoto, SnInviteCard, SnPhotoReel, SnPageFireflies, SnCalmScroll, SnRoundFrame, SnScheduleItem, SnShine, SnShootingStars, SnStars } from "./motion";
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
 * 1. Cover: names, framed portrait, date, time and venue.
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

  // `overflow-clip`, not `hidden`: a hidden box is a scroll container, which would tie the
  // scroll-linked motion (.sn-scroll, .sn-cover-*) to this box instead of the page.
  return (
    <div className="relative overflow-clip pb-28 text-center" style={{ background: bg, color: fg }}>
      <SapphireSky />
      <SnPageFireflies />
      <SnCalmScroll />

      {/* ── 1. Cover ── */}
      <GuestStagger onMount delay={0.5} stagger={0.17} as="header" className="relative flex flex-col items-center">
        <SnStars className="inset-x-0 top-0 h-[45%]" />
        <div className="sn-cover-title relative flex w-full flex-col items-center px-5 pt-[max(68px,9dvh)]">
          <GuestStaggerItem lang="km" className="font-moul text-base leading-loose" style={{ color: GOLD_LIGHT }}>{type.headingKm}</GuestStaggerItem>
          <GuestStaggerItem lang="en" className="font-serif text-[13px] font-medium tracking-[0.16em] uppercase" style={{ color: GOLD_LIGHT }}>{type.headingEn}</GuestStaggerItem>
          <GuestStaggerItem as="h1" className="mt-2 max-w-full wrap-anywhere text-balance [--sn-name-gold:#f4d89c]">
            <span lang="en" className="font-serif text-[clamp(31px,9vw,44px)] leading-tight italic">
              <SnShine onMount delay={0.9} className="max-w-full px-1 pb-1">{shortName(inv.groomEn)} <span className="text-[0.76em] not-italic">&amp;</span> {shortName(inv.brideEn)}</SnShine>
            </span>
            <span lang="km" className="font-moul text-[clamp(20px,5.6vw,27px)] leading-[1.9]">
              <SnShine onMount delay={0.9} className="max-w-full">{inv.groomKm} និង {inv.brideKm}</SnShine>
            </span>
          </GuestStaggerItem>
        </div>
        {cover && <SnCoverArch src={cover.url} />}

        <SnDetail className="relative w-full px-5 text-balance wrap-anywhere text-[#fff4df]">
          <p lang="km" className="text-base leading-loose">{formatKhmerDate(inv.eventDate)}</p>
          <p lang="en" className="font-serif text-[clamp(18px,5vw,22px)] leading-snug">{formatEnglishDate(inv.eventDate)}</p>
          {inv.startTime && (
            <p className="mt-1 text-base leading-relaxed font-medium tabular-nums" style={{ color: GOLD_LIGHT }}>
              <span lang="km">{formatTime(inv.startTime, "km")}</span>
              <span lang="en">{formatTime(inv.startTime, "en")}</span>
            </p>
          )}
        </SnDetail>
        {(inv.venueNameKm || inv.venueNameEn) && (
          <SnDetail className="relative w-full px-6 text-base leading-relaxed wrap-anywhere text-balance text-[#e5edfc]">
            <svg aria-hidden viewBox="0 0 148 10" className="mx-auto my-2 h-2.5 w-36 fill-[#e8c684]">
              <path d="M0 5 63 4.5V5.5ZM148 5 85 4.5V5.5ZM74 0 78 5 74 10 70 5Z" />
              <circle cx="66" cy="5" r="1.5" /><circle cx="82" cy="5" r="1.5" />
            </svg>
            <span lang="km">{inv.venueNameKm || inv.venueNameEn}</span>
            <span lang="en">{inv.venueNameEn || inv.venueNameKm}</span>
          </SnDetail>
        )}
        <GuestStaggerItem className="mt-5 flex w-full scroll-mb-28 justify-center px-6 pb-2 [&_button]:scroll-mb-28"><AddToCalendar invitation={inv} url={url} tone="navy" /></GuestStaggerItem>
      </GuestStagger>

      <div className="relative">
        {/* ── 2. Invitation card (no band, as in Canva) ── */}
        <div data-preview-section="card" />
        {/* Solid as it arrives (a fading ivory card reads as a grey box); its lines rise in instead. */}
        <SnScroll hold className="mx-6 mt-6">
          <SnInviteCard>
            {/* Each line rises in softly as it scrolls into view (`.sn-lines` in app/globals.css). */}
            <div className="sn-lines">
              {guest && <GuestGreeting guest={guest} accent="#8A6A1F" />}
              <h2 lang="km" className="font-moul text-[20px] leading-[1.9] text-[#805b20]">សូមគោរពអញ្ជើញ</h2>
              <h2 lang="en" className="font-serif text-[22px] italic text-[#805b20]">With joy, we invite you</h2>
              <p lang="km" className="mt-4 text-[15px] leading-[1.9] text-balance">{invite.km}</p>
              <p lang="en" className="mx-auto mt-3 max-w-[30ch] font-serif text-base leading-relaxed text-balance">{invite.en}</p>
              <p lang="km" className="mt-5 font-moul text-[clamp(19px,5.6vw,25px)] leading-[1.9] wrap-anywhere text-balance">{inv.groomKm} <span className="text-base text-[#805b20]">និង</span> {inv.brideKm}</p>
              <p lang="en" className="mt-5 font-serif text-[clamp(28px,8vw,38px)] leading-tight wrap-anywhere text-balance italic">
                {shortName(inv.groomEn)} <span className="text-[0.8em] text-[#805b20] not-italic">&amp;</span> {shortName(inv.brideEn)}
              </p>
              <div aria-hidden className="mx-auto my-5 flex w-32 items-center gap-2 before:h-px before:flex-1 before:bg-[#c49b52] after:h-px after:flex-1 after:bg-[#c49b52]">
                <span className="size-2 rotate-45 border border-[#b58a40] bg-[#19365e]" />
              </div>
              <p lang="km" className="text-[16px] leading-[1.8]">{formatKhmerDate(inv.eventDate)}</p>
              <p lang="en" className="font-serif text-[17px] leading-relaxed text-balance text-[#74501c]">{formatEnglishDate(inv.eventDate)}</p>
              {/* Parents, when the host filled them in. */}
              <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,118px),1fr))] gap-3 border-t border-[#dfc898] pt-4 wrap-anywhere text-balance empty:hidden *:mt-0 *:bg-transparent *:p-0 *:text-sm *:leading-relaxed *:text-[#182f50] [&_span]:text-[#74501c]">
                <ParentsBlock invitation={inv} side="groom" />
                <ParentsBlock invitation={inv} side="bride" />
              </div>
            </div>
          </SnInviteCard>
        </SnScroll>

        {/* ── 3. Schedule ── */}
        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section id="sn-schedule" className="scroll-mt-20">
            <GuestReveal className="mt-20 flex flex-col items-center px-6">
              <span aria-hidden className="aspect-[360/98] w-[56%] max-w-[190px] bg-[url('/templates/sapphire-night/lotus-plaque.webp')] bg-cover bg-top" />
              <h2 className="mt-2 text-[#f8dfa5]">
                <span lang="km" className="font-moul text-2xl leading-loose">កម្មវិធី</span>
                <span lang="en" className="font-serif text-3xl italic">Schedule</span>
              </h2>
            </GuestReveal>
            <ol className="mx-auto mt-9 max-w-[390px] px-6 text-left">
              {inv.schedule.map((ev, i) => (
                <SnScheduleItem key={ev.id ?? i} index={i}>
                  <time dateTime={ev.time} className="block text-[#f6da98] tabular-nums">
                    <span lang="km" className="text-lg leading-loose font-bold">{formatTime(ev.time, "km")}</span>
                    <span lang="en" className="font-serif text-2xl leading-9">{formatTime(ev.time, "en")}</span>
                  </time>
                  <p className="text-base leading-relaxed wrap-anywhere text-[#f3f5fc]">
                    <span lang="km" className="leading-loose">{ev.titleKm || ev.titleEn}</span>
                    <span lang="en">{ev.titleEn || ev.titleKm}</span>
                  </p>
                </SnScheduleItem>
              ))}
            </ol>
          </section>
        )}

        {/* ── 4. Photos: the gold ring, then pairs ── */}
        <div data-preview-section="gallery" />
        {gallery.length > 0 && (
          <section id="sn-gallery" className="scroll-mt-20">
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
        <section id="sn-venue" className="scroll-mt-20">
          <GuestReveal className="mt-20 px-6 wrap-anywhere text-balance">
            <span aria-hidden className="mx-auto block aspect-[360/98] w-[56%] max-w-[190px] bg-[url('/templates/sapphire-night/lotus-plaque.webp')] bg-cover bg-top" />
            <h2 className="mt-2 text-[#f8dfa5]">
              <span lang="km" className="font-moul text-2xl leading-loose">ទីកន្លែង</span>
              <span lang="en" className="font-serif text-3xl italic">Venue</span>
            </h2>
            <p className="mt-5 text-[#fff5df]">
              <span lang="km" className="text-xl leading-loose font-bold">{inv.venueNameKm || inv.venueNameEn}</span>
              <span lang="en" className="font-serif text-2xl">{inv.venueNameEn || inv.venueNameKm}</span>
            </p>
            {(inv.venueAddressKm || inv.venueAddressEn) && (
              <p className="mx-auto mt-2 max-w-[34ch] text-[15px] leading-relaxed text-[#dee8fa]">
                <span lang="km" className="leading-loose">{inv.venueAddressKm || inv.venueAddressEn}</span>
                <span lang="en">{inv.venueAddressEn || inv.venueAddressKm}</span>
              </p>
            )}
            <p className="mt-4 text-[15px] leading-loose text-[#f6da98]">
              <span lang="km">{formatKhmerDate(inv.eventDate)}{inv.startTime && <span className="block font-semibold tabular-nums">{formatTime(inv.startTime, "km")}</span>}</span>
              <span lang="en">{formatEnglishDate(inv.eventDate)}{inv.startTime && <span className="block font-semibold tabular-nums">{formatTime(inv.startTime, "en")}</span>}</span>
            </p>
          </GuestReveal>
          {hasMapPin(inv) && (
            <SnScroll hold className="relative mx-7 mt-9 rounded-xl border border-[#efca80] bg-[#10213c] p-2">
              <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-60 rounded-md outline outline-[#d3a854]" />
              {["-top-4 -left-4", "-top-4 -right-4 -scale-x-100", "-bottom-6 -left-4", "-bottom-6 -right-4 -scale-x-100"].map((corner) => (
                <span key={corner} aria-hidden className={`pointer-events-none absolute aspect-[5/3] w-14 bg-[url('/templates/sapphire-night/garland.webp')] bg-size-[320%_auto] bg-left bg-no-repeat [mask-image:linear-gradient(to_right,black_78%,transparent)] ${corner}`} />
              ))}
            </SnScroll>
          )}
          <GuestReveal className="mx-6 mt-10 mb-10">
            <DirectionsLink invitation={inv} className="mx-auto flex min-h-12 w-fit max-w-full scroll-mb-28 items-center justify-center gap-2 rounded-full border border-[#ffe6ad] bg-linear-to-br from-[#ffe7ae] to-[#d3a24e] px-7 py-2 font-semibold text-[#10213c] no-underline transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" />
          </GuestReveal>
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
