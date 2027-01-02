"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Heart } from "./Heart";
import { Label, Leaf, Lock } from "./Leaf";
import { themeVars } from "./palette";
import { longNames, Names } from "./text";
import "./scene.css";
import "./opening.css";

/** Seconds from the tap: the doors move, the doors stand open, the page is the guest's. The time lines in opening.css and of the wreath (motion.css, data-phase="arrive") follow it: change them together. */
const OPENING = { start: 1.75, end: 2.9, total: 4.6 };

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * "Lift Off": two sheets of handmade paper, laced together with silk thread. Hundreds of paper butterflies sit on
 * them in the shape of a heart, and a living one in its middle is the lock. A tap wakes it: it leaves and the heart
 * flies after it, the couple's names stand where it was, the thread slips out, and the shell swings both doors on their outer hinges; behind them lies the page itself, the same meadow come to life.
 * Another tap or key ends it at once. Nothing here waits for a picture.
 */
function LiftOff({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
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
    <span data-live data-opening={opening || undefined} data-skip={skipped || undefined} data-guest={guest ? "" : undefined} data-long={long || undefined} className="bw-gate" style={themeVars(template.theme)}>
      <span className="bw-title">
        {guest && <span className="bw-tag"><CoverGreeting guest={guest} accent={template.theme.accent} /></span>}
        <span className="bw-heading">
          <span lang="km" className="font-moul">{type.headingKm}</span>
          <span lang="en" className="font-serif italic">{type.headingEn}</span>
        </span>
      </span>
      <span className="bw-field"><Names invitation={invitation} km={25} en={42} room="min(100vw, var(--dw)) - 64px" /></span>
      <Heart opening={opening} />
      <Lock />
      <Label />
      {opening && <span className="bw-skip"><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span>}
    </span>
  );
}

/** The shell owns the swing: opening.css only gives its two panels the leaves' own places. */
export const butterflyWaltzDoors: DoorsSpec = {
  hinged: true,
  opening: OPENING,
  panelBg: () => "transparent",
  Panel: Leaf,
  Content: LiftOff,
};
