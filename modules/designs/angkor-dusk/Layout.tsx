import { DuskAir } from "./DuskAir";
import { PhotoViewer } from "./PortraitPreview";
import "./Invitation.css";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { CoupleSides, EventDate, GuestGreeting, InviteText, VenueDetails, coverPhoto, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { AngkorPhoto, DUSK, DuskSky } from "./art";
import { AdCalmScroll } from "./motion";
import { AdArch, AdBloom, AdCard, AdEmerge, AdGateways, AdHero, AdLamp, AdNightfall, AdSectionHead, LotusCorners, LotusRule } from "./scenes";

/**
 * Angkor Dusk: Angkor Wat from sunset to night, and the pink sacred lotus.
 * 1. Cover: the photograph of Angkor Wat at dusk filling the screen, the
 *    heading, names and date over its sky. It holds while the guest scrolls: the
 *    couple's photo rises out of the moat in a temple arch and night falls.
 * 2. An ivory card under a carved Apsara lintel: the invitation, the families, the date.
 * 3. Schedule: each time lights up as it reaches the middle of the screen.
 * 4. Photos: the section holds while the guest walks through temple gateways,
 *    each photo coming towards them and passing to reveal the next.
 * 5. Venue. Sections 3–5 each open with a lotus bud that blooms.
 * 6. Thanks: night over Angkor Wat, the stars out above it.
 * As the guest scrolls, night falls: real stars come out over the page
 * (AdNightfall). All motion is CSS (`.ad-*` in app/globals.css), tied to the scroll.
 */
export function AngkorDuskLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  const gallery = galleryPhotos(inv, photos).map((p, i, list) => ({
    id: p.id, src: p.url, alt: photoAlt(inv, i, list.length),
  }));
  const type = eventType(template.eventType);

  // `overflow-clip`, not `hidden`: a hidden box is a scroll container, which would tie the
  // scroll-linked motion (.ad-*) to this box instead of the page.
  return (
    <div className="relative isolate overflow-clip pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-center" style={{ background: DUSK.night, color: DUSK.ivory }}>
      <div className="absolute inset-0 -z-20">
        <DuskSky />
        <AdNightfall />
      </div>
      <AdCalmScroll />
      <PhotoViewer photos={gallery}>

      {/* ── 1. Cover: Angkor Wat held on the screen while the couple rises out of the moat ── */}
      <AdHero
        words={
          <GuestStagger onMount delay={0.55} stagger={0.12} as="header" className="flex flex-col items-center px-5 pt-[max(68px,9svh)]">
            <GuestStaggerItem lang="km" className="font-moul text-[15px] leading-[1.8]" style={{ color: DUSK.goldLight }}>
              {type.headingKm}
            </GuestStaggerItem>
            <GuestStaggerItem lang="en" className="font-serif text-[13px] italic" style={{ color: accent }}>
              {type.en}
            </GuestStaggerItem>
            <GuestStaggerItem as="h1" lang="en" className="ad-names font-serif italic">
              {shortName(inv.groomEn)} <span>&amp;</span> {shortName(inv.brideEn)}
            </GuestStaggerItem>
            <GuestStaggerItem lang="km" className="ad-names font-moul">
              {inv.groomKm} <span>&amp;</span> {inv.brideKm}
            </GuestStaggerItem>
            <GuestStaggerItem className="ad-when">
              <span lang="km">{formatKhmerDate(inv.eventDate)}</span>
              <span lang="en">{formatEnglishDate(inv.eventDate)}</span>
              {inv.venueNameKm && <span lang="km" className="block">{inv.venueNameKm}</span>}
              {inv.venueNameEn && <span lang="en" className="block">{inv.venueNameEn}</span>}
            </GuestStaggerItem>
          </GuestStagger>
        }
        couple={cover && <AdArch src={cover.url} alt={photoAlt(inv, 0, gallery.length)} priority className="drop-shadow-[0_24px_30px_rgba(10,4,16,0.75)]" />}
      />
      {/* One continuous layer above the sunset, behind the cards and gallery. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="ad-screen sticky top-0 overflow-clip"><DuskAir /></div>
      </div>

      <div className="relative">
        {/* ── 2. Invitation card ── */}
        <div data-preview-section="card" />
        <div className="ad-reveal mx-5 mt-6">
          <AdCard>
            {guest && <GuestGreeting guest={guest} accent="#8A6A1F" />}
            <div className="ad-invite-copy"><InviteText eventType={template.eventType} /></div>
            <div className="ad-partners"><CoupleSides invitation={inv} accent="#996028" /></div>
            <LotusRule paper />
            <div className="ad-date mt-4"><EventDate invitation={inv} url={url} /></div>
          </AdCard>
        </div>

        {/* ── 3. Schedule: a lotus opening at each time, the time lighting up in gold as it reaches the middle ── */}
        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section id="ad-schedule" className="scroll-mt-20">
            <AdSectionHead km="កម្មវិធី" en="Schedule" />
            <ol className="ad-timeline relative mx-auto mt-8 w-[84%] text-left">
              {inv.schedule.map((ev, i) => (
                <li key={ev.id ?? i} className="relative flex gap-4 pb-8 last:pb-0">
                  <AdBloom size={40} className="shrink-0" />
                  <div className="ad-reveal min-w-0 wrap-anywhere">
                    <AdLamp className="mb-1 text-[19px] leading-[1.7] font-semibold tabular-nums"><span lang="km">{formatTime(ev.time, "km")}</span><span lang="en" className="font-serif text-[22px]">{formatTime(ev.time, "en")}</span></AdLamp>
                    <span lang="km" className="block text-[16px] leading-[1.8]">{ev.titleKm}</span>
                    <span lang="en" className="block text-[15px] leading-relaxed" style={{ color: DUSK.ivory }}>{ev.titleEn}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ── 4. Photos: a walk through the temple's gateways, one photo after another ── */}
        <div data-preview-section="gallery" />
        {gallery.length > 0 && (
          <section id="ad-gallery" className="scroll-mt-20">
            <AdSectionHead km="រូបភាពអនុស្សាវរីយ៍" en="Our moments" />
            <AdGateways photos={gallery} />
            <AdEmerge><p className="mt-4 px-6 text-[12px]" style={{ color: DUSK.muted }}>
              <span lang="km" className="leading-[1.8]">យើងនឹករំលឹកជានិច្ច</span><span className="lang-sep"> · </span><span lang="en">Moments we will always remember</span>
            </p></AdEmerge>
          </section>
        )}

        {/* ── 5. Venue ── */}
        <div data-preview-section="venue" />
        <section id="ad-venue" className="scroll-mt-20">
          <AdSectionHead km="ទីកន្លែង" en="Venue" />
          <div className="ad-reveal ad-venue-card relative mx-5 mt-7 rounded-[18px] border-2 border-[#dbb273] bg-[#fbf5ea] px-3 pt-3 pb-10 text-center wrap-anywhere">
            <VenueDetails invitation={inv} />
            <LotusCorners />
          </div>
          {inv.startTime && (
            <AdEmerge><p lang="km" className="mt-5 text-[14px] leading-[1.8]" style={{ color: DUSK.goldLight }}>
              {formatKhmerDate(inv.eventDate)} · {formatTime(inv.startTime, "km")}
            </p><p lang="en" className="mt-5 text-[14px]" style={{ color: DUSK.goldLight }}>
              {formatEnglishDate(inv.eventDate)} · {formatTime(inv.startTime, "en")}
            </p></AdEmerge>
          )}
        </section>

        {/* ── 6. Thanks: night falls over Angkor Wat ── */}
        <div className="ad-night relative mt-14 flex flex-col items-center overflow-clip pt-8 pb-[min(78%,39svh)]">
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10">
            <AngkorPhoto fade="both" className="aspect-[2400/2916] max-h-[61svh] w-full" />
            {/* The dusk in the photo deepening into night, and the stars coming out over the temple. */}
            <span className="ad-night-veil absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, rgba(12,8,30,0.8) 16%, rgba(14,9,32,0.55) 45%, rgba(14,9,32,0.25) 60%, transparent 85%)" }} />
            <span className="ad-night-stars brightness-[.45] absolute inset-x-0 top-0 h-[48%]" style={{ backgroundImage: `url(${DUSK.art("stars")})`, backgroundSize: "560px auto", maskImage: "linear-gradient(transparent, #000 25%, #000 70%, transparent)", WebkitMaskImage: "linear-gradient(transparent, #000 25%, #000 70%, transparent)" }} />
          </div>
          <AdBloom size={56} />
          <AdEmerge className="relative mt-3 flex w-full flex-col items-center px-6 text-balance wrap-anywhere">
            <p lang="km" className="font-moul text-[28px] leading-[1.9]" style={{ color: DUSK.goldLight }}>សូមអរគុណ</p>
            <p lang="en" className="font-serif text-[clamp(24px,6vw,30px)] leading-tight italic" style={{ color: DUSK.goldLight }}>Thank you for celebrating with us</p>
            <LotusRule />
            <p className="mt-3 text-base text-[#fff0da]"><span lang="km" className="leading-[1.8]">{inv.groomKm} &amp; {inv.brideKm}</span><span className="lang-sep"> · </span><span lang="en">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</span></p>
          </AdEmerge>
        </div>

        <MadeWith tone="dark" />
      </div>
      </PhotoViewer>
    </div>
  );
}
