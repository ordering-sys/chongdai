"use client";
/* eslint-disable @next/next/no-img-element -- static design art and the host's photo, sized by CSS */

import { useEffect, useRef, useState, type ComponentProps, type PointerEvent } from "react";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Bird } from "./Bird";
import { frost, type Frost } from "./frost";
import { ART, frostStill, themeVars } from "./palette";
import { Snow } from "./Snow";
import { longNames, Names } from "./text";
import "./scene.css";
import "./opening.css";

/** Seconds from the tap: the doors move, the doors stand open, the page is the guest's. The time line in opening.css follows it: change both together. */
const OPENING = { start: 0.85, end: 2.35, total: 3.1 };
/** So much of the pane wiped clear by hand opens the doors by itself. */
const ENOUGH = 0.42;
/** The clear patch the pane already has. */
const PATCH = 0.18;

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * "The First Breath": two frosted doors of a cabin, one broad and one slim, so that their seam stays
 * clear of the faces behind. A tap breathes on the glass, the latch lets go, both leaves swing out on
 * their outer hinges, and the couple's photograph goes through the doorway to its place in the page's
 * own window: it is the same picture, measured, so nothing jumps. A guest may also wipe the frost
 * with a finger; when enough is clear the doors open by themselves. Another tap or key ends it at once.
 */
