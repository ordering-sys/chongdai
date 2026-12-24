"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { Couple, EventTitle, FirstDate, Lid, LidWords, Tray } from "./Case";
import { dive } from "./dive";
import { cueTo } from "./film";
import { ChevronIcon } from "./icons";
import { LAST, strandLight, type Light } from "./light";
import { PhotoButton, usePhotographs } from "./Photographs";
import { ART, areLong, type Names } from "./palette";

/** Wider than this, a photo would lose somebody at the sides of the tall print: it is shown whole on the card. */
const WIDE = 0.92;
/** When the light runs down the strand as the case opens, and for how long (s; the time line is in case.css). */
const RUN = { at: 1.15, for: 0.72 };

/**
 * The first scene: the open case with the couple's portrait inside the strand, and then the
 * way down into its pendant (./dive.ts). `children`, the letter, rises over the paper found
 * in there.
 *
 * What happens as the case opens is CSS (case.css) and one light on the pearls; this only says
 * whether the page is closed or open. A page that mounts already open (previews) is simply
 * settled. Without a photo, or with one that can't be loaded, the names lie on the lining.
 */
export function Hero({ names, date, type, photo, alt, children }: { names: Names; date: string; type: EventType; photo?: string; alt: string; children?: ReactNode }) {
  preload(ART.lid, { as: "image" });
  preload(ART.tray, { as: "image" });
  const { shots } = usePhotographs();
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const [closedAtMount] = useState(() => !opened);
  // The photo that could not be loaded, so that another one (in the editor) gets its own chance.
  const [failed, setFailed] = useState<string | null>(null);
  // The photo's own shape is known once it has loaded; until then only its card is shown, so it never changes shape in view.
  const [shape, setShape] = useState<{ ratio: number; late: boolean } | null>(null);
  const reel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const light = useRef<Light | null>(null);
  const hasPhoto = !!photo && failed !== photo;
  const wide = hasPhoto && !!shape && shape.ratio > WIDE;

  // The way down into the pendant and back. Another photo is another card, so it is set up again.
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    const strand = canvas.current ? strandLight(canvas.current) : null;
    light.current = strand;
    let timer = 0;
    const quiet = () => { window.clearTimeout(timer); delete scene.dataset.ripple; };
    const end = dive(whole, scene, {
      light: strand,
      away: (gone) => scene.toggleAttribute("data-away", gone),
      // "A Ripple of Light" (case.css): once for each time the guest comes back to the top.
      home: (here) => {
        quiet();
        strand?.stop();
        if (!here) return;
        scene.dataset.ripple = "";
        strand?.run(2, LAST, 0.85);
        timer = window.setTimeout(quiet, 900);
      },
    });
    return () => {
      end();
      quiet();
      light.current = null;
      delete whole.dataset.film;
      scene.removeAttribute("data-away");
    };
  }, [reduced, hasPhoto]);

  // As the case opens, one light runs down the pearls (not if the opening was skipped by then).
  useEffect(() => {
    if (!opened || !closedAtMount || reduced) return;
    const timer = window.setTimeout(() => { if (document.querySelector(".ps-cue:not([data-skip])")) light.current?.run(0, LAST, RUN.for); }, RUN.at * 1000);
    return () => window.clearTimeout(timer);
  }, [opened, closedAtMount, reduced]);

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
    const late = Number(getComputedStyle(img.parentElement!).opacity) < 0.1;
    setShape((was) => ({ ratio: img.naturalWidth / img.naturalHeight, late: was ? was.late : late }));
  }, []);

  return (
    <div ref={reel} className="ps-geo ps-reel ps-first">
      <section
        ref={stage}
        aria-label={`${names.groomEn} & ${names.brideEn}`}
        data-state={closedAtMount ? (opened ? "open" : "closed") : "still"}
        data-frame={!hasPhoto ? undefined : !shape ? "waiting" : shape.late ? "shown" : undefined}
        data-wide={wide || undefined}
        data-long={areLong(names)}
        // Tabbed back to while the camera is down in the pendant: the guest is brought back up to the case.
        onFocus={() => { if (reel.current && stage.current?.hasAttribute("data-away")) cueTo(reel.current, stage.current, 0); }}
        style={hasPhoto && shape ? ({ "--ar": Math.min(shape.ratio, 2.4) } as CSSProperties) : undefined}
        className="ps-geo ps-stage ps-hero"
      >
        <div className="ps-camera">
          <span aria-hidden className="ps-table"><span className="ps-sweep"><i /></span></span>
          <div className="ps-at ps-case">
            <Tray
              eager
              light={
                <>
                  <canvas ref={canvas} width={480} height={643} aria-hidden className="ps-frame ps-glow" />
                  <span aria-hidden className="ps-glints">{[0, 1, 2, 3].map((n) => <i key={n} style={{ "--n": n } as CSSProperties} />)}</span>
                </>
              }
            >
              {hasPhoto ? (
                <span className="ps-print">
                  <PhotoButton index={0} className="">
                    <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(photo)} />
                  </PhotoButton>
                </span>
              ) : (
                <span aria-hidden className="ps-inlay"><LidWords names={names} date="" /></span>
              )}
            </Tray>
            {shots.length > 0 && (
              <a href="#ps-photos" className="ps-tag" style={{ "--i": 3 } as CSSProperties}>
                <span><span lang="km">រូបភាព</span><span lang="en">Photographs</span><ChevronIcon dir="down" size={15} /></span>
              </a>
            )}
          </div>
          <div className="ps-at ps-front"><Lid eager><LidWords names={names} date={date} /></Lid></div>
          {[ART.petalNearA, ART.petalNearB].map((src) => <img key={src} src={src} width={360} height={350} alt="" aria-hidden decoding="async" className="ps-near" />)}
          <div aria-hidden className="ps-close">
            <picture>
              <source media="(min-width: 700px), (orientation: landscape)" srcSet={ART.macroWide} />
              <img src={ART.macro} width={800} height={1740} alt="" decoding="async" className="ps-macro" />
            </picture>
            <img src={ART.claspPlate} width={302} height={260} alt="" decoding="async" className="ps-close-clasp" />
            <span className="ps-cover"><img src={ART.pendantCover} width={560} height={700} alt="" decoding="async" /></span>
          </div>
          <span aria-hidden className="ps-paper" />
        </div>

        <div className="ps-words">
          <p className="ps-line"><EventTitle type={type} /></p>
          {/* Without a portrait the names lie on the lining already, and aren't shown twice. */}
          <h1 className={cn("ps-line w-full", !hasPhoto && "sr-only")} style={{ "--i": 1 } as CSSProperties}>
            <Couple names={names} size="min(8.2cqw, var(--ph) * 0.036)" sizeEn="min(11.6cqw, var(--ph) * 0.052)" room="var(--pw) - 56px" />
          </h1>
          <p className="ps-line" style={{ "--i": 2 } as CSSProperties}><FirstDate date={date} /></p>
        </div>
      </section>
      <div aria-hidden className="ps-run" />
      {children}
    </div>
  );
}
