"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) and static art */

import { useCallback, useContext, useState, type CSSProperties } from "react";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import type { EventType } from "@/lib/event-types";
import { PrintFrame } from "./art";
import { Announcement, Desk, EnvelopeBack, EnvelopeBloom, EnvelopeFlap, EnvelopePocket, NamesBlock } from "./Envelope";
import { ART, type Names } from "./palette";
import { PlPhotoButton } from "./Viewer";

/**
 * Chapters 1 and 2, The Letter Arrives and The First Postcard. One scene: the
 * sealed envelope on the desk, then the couple's portrait that came out of it,
 * lying on the sheet the rest of the letter is written on. The sequence is CSS
 * (opening.css); this only says whether the letter is closed or open. A page that
 * mounts already open (previews) is simply settled.
 */
export function PlHero({ names, date, type, photo, alt, guest }: { names: Names; date: string; type: EventType; photo?: string; alt: string; guest?: InvitedGuest }) {
  const opened = useContext(DoorsOpenContext);
  const [closedAtMount] = useState(() => !opened);
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState(0.78);
  const hasPhoto = !!photo && !failed;

  // The postcard takes the photo's own shape (within reason), so a face is never cropped away. It loads inside the sealed envelope, out of sight.
  const measure = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    // A photo that failed before React took over the page never fires `error` again.
    if (!img.naturalWidth) setFailed(true);
    else setRatio(Math.min(1.5, Math.max(0.72, img.naturalWidth / img.naturalHeight)));
  }, []);

  const cover = { names, date, type };
  return (
    <section
      aria-label={`${names.groomEn} & ${names.brideEn}`}
      data-state={closedAtMount ? (opened ? "open" : "closed") : "still"}
      className="pl-geo pl-hero relative min-h-[var(--ph)] overflow-hidden"
      style={{ "--r": hasPhoto ? ratio : 0.8 } as CSSProperties}
    >
      <Desk eager />
      <img src={ART.corner} srcSet={`${ART.cornerSmall} 420w, ${ART.corner} 900w`} sizes="300px" alt="" aria-hidden className="pl-corner" />

      <div aria-hidden className="contents">
        <Announcement {...cover} />
        <EnvelopeBack />
        <EnvelopeFlap />
        <EnvelopePocket guest={guest} />
        <EnvelopeBloom />
      </div>

      <div className="pl-card">
        <PrintFrame className="size-full">
          {hasPhoto ? (
            <PlPhotoButton index={0} inset className="relative size-full">
              <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(true)} className="size-full object-cover object-[50%_30%]" />
            </PlPhotoButton>
          ) : (
            <img src={ART.engraving} alt="" className="size-full object-cover" />
          )}
        </PrintFrame>
      </div>

      <div className="pl-sheet pl-laid"><span aria-hidden className="pl-sheet-edge" /></div>
      <img src={ART.floret} alt="" aria-hidden className="pl-floret" />
      {/* In the flow, so a long name makes the sheet longer instead of running off it. Taps go through to the portrait above. */}
      <div className="pointer-events-none relative z-5 px-6 pt-[calc(var(--sy)+var(--ph)*0.056)] pb-[calc(96px+env(safe-area-inset-bottom))]">
        <NamesBlock {...cover} heading />
      </div>
    </section>
  );
}
