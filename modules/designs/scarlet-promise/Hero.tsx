"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { preload } from "react-dom";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { Garden, Wall } from "./Gate";
import { heroFilm } from "./heroFilm";
import { ART, areLong, type Names } from "./palette";
import { PhotoButton } from "./Photographs";
import { Clasp, EventTitle, FirstDate, Roller, Tied, TitleSilk } from "./Scroll";
import { Couple, step } from "./text";

/**
 * How a photograph goes into the round gate, by its shape. Up to `FILLS` it fills the circle.
 * Broader, up to `LOW`, it stands along the circle's lower part, whole from head to foot, with
 * its own softened colours above. Broader still, several people would be cut off: the gate is
 * then smaller and the photograph hangs complete below it.
 */
const FILLS = 1.12, LOW = 1.62;
const fitOf = (ratio: number) => (ratio <= FILLS ? "fill" : ratio <= LOW ? "low" : "apart");

/** The cord laced down the scroll's left edge and along its roller to the clasp, in the stage's own pixels. */
function lace(stage: HTMLElement) {
  const svg = stage.querySelector<SVGSVGElement>(".sp-lace")!, cloth = stage.querySelector<HTMLElement>(".sp-cloth")!, roller = stage.querySelector<HTMLElement>(".sp-roller")!;
  const draw = () => {
    const x = cloth.offsetLeft + 5, y = roller.offsetTop, c = stage.offsetWidth / 2, dip = Math.min(20, (c - x) * 0.12);
    for (const p of svg.querySelectorAll("path")) p.setAttribute("d", `M${x} -10 V${y - 26} C${x} ${y + 4} ${x + 14} ${y + dip * 1.4} ${x + (c - x) * 0.42} ${y + dip * 1.5} S${c - 12} ${y + dip} ${c} ${y}`);
  };
  const sizes = new ResizeObserver(draw);
  for (const el of [stage, cloth]) sizes.observe(el);
  return () => sizes.disconnect();
}

/**
 * The first scene: a hanging scroll on a garden wall. Its painting is the wall's other side, a
 * round gate with the couple in it, and its foot is red silk with their names (./heroFilm.ts
 * walks through the gate). `children`, the letter, comes up over the garden.
 *
 * This is also the closed cover: until the cord is untied the same scroll is simply rolled up
 * (`data-state`, scene.css), so nothing is swapped when it opens. A page that mounts already
 * open (previews) is settled from the start. Without a photo, or with one that can't be
 * loaded, the gate holds the names before the garden.
 */
