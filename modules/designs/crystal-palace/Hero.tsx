"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) */

import { useCallback, useContext, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { Gardenia, PortraitFrame } from "./art";
import { serif } from "./fonts";
import { ART, type Names } from "./palette";
import { CoverLayer, Fixture, Hall, NamesLines } from "./Scene";
import { usePausedOffscreen } from "./usePausedOffscreen";
import { PhotoButton } from "./Viewer";

/** Wider than this (nearly 3 : 2 and up), a photo is a group or a landscape: it is shown whole, in a wide glass mount. */
const WIDE = 1.35;

/**
 * The first section: the hall at dusk with one pendant waiting, then the lamps lit
 * and the couple's portrait in a diamond-cut frame. The sequence between the two is
 * CSS (opening.css); this only says whether the page is closed or open. A page that
 * mounts already open (previews) is simply settled. Without a photo, the names are
 * set on paper in the same frame.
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

  const names1 = (
    <h1 className="cp-ink-in" style={{ "--i": 1 } as CSSProperties}>
      {hasPhoto
        ? <NamesLines names={names} floor={24} room="var(--pw) - 56px" size="min(8.8cqw, calc(var(--ph) * 0.043))" sizeEn="min(13cqw, calc(var(--ph) * 0.063))" />
        : <NamesLines names={names} floor={18} room="var(--fw) * 0.68" size="calc(var(--fw) * 0.112)" sizeEn="calc(var(--fw) * 0.165)" />}
    </h1>
  );
  const picture = <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(true)} className={wide ? "block h-auto w-full" : "size-full object-cover object-[50%_28%]"} />;

  return (
    <section ref={section} aria-label={`${names.groomEn} & ${names.brideEn}`} data-state={closedAtMount ? (opened ? "open" : "closed") : "still"} className="cp-geo cp-hero relative min-h-[calc(var(--ph)+56px)] overflow-hidden">
      <Hall />
      <Fixture />
      <CoverLayer names={names} date={date} type={type} guest={guest} />

      <div className="relative z-5 flex flex-col items-center pt-[var(--ft)] text-center">
        <div className={cn("cp-portrait", wide && "cp-portrait-wide")}>
          {wide ? (
            <span className="cp-mount block"><PhotoButton index={0} className="cp-shown w-full">{picture}</PhotoButton></span>
          ) : (
            <>
              <span className="cp-aperture">
                {hasPhoto ? <PhotoButton index={0} className="cp-shown size-full bg-[#334B64]">{picture}</PhotoButton> : (
                  <span className="cp-shown cp-paper flex size-full flex-col items-center px-[8%] pt-[9%] text-[#172337]">
                    <span className="my-auto block">{names1}</span>
                    <img src={ART.stem} alt="" aria-hidden className="mb-[5%] w-[86%] max-w-none" />
                  </span>
                )}
              </span>
              <PortraitFrame />
            </>
          )}
          <span aria-hidden className="cp-trace"><span /></span>
          {hasPhoto && <Gardenia lazy={false} className="cp-ledge-flower" sizes="(min-width: 480px) 180px, 36vw" />}
        </div>

        <div className="cp-title w-full px-5 pb-[calc(112px+env(safe-area-inset-bottom))]">
          <p className="cp-ink-in text-[#DCE8F2]">
            <span lang="km" className="block font-moul text-[14px] leading-[1.9]">{t.headingKm}</span>
            <span lang="en" className={cn(serif.className, "block text-[19px] leading-[1.4] italic")}>{t.headingEn}</span>
          </p>
          {hasPhoto && names1}
          {date && (
            <p className="cp-ink-in mt-1.5 text-[clamp(15.5px,4.2cqw,18px)]" style={{ "--i": 2 } as CSSProperties}>
              <span lang="km" className="block leading-[1.8] font-medium text-balance">{formatKhmerDate(date)}</span>
              <span lang="en" className="block leading-[1.6] text-balance">{formatEnglishDate(date)}</span>
            </p>
          )}
        </div>
      </div>

      {/* A few petals drift down the sides once, after the picture has settled. A wide photograph fills the width: none fall over its faces. */}
      {!wide && <span aria-hidden className="contents">
        {[["5%", 0, 27], ["90%", 1, 22], ["13%", 1, 17], ["83%", 0, 20]].map(([left, kind, width], i) => (
          <img key={i} src={ART.petals[kind as 0 | 1]} alt="" className="cp-petal" style={{ left, width, "--i": i } as CSSProperties} />
        ))}
      </span>}
    </section>
  );
}
