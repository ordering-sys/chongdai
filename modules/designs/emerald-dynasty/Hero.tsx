"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { preload } from "react-dom";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { Courtyard, Drift, Ledge } from "./Courtyard";
import { heroFilm } from "./heroFilm";
import { ART, areLong, type Names } from "./palette";
import { Bough, EventTitle, FirstDate, Seal } from "./Panels";
import { PhotoButton } from "./Photographs";
import { Couple, step } from "./text";

/** Wider than this, a photo would lose somebody at the sides of the tall rim: it is shown whole in the wide one. */
const WIDE = 0.92;

/**
 * The first scene: the couple's portrait in its jade rim, standing on the ledge before the
 * courtyard, and the light that goes from it to the letter (./heroFilm.ts). `children`, the
 * letter, comes up over the stone.
 *
 * What happens as the seal opens is CSS (scene.css); this only says whether the page is closed
 * or open. A page that mounts already open (previews) is simply settled. Without a photo, or
 * with one that can't be loaded, the rim holds the names over a pressed magnolia.
 */
export function Hero({ names, date, type, photo, alt, children }: { names: Names; date: string; type: EventType; photo?: string; alt: string; children?: ReactNode }) {
  preload(ART.rim, { as: "image" });
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const [closedAtMount] = useState(() => !opened);
  // The photo that could not be loaded, so that another one (in the editor) gets its own chance.
  const [failed, setFailed] = useState<string | null>(null);
  // The photo's own shape is known once it has loaded; until then only its silk mount is shown, so it never changes shape in view.
  const [shape, setShape] = useState<{ ratio: number; late: boolean } | null>(null);
  const reel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const hasPhoto = !!photo && failed !== photo;
  const wide = hasPhoto && !!shape && shape.ratio > WIDE;

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    let timer = 0;
    const quiet = () => { window.clearTimeout(timer); delete scene.dataset.return; };
    const end = heroFilm(whole, scene, {
      // The opening is over for good (`data-seen`): taking the return light away must not start it again.
      away: () => { quiet(); delete scene.dataset.petal; scene.dataset.seen = ""; },
      // "The Returning Light" (scene.css): once for each time the guest comes back to the top. Its petal then stays.
      home: () => {
        scene.dataset.return = "";
        timer = window.setTimeout(() => { quiet(); scene.dataset.petal = ""; }, 950);
      },
    });
    return () => { end(); quiet(); delete scene.dataset.petal; delete whole.dataset.film; };
  }, [reduced]);

  // An ornament that can't be loaded leaves nothing behind, not the browser's broken-image box.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const hide = (img: EventTarget | null) => { if (img instanceof HTMLImageElement && !img.alt) img.style.display = "none"; };
    for (const img of el.querySelectorAll("img")) if (img.complete && !img.naturalWidth && img.currentSrc) hide(img);
    const over = new AbortController();
    el.addEventListener("error", (e) => hide(e.target), { capture: true, signal: over.signal });
    return () => over.abort();
  }, []);

  const measure = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    // A photo that failed before React took over the page never fires `error` again.
    if (!img.naturalWidth) return setFailed(img.getAttribute("src"));
    const late = Number(getComputedStyle(img.closest("button")!).opacity) < 0.1;
    setShape((was) => ({ ratio: img.naturalWidth / img.naturalHeight, late: was ? was.late : late }));
  }, []);

  return (
    <div ref={reel} className="ed-geo ed-reel ed-first" data-long={areLong(names)}>
      <section
        ref={stage}
        aria-label={`${names.groomEn} & ${names.brideEn}`}
        data-state={closedAtMount ? (opened ? "open" : "closed") : "still"}
        data-frame={!hasPhoto ? undefined : !shape ? "waiting" : shape.late ? "shown" : undefined}
        data-wide={wide || undefined}
        className="ed-stage"
      >
        <Courtyard time="day" eager />
        {/* What stands near the camera, all on one ledge: it comes closer as one. */}
        <div className="ed-near">
          <Ledge eager />
          <span aria-hidden className="ed-ray" />
          <div className="ed-mount">
            <img src={wide ? ART.rimWide : ART.rim} width={wide ? 1100 : 960} height={wide ? 947 : 1440} alt="" aria-hidden className="ed-rim" />
            <div className="ed-pane">
              {hasPhoto ? (
                <PhotoButton index={0} className="">
                  <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(photo)} />
                </PhotoButton>
              ) : (
                <span aria-hidden className="ed-plate"><Couple names={names} size="calc(var(--rw) * 0.085)" sizeEn="calc(var(--rw) * 0.135)" room="var(--rw) * 0.66" floor={15} /></span>
              )}
            </div>
            <span aria-hidden className="ed-bevel"><i /></span>
          </div>
          <Seal className="ed-seat" />
          <img src={ART.petalRest} width={420} height={247} alt="" aria-hidden loading="lazy" decoding="async" className="ed-lying" />
          <img src={ART.petal} width={200} height={134} alt="" aria-hidden loading="lazy" decoding="async" className="ed-falling" />
          <div className="ed-words">
            <p className="ed-line-in"><EventTitle type={type} /></p>
            <h1 className="ed-line-in w-full" style={step(1)}>
              <Couple names={names} size="min(8cqw * var(--more, 1), var(--ph) * 0.034 * var(--more, 1))" sizeEn="min(11.6cqw * var(--more, 1), var(--ph) * 0.05 * var(--more, 1))" room="var(--pw) - 48px" />
            </h1>
            <p className="ed-line-in" style={step(2)}><FirstDate date={date} /></p>
          </div>
        </div>
        <Bough />
        <Drift count={3} />
        <span aria-hidden className="ed-shade" />
      </section>
      <div aria-hidden className="ed-run" />
      {children}
    </div>
  );
}