export function Hero({ names, date, type, photo, alt, children }: { names: Names; date: string; type: EventType; photo?: string; alt: string; children?: ReactNode }) {
  preload(ART.tie, { as: "image" });
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const [closedAtMount] = useState(() => !opened);
  // The photo that could not be loaded, so that another one (in the editor) gets its own chance.
  const [failed, setFailed] = useState<string | null>(null);
  // The photo's own shape is known once it has loaded; until then the garden shows, so it never changes shape in view.
  const [shape, setShape] = useState<{ src: string | null; ratio: number; late: boolean } | null>(null);
  const reel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const hasPhoto = !!photo && failed !== photo;
  const known = shape?.src === photo ? shape : null;
  const fit = hasPhoto && known ? fitOf(known.ratio) : undefined;

  useEffect(() => (stage.current ? lace(stage.current) : undefined), []);

  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    let timer = 0;
    const quiet = () => { window.clearTimeout(timer); delete scene.dataset.return; };
    const end = heroFilm(whole, scene, {
      away: () => { quiet(); delete scene.dataset.petal; },
      // "The Returning Thread" (scene.css): once for each time the guest comes back to the top. Its petal then stays.
      home: () => {
        scene.dataset.return = "";
        timer = window.setTimeout(() => { quiet(); scene.dataset.petal = ""; }, 950);
      },
    });
    return () => { end(); quiet(); delete scene.dataset.petal; delete whole.dataset.film; };
  }, [reduced, fit]);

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
    // Still rolled up: the opening brings it in. Already on show: it comes in by itself.
    const late = !document.querySelector(".sp-cue");
    const src = img.getAttribute("src");
    setShape((was) => (was?.src === src ? was : { src, ratio: img.naturalWidth / img.naturalHeight, late }));
  }, []);

  return (
    <div ref={reel} className="sp-geo sp-reel sp-first" data-long={areLong(names)}>
      <section
        ref={stage}
        aria-label={`${names.groomEn} & ${names.brideEn}`}
        data-state={closedAtMount ? (opened ? "open" : "closed") : "still"}
        data-fit={hasPhoto ? fit ?? "waiting" : "names"}
        data-late={known?.late || undefined}
        className="sp-stage"
      >
        <span aria-hidden className="sp-limewash" />
        {/* What the guest walks towards, all at one distance: it grows as one. */}
        <div className="sp-zoom">
          <div className="sp-hang">
            <div className="sp-cloth">
              <div aria-hidden className="sp-title-place"><TitleSilk type={type} names={names} date={date} /></div>
              <div className="sp-painting">
                <Garden time="day" eager />
                <Wall small={fit === "apart"} eager />
                {fit === "apart" && (
                  <PhotoButton index={0} className="sp-hung"><img src={photo} alt={alt} /></PhotoButton>
                )}
              </div>
              <div className="sp-foot">
                <div className="sp-words">
                  <p className="sp-line-in text-[#f2d9a6]"><EventTitle type={type} /></p>
                  {hasPhoto && (
                    <h1 className="sp-line-in w-full" style={step(1)}>
                      <Couple names={names} size="min(var(--pw) * 0.078, var(--ph) * 0.034)" sizeEn="min(var(--pw) * 0.125, var(--ph) * 0.054)" room="var(--pw) - 64px" />
                    </h1>
                  )}
                  <p className="sp-line-in" style={step(2)}><FirstDate date={date} /></p>
                </div>
              </div>
            </div>
          </div>
          <svg aria-hidden className="sp-lace"><path className="sp-thread-shade" /><path className="sp-thread-cord" /><path pathLength={100} className="sp-thread-glint" /></svg>
          <Roller>
            <img src={ART.tassel} width={110} height={342} alt="" className="sp-tail" data-side="left" />
            <img src={ART.tassel} width={110} height={342} alt="" className="sp-tail" data-side="right" />
            <Tied />
            <Clasp />
          </Roller>
        </div>
        <span aria-hidden className="sp-drop" />
        <div className="sp-portrait">
          {hasPhoto ? fit !== "apart" && (
            <PhotoButton index={0} className="sp-pane">
              {fit === "low" && <img src={photo} alt="" aria-hidden className="sp-pane-sky" />}
              <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(photo)} className="sp-pane-photo" />
            </PhotoButton>
          ) : (
            <h1 className="sp-pane-names"><Couple names={names} size="calc(var(--gate) * 0.092)" sizeEn="calc(var(--gate) * 0.15)" room="var(--gate) * 0.72" floor={15} /></h1>
          )}
          <span aria-hidden className="sp-ring" />
        </div>
        <picture className="sp-bloom">
          <source media="(min-width: 700px)" srcSet={ART.sprayFull} width={1060} height={985} />
          <img src={ART.sprayCorner} width={820} height={820} alt="" />
        </picture>
        <img src={ART.petal} width={120} height={86} alt="" aria-hidden className="sp-falling" />
        <img src={ART.petalTurned} width={120} height={86} alt="" aria-hidden loading="lazy" decoding="async" className="sp-settling" />
        <img src={ART.nearBloom} width={640} height={640} alt="" aria-hidden loading="lazy" decoding="async" className="sp-near" />
        <span aria-hidden className="sp-shade" />
      </section>
      <div aria-hidden className="sp-run" />
      {children}
    </div>
  );
}
