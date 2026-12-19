/* eslint-disable @next/next/no-img-element -- photos and the KHQR come from Supabase Storage (signed URLs) */
import { eventType } from "@/lib/event-types";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar, DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { BLOSSOM, BlossomBreeze, PAVILION_BLUSH } from "./art";
import { PAVILION_COVER_IMAGE } from "./Cover";
import { PvCountdown } from "./Gallery";
import { PvCalendarIcon, PvVenueIcon } from "./icons";
import { PvGlow, PvMotes, PvSunBloom } from "./light";
import { PvFocus, PvWipe, PvPavilionRise, PvSprigIn, PvSunlight } from "./motion";
import { PV_PART } from "./ids";
import { OpenSheetButton } from "./OpenSheetButton";
import { PvProgramme } from "./Programme";
import { PvGiftReveal, PvReplyEnvelope } from "./Reply";
import { PvVenueMap } from "./Venue";
import { PvPhotoReel } from "./Reel";

/**
 * Artwork from the Canva design "Blush Pavilion wedding invitation cover"
 * (DAHc7ShnRB4), sliced so the page can be any height: blossoms and capitals at
 * the top, pillars that tile down the sides. The ending reuses the cover's own
 * pavilion and balustrade (`PAVILION_COVER_IMAGE`).
 */
const ART = {
  top: "/templates/pavilion/frame-top.jpg", // 1080 × 600
  pillarLeft: "/templates/pavilion/pillar-left.jpg", // 215 × 260, tiles vertically
  pillarRight: "/templates/pavilion/pillar-right.jpg", // 145 × 260
  divider: "/templates/pavilion/divider.png", // 630 × 94
};

const panel = "rounded-2xl border border-pv-gold/60 bg-pv-paper/75 shadow-[0_6px_18px_rgba(126,44,65,0.06)]";

/**
 * The Blush Pavilion sections under the cover. Unlike a stack of cards, the
 * page is one walk down a colonnade: the blossoms open it once, the pillars run
 * unbroken down both sides, a real cherry sprig reaches in from a pillar between
 * parts, and it ends at the cover's pavilion, where the couple says thank you.
 */
