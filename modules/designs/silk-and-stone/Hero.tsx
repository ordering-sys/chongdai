"use client";
/* eslint-disable @next/next/no-img-element -- static design art, and host photos (Supabase signed URLs) */

import { useCallback, useContext, useEffect, useRef, useState, type CSSProperties } from "react";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { ART, type Names } from "./palette";
import { PhotoButton } from "./Photographs";
import { Silk } from "./Silk";
import { useFold } from "./useFold";
import { Couple, EventTitle, FirstDate, Jambs, Threshold } from "./Walls";

/** Wider than this, a photo is a group or a landscape: it is shown whole, in the broad recess. */
const WIDE = 1.2;

/**
 * The first section: the courtyard with the couple's portrait in its arch, one length of
 * silk and one anthurium. The walls that slide off it are the doors; what happens behind
 * them is CSS (scene.css), and this only says whether the page is closed or open. A page
 * that mounts already open (previews) is simply settled. Without a photo, or with one
 * that can't be loaded, the names stand inside the arch with the anthurium under them.
 */
export function Hero({ names, date, type, photo, alt }: { names: Names; date: string; type: EventType; photo?: string; alt: string }) {
  const opened = useContext(DoorsOpenContext);
  const [closedAtMount] = useState(() => !opened);
  // The photo that could not be loaded, so that another one (in the editor) gets its own chance.
  const [failed, setFailed] = useState<string | null>(null);
  // The photo's own shape is known once it has loaded; until then it is not shown, so it never changes shape in view.
  const [shape, setShape] = useState<{ ratio: number; unseen: boolean } | null>(null);
  const section = useRef<HTMLElement>(null);
  const point = useRef<HTMLSpanElement>(null);
  useFold(section, point);
  const hasPhoto = !!photo && failed !== photo;
  const wide = hasPhoto && !!shape && shape.ratio > WIDE;

  // An ornament that can't be loaded leaves nothing behind, not the browser's broken-image box.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const hide = (img: EventTarget | null) => { if (img instanceof HTMLImageElement && !img.alt) img.style.visibility = "hidden"; };
    for (const img of el.querySelectorAll("img")) if (img.complete && !img.naturalWidth && img.currentSrc) hide(img);
    const onError = (e: Event) => hide(e.target);
    el.addEventListener("error", onError, true);
    return () => el.removeEventListener("error", onError, true);
  }, []);

  const measure = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    // A photo that failed before React took over the page never fires `error` again.
    if (!img.naturalWidth) return setFailed(img.getAttribute("src"));
    const frame = section.current?.querySelector(".ss-photo");
    const unseen = !!frame && Number(getComputedStyle(frame).opacity) < 0.1;
    setShape((was) => ({ ratio: img.naturalWidth / img.naturalHeight, unseen: was ? was.unseen : unseen }));
  }, []);

  return (
    <section
      ref={section}
      aria-label={`${names.groomEn} & ${names.brideEn}`}
      data-state={closedAtMount ? (opened ? "open" : "closed") : "still"}
      data-frame={!hasPhoto ? undefined : !shape ? "waiting" : shape.unseen ? "shown" : undefined}
      data-wide={wide || undefined}
      data-empty={!hasPhoto || undefined}
      style={wide ? ({ "--ar": Math.min(shape.ratio, 2.6) } as CSSProperties) : undefined}
      className="ss-geo ss-hero relative"
    >
      <div className="ss-stage">
        <span aria-hidden className="contents">
          <img src={ART.yard.src} srcSet={ART.yard.srcSet} sizes="(min-width: 480px) 520px, 110vw" width={1080} height={1920} alt="" fetchPriority="high" className="ss-at ss-yard" />
          {!hasPhoto && <img src={ART.niche} width={568} height={880} alt="" className="ss-at ss-niche" />}
          {wide ? <span className="ss-at ss-recess" /> : <img src={ART.arch.src} srcSet={ART.arch.srcSet} sizes="(min-width: 480px) 400px, 84vw" width={1215} height={1635} alt="" className="ss-at ss-arch" />}
          <img src={ART.vase} width={580} height={1400} alt="" className="ss-at ss-vase" />
          <img src={ART.shade} width={780} height={960} alt="" className="ss-at ss-shade" />
          <Silk />
          <span className="ss-at ss-fold ss-fold-silk"><i /></span>
          <span className="ss-at ss-fold ss-fold-arch"><i /></span>
        </span>
        {hasPhoto ? (
          <span className="ss-at ss-photo">
            <PhotoButton index={0} className="size-full">
              <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(photo)} className={wide ? "size-full object-cover" : "size-full object-cover object-[50%_22%]"} />
            </PhotoButton>
          </span>
        ) : (
          <h1 className="ss-at ss-inscription ss-line">
            <Couple names={names} floor={17} size="calc(var(--u) * 74)" sizeEn="calc(var(--u) * 92)" room="var(--u) * 480" />
          </h1>
        )}
        {/* In the lower part of the portrait: once it is back in view, most of the portrait is. */}
        <span ref={point} aria-hidden className="absolute left-0 size-px" style={{ top: "calc(var(--u) * 760)" }} />
      </div>

      <div className="ss-words">
        <p className="ss-line"><EventTitle type={type} /></p>
        {hasPhoto && (
          <h1 className="ss-line mt-[calc(var(--ph)*0.004)] w-full" style={{ "--i": 1 } as CSSProperties}>
            <Couple names={names} size="min(8.8cqw, var(--ph) * 0.04)" sizeEn="min(11cqw, var(--ph) * 0.052)" room="var(--pw) - 64px" />
          </h1>
        )}
        <p className="ss-line mt-[calc(var(--ph)*0.008)]" style={{ "--i": 2 } as CSSProperties}><FirstDate date={date} /></p>
      </div>
      <Threshold />
      <Jambs />
    </section>
  );
}
