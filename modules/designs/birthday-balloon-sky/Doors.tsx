"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Gate } from "./Gate";
import { INK, themeVars } from "./palette";
import { TIMES } from "./pose";
import "./scene.css";
import "./opening.css";

/** Seconds from the tap; at `total` the page is the guest's. The cords and balloons keep their own times (`TIMES` in pose.ts); the first view shows its own, identical ones just before this cover goes (Hero.tsx). */
const OPENING = { start: 1.6, end: 1.62, total: TIMES.end / 1000 + 0.12 };

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener(
    "click",
    (e) => {
      if (e.detail) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    { capture: true, signal: over.signal },
  );
  window.setTimeout(() => over.abort(), ms);
}

/**
 * Two bunches of balloons tied to the basket's rail. A tap lets the satin loop go; the bunches rise, their strings
 * run through the brass eyes until the beads catch, and the name stands in clear sky. Another tap or key ends it
 * at once. Nothing here waits for a picture or a sound.
 */
function Tethers({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const [skipped, setSkipped] = useState(false);

  // The way in begins at the top of the page: a reload that brings back the scroll would open on another scene.
  useEffect(() => {
    const usual = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => {
      history.scrollRestoration = usual;
    };
  }, []);

  useEffect(() => {
    if (!opening) return;
    const over = new AbortController(),
      listen = { capture: true, signal: over.signal };
    let done = 0;
    const skip = () => {
      if (done) return;
      setSkipped(true);
      swallowTaps(650);
      done = window.setTimeout(skipOpening, 90);
    };
    window.addEventListener("pointerup", skip, listen);
    // Not a held key: the Enter that opened it is still repeating.
    window.addEventListener(
      "keydown",
      (e) => {
        if (!e.repeat) skip();
      },
      listen,
    );
    // A page that was hidden half way comes back open, never half open.
    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) skip();
      },
      listen,
    );
    return () => {
      window.clearTimeout(done);
      over.abort();
    };
  }, [opening]);

  return (
    <span
      data-opening={opening || undefined}
      data-skip={skipped || undefined}
      className="bs-gate"
      style={themeVars(template.theme)}
    >
      <Gate
        invitation={invitation}
        template={template}
        opening={opening}
        greeting={
          guest && (
            <span className="bs-for">
              <CoverGreeting guest={guest} accent={INK} />
            </span>
          )
        }
      />
    </span>
  );
}

/** No leaves slide: the scene behind is the page itself. */
export const balloonSkyDoors: DoorsSpec = {
  opening: OPENING,
  panelBg: () => "transparent",
  Panel: () => null,
  Content: Tethers,
};