function FirstBreath({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType);
  // Very long names get smaller letters and more of the wall, so that they never come down over the doors.
  const long = longNames(invitation);
  const gate = useRef<HTMLSpanElement>(null), doorway = useRef<HTMLSpanElement>(null), pane = useRef<HTMLSpanElement>(null);
  const glass = useRef<HTMLCanvasElement>(null), slim = useRef<HTMLCanvasElement>(null);
  const ice = useRef<{ wide: Frost | null; slim: Frost | null }>({ wide: null, slim: null });
  const hand = useRef<{ x: number; y: number; far: number; dots: number } | null>(null), wiped = useRef(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [iced, setIced] = useState(false), [skipped, setSkipped] = useState(false);

  // The way in begins at the top of the page: a reload that brings back the scroll would open on another scene.
  useEffect(() => {
    const usual = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    // The page behind is already there with the host's own cover photo.
    const id = requestAnimationFrame(() => setPhoto(document.querySelector<HTMLImageElement>(".fs-hero .fs-cover-photo")?.src ?? null));
    return () => { cancelAnimationFrame(id); history.scrollRestoration = usual; };
  }, []);

  useEffect(() => {
    let gone = false;
    const wide = glass.current, small = slim.current;
    if (!wide || !small) return;
    void Promise.all([frost(wide, "w"), frost(small, "c")]).then(([a, b]) => {
      if (gone || !a || !b) return;
      ice.current = { wide: a, slim: b };
      a.draw(PATCH);
      b.draw(0.3);
      setIced(true);
    });
    return () => { gone = true; };
  }, []);

  useEffect(() => {
    if (!opening) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = 0, id = 0, begun = 0;
    // The breath: the ice draws back while the latch lets go.
    const breathe = (now: number) => {
      begun ||= now;
      const t = Math.min(1, (now - begun) / 1500);
      ice.current.wide?.draw(PATCH + (0.72 - PATCH) * (1 - (1 - t) ** 2));
      ice.current.slim?.draw(0.3 + 0.35 * t);
      if (t < 1) id = requestAnimationFrame(breathe);
    };
    if (!still) id = requestAnimationFrame(breathe);
    // The photograph goes from the doorway to the window in the page.
    const from = doorway.current?.getBoundingClientRect(), to = document.querySelector(".fs-hero .fs-pane-main")?.getBoundingClientRect(), base = gate.current?.getBoundingClientRect();
    let way: Animation | undefined;
    if (!still && from && to && base && doorway.current) {
      const at = (r: DOMRect) => ({ left: `${r.left - base.left}px`, top: `${r.top - base.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      way = doorway.current.animate([{ ...at(from), offset: 0 }, { ...at(from), offset: OPENING.end / OPENING.total - 0.1, easing: "cubic-bezier(0.45, 0, 0.2, 1)" }, { ...at(to), offset: 0.97 }, { ...at(to), offset: 1 }], { duration: OPENING.total * 1000, fill: "forwards" });
    }
    const over = new AbortController(), listen = { capture: true, signal: over.signal };
    const skip = () => {
      if (timer) return;
      for (const a of document.getAnimations()) if (a instanceof CSSAnimation && a.animationName.startsWith("fs-open")) a.finish();
      way?.finish();
      setSkipped(true);
      swallowTaps(650);
      timer = window.setTimeout(skipOpening, 90);
    };
    window.addEventListener("pointerup", skip, listen);
    // Not a held key: the Enter that opened it is still repeating.
    window.addEventListener("keydown", (e) => { if (!e.repeat) skip(); }, listen);
    return () => { window.clearTimeout(timer); cancelAnimationFrame(id); over.abort(); };
  }, [opening]);

  const wipe = (e: PointerEvent) => {
    const box = glass.current?.getBoundingClientRect(), h = hand.current;
    if (!box || !h || opening) return;
    h.far += Math.hypot(e.clientX - h.x, e.clientY - h.y);
    if (h.far < 9) return void (h.x = e.clientX, h.y = e.clientY);
    // The finger's whole way since the last event, not only where it is now.
    const steps = Math.max(1, Math.ceil(Math.hypot(e.clientX - h.x, e.clientY - h.y) / 16));
    for (let i = 1; i <= steps; i++) ice.current.wide?.touch((h.x + ((e.clientX - h.x) * i) / steps - box.left) / box.width, (h.y + ((e.clientY - h.y) * i) / steps - box.top) / box.height, 0.17);
    h.x = e.clientX; h.y = e.clientY;
    // Now and then the melted ice runs down as a drop.
    if (h.far > h.dots * 90 + 60 && pane.current && h.dots < 14) {
      h.dots++;
      const drop = document.createElement("i");
      drop.className = "fs-drop";
      drop.style.left = `${e.clientX - box.left}px`;
      drop.style.top = `${e.clientY - box.top}px`;
      pane.current.append(drop);
      drop.animate([{ transform: "scale(0.5)", opacity: 0 }, { transform: "none", opacity: 0.9, offset: 0.2 }, { transform: `translateY(${Math.min(150, box.bottom - e.clientY)}px)`, opacity: 0 }], { duration: 1500, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" }).finished.finally(() => drop.remove()).catch(() => {});
    }
  };

  return (
    <span ref={gate} data-opening={opening || undefined} data-skip={skipped || undefined} data-guest={guest ? "" : undefined} data-long={long || undefined} className="fs-gate" style={themeVars(template.theme)}>
      <span aria-hidden className="fs-front">
        <picture className="fs-land"><source media="(min-width: 760px)" srcSet={ART.day.wide} /><img src={ART.day.tall} alt="" fetchPriority="high" /></picture>
        <Snow count={34} />
        <span className="fs-cabin"><i className="fs-eave" /><i className="fs-step" /></span>
        <span className="fs-jamb" />
      </span>
      <span ref={doorway} aria-hidden className="fs-doorway" data-empty={photo ? undefined : ""}>
        {photo && <img src={photo} alt="" className="fs-behind" />}
        <span className="fs-lamp"><img src={ART.amaryllis} width={760} height={1076} alt="" /></span>
      </span>
      <span className="fs-doors">
        <span className="fs-leaf" data-side="left">
          {/* A finger on the glass wipes it; a plain tap goes on to the button this all lies in, and opens. */}
          <span
            ref={pane}
            className="fs-glass"
            data-iced={iced || undefined}
            style={{ backgroundImage: `url(${frostStill("w")})` }}
            onPointerDown={(e) => { if (opening) return; hand.current = { x: e.clientX, y: e.clientY, far: 0, dots: 0 }; wiped.current = false; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerMove={wipe}
            onPointerUp={() => { wiped.current = !!hand.current && hand.current.far >= 9 && (ice.current.wide?.clear() ?? 1) < ENOUGH; hand.current = null; }}
            onPointerCancel={() => { hand.current = null; }}
            onClick={(e) => { if (wiped.current) e.stopPropagation(); wiped.current = false; }}
          ><canvas ref={glass} aria-hidden /></span>
          <img src={ART.leafWide} width={680} height={1710} alt="" fetchPriority="high" className="fs-leaf-wood" />
          <img src={ART.hinge} width={133} height={90} alt="" className="fs-hinge" /><img src={ART.hinge} width={133} height={90} alt="" className="fs-hinge" data-low="" />
          <span aria-hidden className="fs-latch"><img src={ART.plate} width={110} height={360} alt="" /><img src={ART.latch} width={300} height={360} alt="" className="fs-lever" /></span>
          <span aria-hidden className="fs-mist" />
          <span aria-hidden className="fs-shade" />
        </span>
        <span aria-hidden className="fs-leaf" data-side="right">
          <span className="fs-glass" data-iced={iced || undefined} style={{ backgroundImage: `url(${frostStill("c")})` }}><canvas ref={slim} /></span>
          <img src={ART.leafSlim} width={300} height={1829} alt="" fetchPriority="high" className="fs-leaf-wood" />
          <img src={ART.hinge} width={133} height={90} alt="" className="fs-hinge" /><img src={ART.hinge} width={133} height={90} alt="" className="fs-hinge" data-low="" />
          <span className="fs-shade" />
        </span>
        <span aria-hidden className="fs-seam" />
      </span>
      <span className="fs-lintel">
        {guest && <span className="fs-tag"><CoverGreeting guest={guest} accent="#f3dcae" /></span>}
        <span className="fs-heading">
          <span lang="km" className="font-moul">{type.headingKm}</span>
          <span lang="en" className="font-serif italic">{type.headingEn}</span>
        </span>
        <Names invitation={invitation} km={21} en={32} room="min(100vw, 560px) - 60px" />
      </span>
      <Bird leaving={opening} />
      <span className="fs-ask"><span className="fs-ask-button"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span></span>
      {opening && <span className="fs-skip"><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span>}
    </span>
  );
}

/** The doors are drawn whole above, so the shared panels stay empty and only their time is used. */
export const firstSnowDoors: DoorsSpec = {
  hinged: true,
  opening: OPENING,
  panelBg: () => "transparent",
  Panel: () => null,
  Content: FirstBreath,
};
