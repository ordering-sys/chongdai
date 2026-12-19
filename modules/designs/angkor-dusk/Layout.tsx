import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { CoupleSides, EventDate, GuestGreeting, InviteText, VenueDetails, coverPhoto, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { AdLotus, AngkorPhoto, DUSK, DuskSky } from "./art";
import { AdCalmScroll } from "./motion";
import { AdArch, AdBloom, AdCard, AdEmerge, AdGateways, AdHero, AdLamp, AdNightfall, AdSectionHead } from "./scenes";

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
  const gallery = galleryPhotos(inv, photos);
  const type = eventType(template.eventType);

  // `overflow-clip`, not `hidden`: a hidden box is a scroll container, which would tie the
  // scroll-linked motion (.ad-*) to this box instead of the page.
  return (
    <div className="relative overflow-clip pb-28 text-center" style={{ background: DUSK.night, color: DUSK.ivory }}>
      <DuskSky />
      <AdNightfall />
      <AdCalmScroll />

      {/* ── 1. Cover: Angkor Wat held on the screen while the couple rises out of the moat ── */}
      <AdHero
        words={
          <GuestStagger onMount delay={0.55} stagger={0.12} as="header" className="flex flex-col items-center px-6 pt-20">
            <GuestStaggerItem lang="km" className="font-moul text-[15px] leading-[1.8]" style={{ color: DUSK.goldLight }}>
              {type.headingKm}
            </GuestStaggerItem>
            <GuestStaggerItem lang="en" className="font-serif text-[13px] italic" style={{ color: accent }}>
              {type.en}
            </GuestStaggerItem>
            <GuestStaggerItem as="h1" lang="en" className="mt-3 font-serif text-[40px] leading-[1.05] drop-shadow-[0_2px_12px_rgba(10,4,20,0.7)]">
              {shortName(inv.groomEn)}
              <span className="block italic" style={{ color: DUSK.goldLight }}>&amp; {shortName(inv.brideEn)}</span>
            </GuestStaggerItem>
            <GuestStaggerItem lang="km" className="mt-2 font-moul text-[17px] leading-[1.9] drop-shadow-[0_2px_10px_rgba(10,4,20,0.8)]" style={{ color: DUSK.goldLight }}>
              {inv.groomKm} &amp; {inv.brideKm}
            </GuestStaggerItem>
            <GuestStaggerItem lang="km" className="text-[14px] leading-[1.8] drop-shadow-[0_1px_8px_rgba(10,4,20,0.9)]">{formatKhmerDate(inv.eventDate)}</GuestStaggerItem>
            <GuestStaggerItem lang="en" className="text-[11px] tracking-[0.16em]" style={{ color: DUSK.muted }}>{formatEnglishDate(inv.eventDate)}</GuestStaggerItem>
          </GuestStagger>
        }
        couple={cover && <AdArch src={cover.url} alt="" priority className="drop-shadow-[0_24px_30px_rgba(10,4,16,0.75)]" />}
      />

      <div className="relative">
        {/* ── 2. Invitation card ── */}
        <div data-preview-section="card" />
        <AdEmerge className="mx-5 mt-6">
          <AdCard>
            {guest && <GuestGreeting guest={guest} accent="#8A6A1F" />}
            <InviteText eventType={template.eventType} />
            <CoupleSides invitation={inv} accent={accent} />
            <div aria-hidden className="mt-6 flex items-center justify-center gap-2">
              <span className="h-px w-16" style={{ background: `linear-gradient(270deg, ${accent}, transparent)` }} />
              <AdLotus bud className="w-4" />
              <span className="h-px w-16" style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
            </div>
            <div className="mt-4"><EventDate invitation={inv} url={url} /></div>
          </AdCard>
        </AdEmerge>

        {/* ── 3. Schedule: a lotus opening at each time, the time lighting up in gold as it reaches the middle ── */}
        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section>
            <AdSectionHead km="កម្មវិធី" en="Schedule" />
            <ol className="relative mx-auto mt-10 w-[84%] text-left">
              <span aria-hidden className="absolute top-6 bottom-6 left-[19px] w-px" style={{ background: `linear-gradient(transparent, ${DUSK.gold}99 12%, ${DUSK.gold}99 88%, transparent)` }} />
              {inv.schedule.map((ev, i) => (
                <li key={ev.id ?? i} className="relative flex gap-4 pb-9 last:pb-0">
                  <AdBloom size={40} className="shrink-0" />
                  <AdEmerge className="min-w-0 pt-1">
                    <AdLamp className="text-[19px] leading-[1.7] font-bold"><span lang="km">{formatTime(ev.time, "km")}</span><span lang="en">{formatTime(ev.time, "en")}</span></AdLamp>
                    <span lang="km" className="block text-[16px] leading-[1.8]">{ev.titleKm}</span>
                    <span lang="en" className="block text-[12px]" style={{ color: DUSK.muted }}>{ev.titleEn}</span>
                  </AdEmerge>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ── 4. Photos: a walk through the temple's gateways, one photo after another ── */}
        <div data-preview-section="gallery" />
        {gallery.length > 0 && (
          <section>
            <AdSectionHead km="រូបភាពអនុស្សាវរីយ៍" en="Our moments" />
            <AdGateways photos={gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }))} />
            <AdEmerge><p className="mt-4 px-6 text-[12px]" style={{ color: DUSK.muted }}>
              <span lang="km" className="leading-[1.8]">យើងនឹករំលឹកជានិច្ច</span><span className="lang-sep"> · </span><span lang="en">Moments we will always remember</span>
            </p></AdEmerge>
          </section>
        )}

        {/* ── 5. Venue ── */}
        <div data-preview-section="venue" />
        <section>
          <AdSectionHead km="ទីកន្លែង" en="Venue" />
          <AdEmerge className="mx-5 mt-10">
            <div className="rounded-[18px] p-0.5 shadow-[0_28px_60px_-22px_rgba(8,3,14,0.9)]" style={{ background: `linear-gradient(145deg, ${DUSK.goldLight}, ${DUSK.gold} 40%, #9A7A3A 70%, ${DUSK.goldLight})` }}>
              <div className="overflow-hidden rounded-2xl text-left text-charcoal" style={{ background: "#FBF5EA" }}>
                <VenueDetails invitation={inv} />
              </div>
            </div>
          </AdEmerge>
          {inv.startTime && (
            <AdEmerge><p lang="km" className="mt-5 text-[14px] leading-[1.8]" style={{ color: DUSK.goldLight }}>
              {formatKhmerDate(inv.eventDate)} · {formatTime(inv.startTime, "km")}
            </p><p lang="en" className="mt-5 text-[14px]" style={{ color: DUSK.goldLight }}>
              {formatEnglishDate(inv.eventDate)} · {formatTime(inv.startTime, "en")}
            </p></AdEmerge>
          )}
        </section>

        {/* ── 6. Thanks: night falls over Angkor Wat ── */}
        <div className="ad-night relative mt-20 flex flex-col items-center overflow-clip pt-10 pb-[82%]">
          <div aria-hidden className="absolute inset-x-0 bottom-0">
            <AngkorPhoto fade="both" className="aspect-[2400/2916] w-full" />
            {/* The dusk in the photo deepening into night, and the stars coming out over the temple. */}
            <span className="ad-night-veil absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, rgba(12,8,30,0.8) 16%, rgba(14,9,32,0.55) 45%, rgba(14,9,32,0.25) 60%, transparent 85%)" }} />
            <span className="ad-night-stars absolute inset-x-0 top-0 h-[48%]" style={{ backgroundImage: `url(${DUSK.art("stars")})`, backgroundSize: "560px auto", maskImage: "linear-gradient(transparent, #000 25%, #000 70%, transparent)", WebkitMaskImage: "linear-gradient(transparent, #000 25%, #000 70%, transparent)" }} />
          </div>
          <AdBloom size={110} />
          <AdEmerge className="relative flex flex-col items-center px-6">
            <p lang="km" className="font-moul text-[28px] leading-[1.9]" style={{ color: DUSK.goldLight }}>សូមអរគុណ</p>
            <p lang="en" className="font-serif text-base italic" style={{ color: accent }}>Thank you for celebrating with us</p>
            <p className="mt-2 text-sm"><span lang="km" className="leading-[1.8]">{inv.groomKm} &amp; {inv.brideKm}</span><span className="lang-sep"> · </span><span lang="en">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</span></p>
          </AdEmerge>
        </div>

        <MadeWith tone="dark" />
      </div>
    </div>
  );
}
