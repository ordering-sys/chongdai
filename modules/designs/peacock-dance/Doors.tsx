"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Leaf } from "./Leaf";
import { ART, themeVars } from "./palette";
import { longNames, Names } from "./text";
import "./scene.css";
import "./opening.css";

/** Seconds from the tap: the doors move, the doors stand open, the page is the guest's. The time line in opening.css follows it: change both together. */
const OPENING = { start: 0.85, end: 2.35, total: 4 };
/** The film starts behind the closed doors, so that the bird has its own time and still stands in full display before the cut (ms). */
const FILM = 60, LATE = 2100;

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/** The garden behind the doors: the first frame at once, the film over it when it can play, else the last frame when the doors are open. */
export function Garden({ still }: { still?: boolean }) {
  const view = (set: { tall: string; wide: string }, className: string, first?: boolean) => (
    <picture className={className}>{!still && <source media="(min-width: 760px)" srcSet={set.wide} />}<img src={set.tall} alt="" fetchPriority={first ? "high" : undefined} /></picture>
  );
  return (
    <span className="pd-stage">
      {view(ART.first, "pd-shot", true)}
      {!still && view(ART.last, "pd-shot pd-shot-last")}
      {!still && <video muted playsInline preload="none" tabIndex={-1} className="pd-shot pd-shot-film" />}
      <img src={ART.near} width={960} height={2078} alt="" className="pd-near" />
    </span>
  );
}

/**
 * "The First Display": two cobalt garden doors, held by a copper pull whose halves make one feather
 * eye. A tap runs a glint over it, the latch lets go, and the shell swings both leaves on their outer
 * hinges. A real peacock turns its spread train to the guest; feathers pass close by, and the same fan
 * stands round the portrait. Another tap or key ends it at once. The film never holds anything up.
 */
function FirstDisplay({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType), long = longNames(invitation);
  const gate = useRef<HTMLSpanElement>(null);
  const [skipped, setSkipped] = useState(false);

  // The way in begins at the top of the page: a reload that brings back the scroll would open on another scene.
  useEffect(() => {
    const usual = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => { history.scrollRestoration = usual; };
  }, []);

  // The film is fetched after the page itself, and not for guests who asked for less motion or less data.
  useEffect(() => {
    const film = gate.current?.querySelector("video");
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!film || saving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    film.src = matchMedia("(min-width: 760px)").matches ? ART.film.wide : ART.film.tall;
    film.preload = "auto";
    film.load();
    return () => { film.pause(); film.removeAttribute("src"); film.load(); };
  }, []);

  useEffect(() => {
    const el = gate.current;
    if (!opening || !el) return;
    const film = el.querySelector("video"), over = new AbortController(), listen = { capture: true, signal: over.signal };
    let done = 0;
    film?.addEventListener("playing", () => { el.dataset.film = ""; }, { signal: over.signal });
    const roll = window.setTimeout(() => { film?.play().catch(() => {}); }, FILM);
    const late = window.setTimeout(() => { if (!film || el.dataset.film === undefined) { film?.pause(); el.dataset.late = ""; } }, LATE);
    const skip = () => {
      if (done) return;
      setSkipped(true);
      swallowTaps(650);
      done = window.setTimeout(skipOpening, 90);
    };
    window.addEventListener("pointerup", skip, listen);
    // Not a held key: the Enter that opened it is still repeating.
    window.addEventListener("keydown", (e) => { if (!e.repeat) skip(); }, listen);
    return () => { for (const t of [roll, late, done]) window.clearTimeout(t); over.abort(); };
  }, [opening]);

  return (
    <span ref={gate} data-opening={opening || undefined} data-skip={skipped || undefined} data-guest={guest ? "" : undefined} data-long={long || undefined} className="pd-gate" style={themeVars(template.theme)}>
      <span aria-hidden className="pd-garden"><Garden /></span>
      <span aria-hidden className="pd-wall"><i className="pd-wall-face" /><i className="pd-frame" /><i className="pd-step" /></span>
      <span aria-hidden className="pd-seam" />
      <span aria-hidden className="pd-glint" />
      <img src={ART.spray} width={640} height={968} alt="" className="pd-gate-flower" />
      <span className="pd-lintel">
        {guest && <span className="pd-tag"><CoverGreeting guest={guest} accent="#8A4120" /></span>}
        <span className="pd-heading">
          <span lang="km" className="font-moul">{type.headingKm}</span>
          <span lang="en" className="font-serif italic">{type.headingEn}</span>
        </span>
        <Names invitation={invitation} km={22} en={34} room="min(100vw, 620px) - 60px" />
      </span>
      <span className="pd-ask"><span className="pd-ask-button"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span></span>
      <span aria-hidden className="pd-sweep">{[0, 1, 2, 3, 4].map((i) => <img key={i} src={ART.feather} width={330} height={780} alt="" />)}</span>
      {opening && <span className="pd-skip"><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span>}
    </span>
  );
}

/** The shell owns the swing: opening.css only gives its two panels the leaves' own places in the wall. */
export const peacockDanceDoors: DoorsSpec = {
  hinged: true,
  opening: OPENING,
  panelBg: () => "transparent",
  Panel: Leaf,
  Content: FirstDisplay,
};