export function PavilionSections({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const gallery = galleryPhotos(inv, photos);
  const words = eventType(template.eventType);
  // The first photo is the couple's portrait, on the card.
  // All of them play in the gallery's film.
  const portrait = gallery[0];
  const reel = gallery.map((p, i) => ({ id: p.id, url: p.url, alt: photoAlt(inv, i, gallery.length) }));
  return (
    <>
      <Colonnade>
        {/* data-preview-section markers let the editor's side preview scroll to the part being edited. */}
        <div data-preview-section="card" />
        <Part>
          <PageHeading km={words.headingKm} en={words.headingEn} />
          {portrait && <Portrait src={portrait.url} alt={photoAlt(inv, 0, gallery.length)} />}
          {guest && <GuestGreeting guest={guest} accent="#A88143" />}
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
            <PvEventDate invitation={inv} url={url} />
            <PvCountdown date={inv.eventDate} time={inv.startTime || inv.schedule[0]?.time} />
          </GuestReveal>
        </Part>

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <>
            <SprigBreak from="left" />
            <Part id={PV_PART.schedule}>
              <PageHeading km="កម្មវិធី" en="Programme" />
              <div lang="km" className="text-[15px] leading-[1.8] font-semibold">{formatKhmerDate(inv.eventDate)}</div>
              <div lang="en" className="text-[13px] text-pv-ink-soft">{formatEnglishDate(inv.eventDate)}</div>
              <PvProgramme schedule={inv.schedule} />
            </Part>
          </>
        )}

        <div data-preview-section="gallery" />
        {reel.length > 0 && (
          <>
            <SprigBreak from="right" />
            <PvPhotoReel
              photos={reel}
              heading={<PageHeading km="រូបភាពអនុស្សាវរីយ៍" en="Our Moments" />}
              footer={
                <div className="mt-3">
                  <p lang="km" className="text-sm leading-[1.8]">គ្រប់ពេលវេលាជាមួយគ្នា គឺជាពរជ័យ</p>
                  <p lang="en" className="font-serif text-sm text-pv-ink-soft italic">Every moment with you is a blessing</p>
                </div>
              }
            />
          </>
        )}

        <div data-preview-section="venue" />
        <SprigBreak from="left" sprig="bough" />
        <Part id={PV_PART.venue}>
          <PageHeading km="ទីកន្លែង" en="Venue" />
          <PvWipe>
            <div lang="km" className="bp-shimmer text-[17px] leading-[1.7] font-semibold">{inv.venueNameKm}</div>
            <div lang="en" className="bp-shimmer font-serif text-[15px] [html[lang=en]_&]:text-[19px] [html[lang=en]_&]:font-semibold">{inv.venueNameEn}</div>
            {(inv.venueAddressKm || inv.venueAddressEn) && (
              <div className="mt-1 text-[13px] text-pv-ink-soft">
                {inv.venueAddressKm && <span lang="km" className="block leading-[1.7]">{inv.venueAddressKm}</span>}
                {inv.venueAddressEn && <span lang="en" className="block italic">{inv.venueAddressEn}</span>}
              </div>
            )}
          </PvWipe>
          <GuestReveal className="mt-4">
            {hasMapPin(inv) && (
              <div className="mx-auto w-[66cqw]">
                <PvVenueMap lat={inv.lat} lng={inv.lng} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} />
              </div>
            )}
            <DirectionsLink
              invitation={inv}
              icon={<PvVenueIcon size={20} />}
              className="mx-auto mt-4 flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-pv-rose px-7 text-[15px] font-semibold text-white no-underline shadow-[0_10px_22px_-10px_rgba(126,44,65,0.6),inset_0_0_0_1px_rgba(242,223,174,0.55)] transition-[background-color,scale] hover:bg-pv-rose-dark active:scale-[0.97]"
            />
          </GuestReveal>
        </Part>

        <SprigBreak from="right" sprig="bough" />
        <Part>
          <PageHeading km="សូមឆ្លើយតប" en="Kindly Reply" />
          <PvReplyEnvelope initials={`${shortEn(inv.groomEn).charAt(0)}&${shortEn(inv.brideEn).charAt(0)}`}>
            <p lang="km" className="text-[3.6cqw] leading-[1.8]">សូមជូនដំណឹងមកយើងខ្ញុំ ថាលោកអ្នកអាចអញ្ជើញចូលរួមបានឬទេ</p>
            <p lang="en" className="font-serif text-[3.5cqw] text-pv-ink-soft italic">Please let us know if you can join us</p>
            <OpenSheetButton
              which="rsvp"
              className="mt-[3cqw] flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-pv-rose px-7 text-[15px] font-bold text-white hover:bg-pv-rose-dark"
            >
              <span lang="km" className="leading-[1.7]">ឆ្លើយតប</span>
              <span lang="en">RSVP</span>
            </OpenSheetButton>
          </PvReplyEnvelope>
          {inv.giftQrUrl && (
            <>
              <Divider className="my-7 w-[58cqw]" />
              <PageHeading km="ចំណងដៃ" en="Wedding Gift" divider={false} />
              <PvGiftReveal qrUrl={inv.giftQrUrl} />
              <GuestReveal className="mt-3">
                <p lang="km" className="text-xs leading-[1.7] text-pv-ink-soft">ចុចលើ KHQR ដើម្បីរក្សាទុក</p>
                <p lang="en" className="text-[11px] text-pv-ink-soft">Tap the KHQR to save it</p>
              </GuestReveal>
            </>
          )}
        </Part>

        <Finale />
      </Colonnade>

      <MadeWith />
    </>
  );
}

const shortEn = (s: string) => s.split(" ").at(-1) || s;

/** Height of the ending scene: the cover from its pavilion's spire down (y 1100 to 1920 of 1080 × 1920). */
const FINALE_CQW = 75.93;

/**
 * The colonnade every part sits in: the blossom sky and capitals once at the
 * top, then the pillars down both sides to the pavilion at the end, where the
 * cover's own pillars take over.
 */
