"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) */

import { useCallback, useContext, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { Branch, Crescent, Firefly } from "./art";
import { serif } from "./fonts";
import type { Names } from "./palette";
import { CoverLayer, Lights, NamesLines, Pond, Sprays } from "./Scene";
import { usePausedOffscreen } from "./usePausedOffscreen";
import { PhotoButton } from "./Viewer";

/** Wider than this (3 : 2 and up), a photo is a group or a landscape: it is shown whole, with the crescent beside it. */
const WIDE = 1.45;

/**
 * The first section: the pond at night, then the couple's portrait in a silver
 * crescent above its reflection. The sequence between the two is CSS (opening.css);
 * this only says whether the page is closed or open. A page that mounts already open
 * (previews) is simply settled. Without a photo, the names stand in the crescent.
 */
export function Hero({ names, date, type, photo, alt, guest }: { names: Names; date: string; type: EventType; photo?: string; alt: string; guest?: InvitedGuest }) {
  const opened = useContext(DoorsOpenContext);
  const [closedAtMount] = useState(() => !opened);
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState(0.8);
  const section = usePausedOffscreen<HTMLElement>();
  const hasPhoto = !!photo && !failed;
  const wide = hasPhoto && ratio > WIDE;
  const t = eventType(type);

  const measure = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    // A photo that failed before React took over the page never fires `error` again.
    if (!img.naturalWidth) setFailed(true);
    else setRatio(img.naturalWidth / img.naturalHeight);
  }, []);

  const title = (
    <h1 className="mg-ink" style={{ "--i": 1 } as CSSProperties}>
      {hasPhoto
        ? <NamesLines names={names} floor={24} room="var(--pw) - 56px" size="min(8.6cqw, calc(var(--ph) * 0.042))" sizeEn="min(12.2cqw, calc(var(--ph) * 0.06))" />
        : <NamesLines names={names} floor={24} room="var(--d) * 0.86" size="min(8.6cqw, calc(var(--ph) * 0.042))" sizeEn="min(12.2cqw, calc(var(--ph) * 0.06))" />}
    </h1>
  );

  return (
    <section ref={section} aria-label={`${names.groomEn} & ${names.brideEn}`} data-state={closedAtMount ? (opened ? "open" : "closed") : "still"} className="mg-geo mg-hero relative min-h-[calc(var(--ph)+40px)] overflow-hidden">
      <Pond />
      <Sprays />
      <CoverLayer names={names} date={date} type={type} guest={guest} />

      <div className="relative z-5 text-center text-[#F8F6FA]">
        <div className="mg-upper">
          <p className="mg-ink text-[#DDE5EE]">
            <span lang="km" className="block font-moul text-[13.5px] leading-[1.9]">{t.headingKm}</span>
            <span lang="en" className={cn(serif.className, "block text-[19px] leading-[1.35] italic")}>{t.headingEn}</span>
          </p>
          {hasPhoto && title}
          <div className={cn("mg-portrait", wide && "mg-portrait-wide")}>
            <Crescent className="mg-crescent" lazy={false} />
            {hasPhoto ? (
              <PhotoButton index={0} className={cn("relative w-full overflow-hidden", wide ? "rounded-[14px]" : "aspect-square rounded-full")}>
                <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(true)} className={wide ? "block h-auto w-full" : "size-full object-cover object-[50%_28%]"} />
              </PhotoButton>
            ) : (
              <div className="flex aspect-square items-center justify-center">{title}</div>
            )}
            <Branch className="mg-sprig" />
            <span aria-hidden className="mg-rest"><Firefly /></span>
          </div>
        </div>
        {date && (
          <p className="mg-ink mg-date mt-[calc(14px+var(--ph)*0.078)] px-5 pb-[calc(118px+env(safe-area-inset-bottom))] text-[clamp(16px,4.4cqw,19px)]">
            <span lang="km" className="block leading-[1.8] font-medium text-balance">{formatKhmerDate(date)}</span>
            <span lang="en" className={cn(serif.className, "block text-[1.24em] leading-[1.4] text-balance lining-nums")}>{formatEnglishDate(date)}</span>
          </p>
        )}
      </div>
      <Lights />
    </section>
  );
}
