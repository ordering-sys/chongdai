"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useState, type ComponentProps } from "react";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Leaf, Lock, Spray } from "./Leaf";
import { BIRD, themeVars } from "./palette";
import { longNames, Names } from "./text";
import "./scene.css";
import "./opening.css";

/** Seconds from the tap: the doors move, the doors stand open, the page is the guest's. The time lines in opening.css and of the birds (motion.css, data-phase="arrive") follow it: change them together. */
const OPENING = { start: 0.95, end: 2.1, total: 3.8 };

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * "The First Flame": the two pierced doors of a small timber theatre. Behind them lies the page itself, its
 * screen still dark; a lamp burns low behind the lower boards, and now and then a wing goes by behind the
 * carving. A tap makes the flame grow: light comes through every cut, the blossom lock turns, and the
 * shell swings both leaves on their outer hinges. The birds' own way in belongs to the page (Hero.tsx).
 * Another tap or key ends it at once. Nothing here waits for a picture.
 */
function FirstFlame({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType), long = longNames(invitation);
  const [skipped, setSkipped] = useState(false);

  // The way in begins at the top of the page: a reload that brings back the scroll would open on another scene.
  useEffect(() => {
    const usual = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => { history.scrollRestoration = usual; };
  }, []);

  useEffect(() => {
    if (!opening) return;
    const over = new AbortController(), listen = { capture: true, signal: over.signal };
    let done = 0;
    const skip = () => {
      if (done) return;
      setSkipped(true);
      swallowTaps(650);
      done = window.setTimeout(skipOpening, 90);
    };
    window.addEventListener("pointerup", skip, listen);
    // Not a held key: the Enter that opened it is still repeating.
    window.addEventListener("keydown", (e) => { if (!e.repeat) skip(); }, listen);
    return () => { window.clearTimeout(done); over.abort(); };
  }, [opening]);

  return (
    <span data-live data-opening={opening || undefined} data-skip={skipped || undefined} data-guest={guest ? "" : undefined} data-long={long || undefined} className="st-gate" style={themeVars(template.theme)}>
      <span aria-hidden className="st-dusk" />
      <span aria-hidden className="st-flame" />
      <span aria-hidden className="st-passing"><img src={BIRD.shade} width={444} height={276} alt="" /></span>
      <span aria-hidden className="st-wall"><i data-side="left" /><i data-side="right" /><b /></span>
      <Spray />
      <Lock />
      <span className="st-field">
        {guest && <span className="st-tag"><CoverGreeting guest={guest} accent={template.theme.accent} /></span>}
        <span className="st-heading">
          <span lang="km" className="font-moul">{type.headingKm}</span>
          <span lang="en" className="font-serif italic">{type.headingEn}</span>
        </span>
        <Names invitation={invitation} km={23} en={37} room="min(100vw, var(--dw)) - 60px" />
      </span>
      <span className="st-ask"><span className="st-ask-button"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span></span>
      {opening && <span className="st-skip"><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span>}
    </span>
  );
}

/** The shell owns the swing: opening.css only gives its two panels the leaves' own places. */
export const shadowTheatreDoors: DoorsSpec = {
  hinged: true,
  opening: OPENING,
  panelBg: () => "transparent",
  Panel: Leaf,
  Content: FirstFlame,
};