function Colonnade({ children }: { children: ReactNode }) {
  const pillar = (src: string): CSSProperties => ({ backgroundImage: `url(${src})`, backgroundSize: "100% auto" });
  return (
    // It overlaps the cover a little and its top edge dissolves into it, like a cross-fade between two shots.
    // (px, not cqw: the section is its own container, so its margin can't use cqw.)
    <section
      className="@container relative -mt-[min(14vw,67px)] overflow-clip text-center text-pv-rose"
      style={{ background: `linear-gradient(to bottom, transparent 0, ${PAVILION_BLUSH} min(14vw,67px))` }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[55cqw] h-[30cqw] bg-linear-to-b from-[#F3DFD8] to-pv-blush" />
      <div aria-hidden className="pointer-events-none absolute top-[55cqw] left-0 w-[19.9cqw] bg-repeat-y" style={{ ...pillar(ART.pillarLeft), bottom: `${FINALE_CQW - 20}cqw` }} />
      <div aria-hidden className="pointer-events-none absolute top-[55cqw] right-0 w-[13.43cqw] bg-repeat-y" style={{ ...pillar(ART.pillarRight), bottom: `${FINALE_CQW - 20}cqw` }} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[55.6cqw] bg-cover bg-top"
        style={{ backgroundImage: `url(${ART.top})`, maskImage: "linear-gradient(to bottom, transparent 0, black 14cqw)" }}
      />
      {/* Sunlight slants between the pillars and moves as the guest scrolls. */}
      <PvSunlight />
      <div className="relative pt-[22cqw]">{children}</div>
    </section>
  );
}

/** One part of the page, between the pillars. */
function Part({ id, children }: { id?: string; children: ReactNode }) {
  // scroll-mt: the bottom menu's jumps stop a little above the heading, clear of the top controls.
  return <div id={id} className="relative scroll-mt-14 px-[13cqw]">{children}</div>;
}

/**
 * Between two parts: a cherry branch from the cover's painting that grows in
 * from one pillar as it scrolls into view (`PvSprigIn`), then sways.
 * Alternate `from` down the page, and the two cuts: `tip` (a light spray)
 * and `bough` (a full bough).
 */
function SprigBreak({ from, sprig = "tip" }: { from: "left" | "right"; sprig?: "tip" | "bough" }) {
  const left = from === "left";
  const bough = sprig === "bough";
  return (
    <div aria-hidden className={cn("relative", bough ? "h-[42cqw]" : "h-[40cqw]")}>
      <PvSprigIn from={from} className={cn("absolute top-0", bough ? "w-[46cqw]" : "w-[36cqw]", left ? "left-0" : "right-0")}>
        {/* Each side has its own branch from the painting; it sways from its cut end at the pillar. A bough's straight top edge fades out. */}
        <img
          src={bough ? BLOSSOM.bough[from] : BLOSSOM.spray[from]}
          alt=""
          draggable={false}
          loading="lazy"
          className="bp-sway block h-auto w-full max-w-none"
          style={{
            transformOrigin: left ? "0 20%" : "100% 20%",
            maskImage: bough ? "linear-gradient(to bottom, transparent 0, black 22%)" : undefined,
          }}
        />
      </PvSprigIn>
    </div>
  );
}

/**
 * The end of the walk: the cover's pavilion and balustrade, where the pillars
 * meet their bases. It rises into place as the guest reaches it
 * (`PvPavilionRise`); the thanks sit in the sky above, blossoms drift across.
 */
function Finale() {
  return (
    <div className="relative mt-[10cqw]">
      <div className="relative z-[1] px-[16cqw]">
        <PageHeading km="សូមអរគុណ" en="Thank You" divider={false} />
        <GuestReveal>
          <p lang="km" className="text-sm leading-[1.8]">ចំពោះក្តីស្រលាញ់ និងពរជ័យរបស់លោកអ្នក</p>
          <p lang="en" className="font-serif text-[15px] italic">for your love and blessings</p>
        </GuestReveal>
      </div>
      <div aria-hidden className="relative -mt-[8cqw]" style={{ height: `${FINALE_CQW}cqw` }}>
        <PvPavilionRise className="absolute inset-0" style={{ maskImage: "linear-gradient(to bottom, transparent 0, black 26%)" }}>
          <div className="absolute inset-0 bg-bottom bg-no-repeat" style={{ backgroundImage: `url(${PAVILION_COVER_IMAGE})`, backgroundSize: "100% auto" }} />
          {/* Late sun over the roof, warm light under it, gold dust rising: the closing shot. */}
          <PvSunBloom x="50%" y="16%" className="opacity-70" />
          <PvGlow x="49%" y="72%" size="46%" />
          <PvMotes count={14} className="top-[40%]" />
        </PvPavilionRise>
        <BlossomBreeze count={8} direction="down" />
      </div>
    </div>
  );
}

/**
 * Gold Khmer title in Moul over the italic English one, then the gold flower
 * divider. Each line slides up from behind a mask and the divider grows out from the centre,
 * and the whole heading comes into focus as it scrolls up (`PvFocus`).
 */
function PageHeading({ km, en, divider = true }: { km: string; en: string; divider?: boolean }) {
  return (
    <PvFocus>
    <GuestStagger as="h2" stagger={0.12} className="mb-4 flex flex-col items-center text-pv-gold-deep">
      <GuestStaggerItem as="span" variant="maskUp" lang="km" className="font-moul text-[clamp(17px,5.2cqw,24px)] leading-[1.9]">{km}</GuestStaggerItem>
      <GuestStaggerItem as="span" variant="maskUp" lang="en" className="font-serif text-[clamp(15px,4.3cqw,20px)] italic [html[lang=en]_&]:text-[clamp(24px,7cqw,32px)] [html[lang=en]_&]:leading-tight">{en}</GuestStaggerItem>
      {divider && (
        <GuestStaggerItem as="span" variant="drawX" className="block">
          <Divider className="mt-2 w-[58cqw]" />
        </GuestStaggerItem>
      )}
    </GuestStagger>
    </PvFocus>
  );
}

/**
 * The couple's portrait on the invitation card: an arched photo in a double gold
 * frame, crowned by the gold flower divider, like a framed picture in the pavilion.
 */
function Portrait({ src, alt }: { src: string; alt: string }) {
  return (
    <GuestReveal variant="zoomOut" className="relative mx-auto mt-1 mb-6 w-[62cqw]">
      <div className="rounded-t-full rounded-b-[18px] bg-linear-to-b from-pv-gold-light via-pv-gold to-pv-gold-deep p-[4px] shadow-[0_18px_34px_-14px_rgba(126,44,65,0.5)]">
        <div className="rounded-t-full rounded-b-[15px] bg-pv-paper p-[5px]">
          <div className="rounded-t-full rounded-b-[11px] border border-pv-gold/70 p-[3px]">
            <img src={src} alt={alt} className="aspect-[4/5] w-full rounded-t-full rounded-b-lg object-cover" />
          </div>
        </div>
      </div>
      <Divider className="absolute -bottom-[3.2cqw] left-1/2 w-[30cqw] -translate-x-1/2" />
    </GuestReveal>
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
            <div lang="km" className="leading-[1.7] font-semibold text-pv-gold-deep">{groom ? "ខាងកូនប្រុស" : "ខាងកូនស្រី"}</div>
            <div lang="en" className="text-[11px] text-pv-ink-soft [html[lang=en]_&]:text-[13px] [html[lang=en]_&]:font-semibold [html[lang=en]_&]:text-pv-gold-deep">{groom ? "Groom's parents" : "Bride's parents"}</div>
            {p.fatherKm && <div lang="km" className="mt-1.5 leading-[1.7]">{p.fatherKm}</div>}
            {p.motherKm && <div lang="km" className="leading-[1.7]">{p.motherKm}</div>}
            {(p.fatherEn || p.motherEn) && (
              <div lang="en" className="mt-0.5 text-[11px] text-pv-ink-soft">{[p.fatherEn, p.motherEn].filter(Boolean).join(" & ")}</div>
            )}
          </div>
        );
      })}
    </GuestReveal>
  );
}

