"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { preload } from "react-dom";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { EventType } from "@/lib/event-types";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { seek } from "./film";
import { flight } from "./flight";
import { Linen, type LinenHandle } from "./Linen";
import { ART, type Names } from "./palette";
import { PhotoButton } from "./Photographs";
import { summer } from "./summer";
import { Couple, EventTitle, FirstDate, WindowScene } from "./Window";

/** Wider than this, a photo is a group or a landscape: it is shown whole, in a broad low mount. */
const WIDE = 1.2;
/** When the linen lifts as the window opens, and for how long (ms; the time line is in scene.css). */
const LIFT = { at: 1350, for: 750 };

/**
 * The first scene: the window over the fields, with the couple's portrait on its sill, and
 * then the way out through it (./flight.ts). `children`, the letter, comes to lie over the
 * lavender, which stays behind it.
 *
 * What happens as the window opens is CSS (scene.css) and one breath under the linen; this
 * only says whether the page is closed or open. A page that mounts already open (previews)
 * is simply settled. Without a photo, or with one that can't be loaded, the names stand in
 * the sky over the lavender.
 */
export function Hero({ names, date, type, photo, alt, children }: { names: Names; date: string; type: EventType; photo?: string; alt: string; children?: ReactNode }) {
  for (const src of ART.first) preload(src, { as: "image" });
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const [closedAtMount] = useState(() => !opened);
  // The photo that could not be loaded, so that another one (in the editor) gets its own chance.
  const [failed, setFailed] = useState<string | null>(null);
  // The photo's own shape is known once it has loaded; until then it is not shown, so it never changes shape in view.
  const [shape, setShape] = useState<{ ratio: number; unseen: boolean } | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLElement>(null);
  const linen = useRef<LinenHandle>(null);
  const hasPhoto = !!photo && failed !== photo;
  const wide = hasPhoto && !!shape && shape.ratio > WIDE;

  // The way out through the window, and the air in the room. Another photo is another shape on the sill, so it is set up again.
  useEffect(() => {
    const whole = track.current, stage = room.current, cloth = linen.current;
    if (!whole || !stage || reduced) return;
    whole.dataset.film = "";
    const end = flight(whole, stage, {
      home: () => summer(stage, cloth),
      out: (away) => { stage.toggleAttribute("data-away", away); if (opened) cloth?.breathe(!away); },
    });
    return () => {
      end();
      delete whole.dataset.film;
      stage.removeAttribute("data-away");
    };
  }, [reduced, opened, hasPhoto, wide]);

  useEffect(() => {
    const cloth = linen.current;
    if (!opened || reduced) return;
    // While the window opens: one breath as it swings out (not if the opening was skipped by then), and the light air of the day from there on.
    const timer = window.setTimeout(() => {
      if (closedAtMount && document.querySelector(".lc-cue:not([data-skip])")) cloth?.lift(LIFT.for);
      cloth?.breathe(!room.current?.hasAttribute("data-away"));
    }, closedAtMount ? LIFT.at : 0);
    return () => { window.clearTimeout(timer); cloth?.still(); };
  }, [opened, closedAtMount, reduced]);

  // An ornament that can't be loaded leaves nothing behind, not the browser's broken-image box.
  useEffect(() => {
    const el = room.current;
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
    const frame = room.current?.querySelector(".lc-portrait");
    const unseen = !!frame && Number(getComputedStyle(frame).opacity) < 0.1;
    setShape((was) => ({ ratio: img.naturalWidth / img.naturalHeight, unseen: was ? was.unseen : unseen }));
  }, []);

  return (
    <div ref={track} className="lc-geo lc-scene lc-first">
      <section
        ref={room}
        aria-label={`${names.groomEn} & ${names.brideEn}`}
        data-state={closedAtMount ? (opened ? "open" : "closed") : "still"}
        data-frame={!hasPhoto ? undefined : !shape ? "waiting" : shape.unseen ? "shown" : undefined}
        data-wide={wide || undefined}
        // Tabbed back to while the camera is outside: the guest is brought back into the room, where the photo is.
        onFocus={() => { if (track.current && room.current?.hasAttribute("data-away")) seek(track.current, room.current, 0); }}
        style={hasPhoto && shape ? ({ "--ar": Math.min(shape.ratio, 2.4) } as CSSProperties) : undefined}
        className="lc-geo lc-stage lc-hero lc-wall-in"
      >
        <WindowScene eager linen={<Linen ref={linen} />}>
          {hasPhoto ? (
            <span className="lc-portrait">
              <PhotoButton index={0} className="size-full">
                <img ref={measure} src={photo} alt={alt} fetchPriority="high" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(photo)} />
              </PhotoButton>
            </span>
          ) : (
            <h1 className="lc-insky">
              <Couple names={names} floor={18} size="min(var(--pw) * 0.074, var(--hole-h) * 0.085)" sizeEn="min(var(--pw) * 0.092, var(--hole-h) * 0.105)" room="var(--q) * 780" />
            </h1>
          )}
        </WindowScene>

        <div className="lc-words lc-incised">
          <p className="lc-line"><EventTitle type={type} /></p>
          {hasPhoto && (
            <h1 className="lc-line w-full" style={{ "--i": 1 } as CSSProperties}>
              <Couple names={names} size="min(8.4cqw, var(--ph) * 0.038)" sizeEn="min(10.4cqw, var(--ph) * 0.048)" room="var(--pw) - 56px" />
            </h1>
          )}
          <p className="lc-line mt-[calc(var(--ph)*0.005)]" style={{ "--i": 2 } as CSSProperties}><FirstDate date={date} /></p>
        </div>
        <Drifting n={5} />
      </section>
      <div aria-hidden className="lc-run" />
      {children}
    </div>
  );
}

/** A few florets on the air, each on its own slow way across the scene (theme.css). */
export function Drifting({ n }: { n: number }) {
  return (
    <span aria-hidden className="lc-drifting">
      {Array.from({ length: n }, (_, i) => <i key={i} style={{ "--n": i } as CSSProperties} />)}
    </span>
  );
}
