/* eslint-disable @next/next/no-img-element -- photos and the KHQR come from Supabase Storage (signed URLs) */
import type { ReactNode } from "react";
import { headingKm } from "@/components/invitation/TemplateArt";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { DirectionsLink, MadeWith } from "../../islands";
import { GuestParallax, GuestReveal, GuestStagger, GuestStaggerItem } from "../../reveal";
import { EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "../../sections";
import type { LayoutProps } from "../types";
import { OpenSheetButton } from "./OpenSheetButton";

/**
 * Artwork from the Canva design "Blush Pavilion wedding invitation cover"
 * (DAHc7ShnRB4, pages 2 to 6), exported from DAHc7UN-pO4 and sliced so a page
 * can be any height: blossoms at the top, tiling pillars, trees at the bottom.
 */
const ART = {
  top: "/templates/pavilion/frame-top.jpg", // 1080 × 600
  bottom: "/templates/pavilion/frame-bottom.jpg", // 1080 × 460
  pillarLeft: "/templates/pavilion/pillar-left.jpg", // 215 × 260, tiles vertically
  pillarRight: "/templates/pavilion/pillar-right.jpg", // 145 × 260
  divider: "/templates/pavilion/divider.png", // 630 × 94
  pavilion: "/templates/pavilion/pavilion.jpg", // 580 × 690
};

/** Flat blush the Canva sky settles into below the blossoms. */
export const PAVILION_BLUSH = "#F6DAD6";

const panel = "rounded-2xl border border-gold/60 bg-ivory/75 shadow-[0_6px_18px_rgba(122,31,43,0.06)]";

/**
 * The Blush Pavilion sections under the cover, one framed "page" each, as in
 * the Canva design: invitation, schedule, gallery, venue, then reply & gift.
 */
export function PavilionSections({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const gallery = galleryPhotos(inv, photos);
  const wedding = template.eventType === "wedding";
  return (
    <>
      {/* data-preview-section markers let the editor's side preview scroll to the part being edited. */}
      <div data-preview-section="card" />
      <PavilionPage>
        <PageHeading km={headingKm(template)} en={wedding ? "Wedding Invitation" : "Engagement Invitation"} />
        {guest && <GuestGreeting guest={guest} accent="#B07F3C" />}
        <Parents invitation={inv} />
        <GuestReveal className="mt-4">
          <InviteText eventType={template.eventType} />
        </GuestReveal>
        <GuestStagger stagger={0.14} className="mt-5">
          <GuestStaggerItem variant="maskUp" lang="km" className="font-moul text-[19px] leading-[1.9]">{inv.groomKm} &amp; {inv.brideKm}</GuestStaggerItem>
          <GuestStaggerItem variant="maskUp" lang="en" className="font-serif text-[clamp(28px,8.5cqw,40px)] leading-tight">
            {shortEn(inv.groomEn)} &amp; {shortEn(inv.brideEn)}
          </GuestStaggerItem>
          <GuestStaggerItem variant="drawX">
            <Divider className="my-4 w-[44cqw]" />
          </GuestStaggerItem>
        </GuestStagger>
        <GuestReveal>
          <EventDate invitation={inv} url={url} />
        </GuestReveal>
      </PavilionPage>

      <div data-preview-section="schedule" />
      {inv.schedule.length > 0 && (
        <PavilionPage>
          <PageHeading km="កម្មវិធី" en="Schedule" />
          <div lang="km" className="text-[15px] leading-[1.8] font-semibold">{formatKhmerDate(inv.eventDate)}</div>
          <div lang="en" className="text-[13px] text-ink-soft">{formatEnglishDate(inv.eventDate)}</div>
          <GuestStagger as="ol" stagger={0.1} delay={0.15} className={cn(panel, "mt-4 px-3 pt-5 pb-1 text-left")}>
            {inv.schedule.map((ev, i) => (
              <GuestStaggerItem as="li" key={ev.id ?? i} className="grid grid-cols-[4.2rem_14px_1fr] gap-2.5">
                <div className="pt-0.5 text-right">
                  {ev.time && (
                    <>
                      <div lang="km" className="text-[15px] leading-[1.6] font-bold text-gold-deep">{formatTime(ev.time, "km")}</div>
                      <div lang="en" className="text-[11px] text-ink-soft">{formatTime(ev.time, "en")}</div>
                    </>
                  )}
                </div>
                <div aria-hidden className="flex flex-col items-center">
                  <span className="mt-2 size-3.5 shrink-0 rounded-full border-[3px] border-ivory bg-gold-deep shadow-[0_0_0_1px_var(--color-gold)]" />
                  <span className={cn("w-px grow", i < inv.schedule.length - 1 && "bg-gold/70")} />
                </div>
                <div className="min-w-0 pb-5">
                  <div lang="km" className="text-[15px] leading-[1.7] font-semibold">{ev.titleKm}</div>
                  <div lang="en" className="text-[13px] text-ink-soft">{ev.titleEn}</div>
                </div>
              </GuestStaggerItem>
            ))}
          </GuestStagger>
        </PavilionPage>
      )}

      <div data-preview-section="gallery" />
      {gallery.length > 0 && (
        <PavilionPage>
          <PageHeading km="រូបភាពអនុស្សាវរីយ៍" en="Our Moments" />
          <GuestStagger as="ul" stagger={0.08} className="grid grid-cols-2 gap-2.5">
            {gallery.map((p, i) => (
              <GuestStaggerItem as="li" key={p.id} className={cn(i === 0 && "col-span-2 px-[6cqw]")}>
                <div className={cn("border-2 border-gold-deep/80 bg-ivory p-1", i === 0 ? "rounded-t-full rounded-b-xl" : "rounded-2xl")}>
                  <GuestParallax zoom={1.25} speed={8} className={i === 0 ? "rounded-t-full rounded-b-lg" : "rounded-xl"}>
                    <img src={p.url} alt={photoAlt(inv, i, gallery.length)} loading="lazy" className="aspect-[5/6] w-full object-cover" />
                  </GuestParallax>
                </div>
              </GuestStaggerItem>
            ))}
          </GuestStagger>
          <GuestReveal className="mt-4">
            <p lang="km" className="text-sm leading-[1.8]">គ្រប់ពេលវេលាជាមួយគ្នា គឺជាពរជ័យ</p>
            <p lang="en" className="font-serif text-sm text-ink-soft italic">Every moment with you is a blessing</p>
          </GuestReveal>
        </PavilionPage>
      )}

      <div data-preview-section="venue" />
      <PavilionPage>
        <PageHeading km="ទីកន្លែង" en="Venue" />
        <GuestReveal>
          <GuestParallax speed={14}>
          <img
            src={ART.pavilion}
            alt=""
            aria-hidden
            className="mx-auto w-[56cqw] [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_75%)]"
          />
          </GuestParallax>
        </GuestReveal>
        <GuestReveal className="mt-2">
          <div lang="km" className="text-[17px] leading-[1.7] font-semibold">{inv.venueNameKm}</div>
          <div lang="en" className="font-serif text-[15px]">{inv.venueNameEn}</div>
          {(inv.venueAddressKm || inv.venueAddressEn) && (
            <div className="mt-1 text-[13px] text-ink-soft">
              <span lang="km" className="leading-[1.7]">{inv.venueAddressKm}</span>
              {inv.venueAddressKm && inv.venueAddressEn && <br />}
              <span lang="en" className="italic">{inv.venueAddressEn}</span>
            </div>
          )}
        </GuestReveal>
        <GuestReveal className="mt-4">
          {hasMapPin(inv) && (
            <div className={cn(panel, "overflow-hidden p-1")}>
              <VenueMap
                lat={inv.lat}
                lng={inv.lng}
                zoom={15}
                label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`}
                className="h-40 rounded-xl"
              />
            </div>
          )}
          <DirectionsLink invitation={inv} />
        </GuestReveal>
      </PavilionPage>

      <PavilionPage>
        <PageHeading km="សូមឆ្លើយតប" en="Kindly Reply" />
        <GuestReveal>
          <p lang="km" className="text-sm leading-[1.8]">សូមជូនដំណឹងមកយើងខ្ញុំ ថាលោកអ្នកអាចអញ្ជើញចូលរួមបានឬទេ</p>
          <p lang="en" className="text-[13px] text-ink-soft">Please let us know if you can join us</p>
          <OpenSheetButton
            which="rsvp"
            className="mx-auto mt-4 flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-maroon px-7 text-[15px] font-bold text-white hover:bg-maroon-dark"
          >
            <span lang="km" className="leading-[1.7]">ឆ្លើយតប</span>&nbsp;·&nbsp;<span lang="en">RSVP</span>
          </OpenSheetButton>
        </GuestReveal>
        {inv.giftQrUrl && (
          <>
            <Divider className="my-6 w-[58cqw]" />
            <PageHeading km="ចំណងដៃ" en="Wedding Gift" divider={false} />
            <GuestReveal>
              <OpenSheetButton which="gift" label="ចំណងដៃ · Open the gift KHQR" className={cn(panel, "mx-auto block w-[46cqw] cursor-pointer p-[3cqw]")}>
                <img src={inv.giftQrUrl} alt="" className="aspect-square w-full rounded-lg bg-white object-contain" />
              </OpenSheetButton>
              <p lang="km" className="mt-2 text-xs leading-[1.7] text-ink-soft">ចុចលើ KHQR ដើម្បីរក្សាទុក · Tap to save the KHQR</p>
            </GuestReveal>
          </>
        )}
        <GuestReveal className="mt-6">
          <p lang="km" className="text-sm leading-[1.8]">សូមអរគុណចំពោះក្តីស្រលាញ់ និងពរជ័យ</p>
          <p lang="en" className="font-serif text-sm italic">Thank you for your love and blessings</p>
        </GuestReveal>
      </PavilionPage>

      <MadeWith />
    </>
  );
}

const shortEn = (s: string) => s.split(" ").at(-1) || s;

/** One Canva page: blossoms and capitals on top, tiling pillars down the sides, trees at the foot. */
function PavilionPage({ children }: { children: ReactNode }) {
  return (
    <section className="relative" style={{ background: PAVILION_BLUSH }}>
      <div className="@container relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[55cqw] h-[30cqw] bg-linear-to-b from-[#F3DFD8] to-[#F6DAD6]" />
        <div
          aria-hidden
          className="pointer-events-none absolute top-[55cqw] bottom-[42cqw] left-0 w-[19.9cqw] bg-repeat-y"
          style={{ backgroundImage: `url(${ART.pillarLeft})`, backgroundSize: "100% auto" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-[55cqw] right-0 bottom-[42cqw] w-[13.43cqw] bg-repeat-y"
          style={{ backgroundImage: `url(${ART.pillarRight})`, backgroundSize: "100% auto" }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[55.6cqw] bg-cover bg-top" style={{ backgroundImage: `url(${ART.top})` }} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[42.6cqw] bg-cover bg-bottom" style={{ backgroundImage: `url(${ART.bottom})` }} />
        <div className="relative px-[19cqw] pt-[22cqw] pb-[30cqw] text-center text-maroon">{children}</div>
      </div>
    </section>
  );
}

/**
 * Gold Khmer title in Moul over the italic English one, then the gold flower
 * divider. Each line slides up from behind a mask and the divider grows out from the centre.
 */
function PageHeading({ km, en, divider = true }: { km: string; en: string; divider?: boolean }) {
  return (
    <GuestStagger as="h2" stagger={0.12} className="mb-4 flex flex-col items-center text-gold-deep">
      <GuestStaggerItem as="span" variant="maskUp" lang="km" className="font-moul text-[clamp(17px,5.2cqw,24px)] leading-[1.9]">{km}</GuestStaggerItem>
      <GuestStaggerItem as="span" variant="maskUp" lang="en" className="font-serif text-[clamp(15px,4.3cqw,20px)] italic">{en}</GuestStaggerItem>
      {divider && (
        <GuestStaggerItem as="span" variant="drawX" className="block">
          <Divider className="mt-2 w-[58cqw]" />
        </GuestStaggerItem>
      )}
    </GuestStagger>
  );
}

function Divider({ className }: { className?: string }) {
  return <img src={ART.divider} alt="" aria-hidden className={cn("mx-auto h-auto max-w-none", className)} />;
}

/** Both families' parents side by side in an ivory card; nothing when none are filled in. */
function Parents({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => {
    const p = inv.parents[s];
    return p.fatherKm || p.motherKm || p.fatherEn || p.motherEn;
  });
  if (sides.length === 0) return null;
  return (
    <GuestReveal className={cn(panel, "mt-2 grid gap-3 px-3 py-4 text-[13px]", sides.length === 2 && "grid-cols-2")}>
      {sides.map((side) => {
        const p = inv.parents[side];
        const groom = side === "groom";
        return (
          <div key={side} className="min-w-0">
            <div lang="km" className="leading-[1.7] font-semibold text-gold-deep">{groom ? "ខាងកូនប្រុស" : "ខាងកូនស្រី"}</div>
            <div lang="en" className="text-[11px] text-ink-soft">{groom ? "Groom's parents" : "Bride's parents"}</div>
            {p.fatherKm && <div lang="km" className="mt-1.5 leading-[1.7]">{p.fatherKm}</div>}
            {p.motherKm && <div lang="km" className="leading-[1.7]">{p.motherKm}</div>}
            {(p.fatherEn || p.motherEn) && (
              <div lang="en" className="mt-0.5 text-[11px] text-ink-soft">{[p.fatherEn, p.motherEn].filter(Boolean).join(" & ")}</div>
            )}
          </div>
        );
      })}
    </GuestReveal>
  );
}