/**
 * The day and time, then "Add to calendar" as a pill in the pavilion's gold:
 * a fine gold frame on warm paper, the design's own calendar icon.
 */
function PvEventDate({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  return (
    <>
      <div lang="km" className="text-[17px] leading-[1.9] font-semibold text-pv-rose">{formatKhmerDate(inv.eventDate)}</div>
      {inv.startTime && <div lang="km" className="text-sm leading-[1.7] text-pv-ink-soft">{formatTime(inv.startTime, "km")}</div>}
      <div lang="en" className="font-serif text-[17px] font-semibold text-pv-rose">{formatEnglishDate(inv.eventDate)}</div>
      {inv.startTime && <div lang="en" className="text-sm text-pv-ink-soft">{formatTime(inv.startTime, "en")}</div>}
      <AddToCalendar
        invitation={inv}
        url={url}
        icon={<PvCalendarIcon size={18} />}
        className="mx-auto mt-4 flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-pv-gold bg-pv-paper px-5 text-[13px] font-semibold text-pv-rose shadow-[0_8px_18px_-12px_rgba(126,44,65,0.5),inset_0_0_0_3px_var(--color-pv-paper),inset_0_0_0_4px_rgba(200,164,92,0.45)] transition-[background-color,scale] hover:bg-white active:scale-[0.97]"
      />
    </>
  );
}
