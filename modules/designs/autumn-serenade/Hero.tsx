"use client";
/* eslint-disable @next/next/no-img-element -- host photos (Supabase signed URLs) */

import { useCallback, useContext, useRef, useState, type CSSProperties } from "react";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { ART, type Names } from "./palette";
import { EventTitle, FirstScreen, Keys, NamesLines, Portrait, Room } from "./Scene";
import { usePausedOffscreen } from "./usePausedOffscreen";
import { useSecondBreeze } from "./useSecondBreeze";
import { PhotoButton } from "./Viewer";

/** Wider than this, a photo is a group or a landscape: it is shown whole, in a wide frame. */
const WIDE = 1.2;

/**
 * The first section: the walnut frame on the piano with autumn leaves on its glass,
 * then the couple's portrait. The sequence between the two is CSS (opening.css); this
 * only says whether the page is closed or open. A page that mounts already open
 * (previews) is simply settled. Without a photo, the names stand over an engraving of
 * the avenue outside the window.
 */
export function Hero({ names, date, type, photo, alt, guest }: { names: Names; date: string; type: EventType; photo?: string; alt: string; guest?: InvitedGuest }) {
  const opened = useContext(DoorsOpenContext);
  const [closedAtMount] = useState(() => !opened);
  const [failed, setFailed] = useState(false);
  // The photo's own shape is known once it has loaded; until then the frame is not shown, so it never changes shape in view.
  const [shape, setShape] = useState<{ ratio: number; unseen: boolean } | null>(null);
  const section = useRef<HTMLElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  usePausedOffscreen(section);
  useSecondBreeze(section, marker);
  const hasPhoto = !!photo && !failed;
  const wide = hasPhoto && !!shape && shape.ratio > WIDE;

  const measure = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    // A photo that failed before React took over the page never fires `error` again.
    if (!img.naturalWidth) setFailed(true);
    else {
      const frame = section.current?.querySelector(".as-portrait");
      const unseen = !!frame && Number(getComputedStyle(frame).opacity) < 0.1;
      // Another cover photo (in the editor) changes the shape, not how the frame first appeared.
      setShape((was) => ({ ratio: img.naturalWidth / img.naturalHeight, unseen: was ? was.unseen : unseen }));
    }
  }, []);

  const picture = hasPhoto ? (
    <PhotoButton index={0} className="size-full">
      <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(true)} className={wide ? "size-full object-cover" : "size-full object-cover object-[50%_28%]"} />
    </PhotoButton>
  ) : (
    <span className="as-paper relative flex size-full items-center justify-center">
      <img src={ART.engraving} alt="" aria-hidden className="absolute inset-0 size-full object-cover opacity-70" />
      <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_74%_34%_at_50%_44%,#FCF8EE_55%,rgb(252_248_238/0%))]" />
      <span className="relative block w-full px-3 pb-[15%] text-center">
        <h1><NamesLines names={names} floor={18} room="var(--sw) * 0.66" size="calc(var(--sw) * 0.098)" sizeEn="calc(var(--sw) * 0.155)" /></h1>
      </span>
    </span>
  );

  return (
    <section ref={section} aria-label={`${names.groomEn} & ${names.brideEn}`} data-state={closedAtMount ? (opened ? "open" : "closed") : "still"} data-frame={!hasPhoto ? undefined : !shape ? "waiting" : shape.unseen ? "shown" : undefined} data-wide={wide || undefined} style={wide ? ({ "--ar": shape.ratio } as CSSProperties) : undefined} className="as-geo as-hero relative overflow-hidden">
      <Room />
      <FirstScreen
        names={names} date={date} type={type} guest={guest}
        portrait={<Portrait>{picture}</Portrait>}
        open={(
          <>
            <p className="text-[#702F31]"><EventTitle type={type} /></p>
            {hasPhoto && <h1><NamesLines names={names} tight room="var(--pw) - 76px" size="min(8.4cqw, calc(var(--ph) * 0.036))" sizeEn="min(12.6cqw, calc(var(--ph) * 0.054))" /></h1>}
          </>
        )}
      />
      {/* A point in the upper part of the frame: back in view, most of the frame is. */}
      <span ref={marker} aria-hidden className="absolute left-0 size-px" style={{ top: "calc(var(--ft) + var(--sh) * 0.3)" }} />
      <Keys className="relative z-3" />
    </section>
  );
}
