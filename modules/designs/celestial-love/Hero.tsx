"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) */

import { useCallback, useContext, useEffect, useRef, useState, type CSSProperties } from "react";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { Cosmos } from "./art";
import type { Names } from "./palette";
import { CoverDate, Dome, FirstScreen, NamesLines, Orbits } from "./Scene";
import { useComet } from "./useComet";
import { usePausedOffscreen } from "./usePausedOffscreen";
import { PhotoButton } from "./Viewer";

/** Wider than this, a photo is a group or a landscape: it is shown whole, in a wide print. */
const WIDE = 1.2;

/**
 * The first section: two stars on their orbits with the names between them, then the
 * couple's portrait inside the same two orbits. The sequence between the two is CSS
 * (opening.css); this only says whether the page is closed or open. A page that mounts
 * already open (previews) is simply settled. Without a photo, the names and one cosmos
 * take the portrait's place.
 */
export function Hero({ names, date, type, photo, alt, guest }: { names: Names; date: string; type: EventType; photo?: string; alt: string; guest?: InvitedGuest }) {
  const opened = useContext(DoorsOpenContext);
  const [closedAtMount] = useState(() => !opened);
  const [failed, setFailed] = useState(false);
  // The photo's own shape is known once it has loaded; until then the print is not shown, so it never changes shape in view.
  const [shape, setShape] = useState<{ ratio: number; unseen: boolean } | null>(null);
  const section = useRef<HTMLElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  usePausedOffscreen(section);
  useComet(section, marker);
  const hasPhoto = !!photo && !failed;
  const wide = hasPhoto && !!shape && shape.ratio > WIDE;

  // An ornament that can't be loaded leaves nothing behind, not the browser's broken-image box.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const hide = (img: EventTarget | null) => { if (img instanceof HTMLImageElement && img.closest("[aria-hidden]")) img.style.visibility = "hidden"; };
    for (const img of el.querySelectorAll("img")) if (img.complete && !img.naturalWidth && img.currentSrc) hide(img);
    const onError = (e: Event) => hide(e.target);
    el.addEventListener("error", onError, true);
    return () => el.removeEventListener("error", onError, true);
  }, []);

  const measure = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    // A photo that failed before React took over the page never fires `error` again.
    if (!img.naturalWidth) setFailed(true);
    else {
      const print = section.current?.querySelector(".cl-print");
      const unseen = !!print && Number(getComputedStyle(print).opacity) < 0.1;
      // Another cover photo (in the editor) changes the shape, not how the print first appeared.
      setShape((was) => ({ ratio: img.naturalWidth / img.naturalHeight, unseen: was ? was.unseen : unseen }));
    }
  }, []);

  return (
    <section
      ref={section}
      aria-label={`${names.groomEn} & ${names.brideEn}`}
      data-state={closedAtMount ? (opened ? "open" : "closed") : "still"}
      data-frame={!hasPhoto ? undefined : !shape ? "waiting" : shape.unseen ? "shown" : undefined}
      data-wide={wide || undefined}
      style={wide ? ({ "--ar": shape.ratio } as CSSProperties) : undefined}
      className="cl-geo cl-hero relative overflow-hidden"
    >
      <Dome />
      <FirstScreen
        names={names} date={date} type={type} guest={guest}
        orbits={(
          <Orbits>
            {hasPhoto ? (
              <PhotoButton index={0} className="size-full">
                <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(true)} className={wide ? "size-full object-cover" : "size-full object-cover object-[50%_24%]"} />
              </PhotoButton>
            ) : (
              <span className="cl-no-photo">
                <Cosmos lazy={false} className="mx-auto w-[38%]" />
                <h1 className="mt-[4%] block w-full px-[7%]"><NamesLines names={names} floor={17} room="var(--u) * 210" size="calc(var(--u) * 27)" sizeEn="calc(var(--u) * 40)" /></h1>
              </span>
            )}
          </Orbits>
        )}
        open={(
          <>
            {hasPhoto && <h1><NamesLines names={names} tight room="var(--pw) - 56px" size="min(9.4cqw, calc(var(--ph) * 0.041))" sizeEn="min(12.8cqw, calc(var(--ph) * 0.057))" /></h1>}
            <p className="mt-[calc(var(--ph)*0.006)]"><CoverDate date={date} /></p>
          </>
        )}
      />
      {/* A point in the upper part of the portrait: once it is back in view, most of the portrait is. */}
      <span ref={marker} aria-hidden className="absolute left-0 size-px" style={{ top: "calc(var(--cy) - var(--u) * 60)" }} />
    </section>
  );
}
