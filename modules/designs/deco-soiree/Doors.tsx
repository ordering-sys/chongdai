"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { Ask, Leaf, Lintel, Plaque } from "./Lift";
import { themeVars } from "./palette";
import { longNames } from "./text";
import "./scene.css";
import "./opening.css";

/** Seconds from the tap; at `total` the page is the guest's. The leaves slide by themselves in opening.css (0.76–1.75 s), where a busy page can't hold them up; the shell's own slide (`start` to `end`) comes after that, out of sight. The time line in opening.css and the first view's arrival (motion.css) follow it: change them together. */
const OPENING = { start: 2.1, end: 2.2, total: 2.3 };

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/**
 * The lift at the edge of the ballroom. A tap presses the call button into its socket; the needle sweeps along the
 * fan and lights one lamp after another; the plaque is drawn up into the lintel, and two rigid leaves run into
 * the walls along straight rails. Another tap or key ends it at once. Nothing here waits for a picture or a sound.
 */
function Lift({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const [skipped, setSkipped] = useState(false);
  const gate = useRef<HTMLSpanElement>(null);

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
    // A page that was hidden half way comes back open, never half open.
    document.addEventListener("visibilitychange", () => { if (document.hidden) skip(); }, listen);
    return () => { window.clearTimeout(done); over.abort(); };
  }, [opening]);

  return (
    <span ref={gate} data-opening={opening || undefined} data-skip={skipped || undefined} data-guest={guest ? "" : undefined} data-long={longNames(invitation) || undefined} className="ds-gate" style={themeVars(template.theme)}>
      <span aria-hidden className="ds-seam" />
      <Plaque invitation={invitation} template={template} ask={<Ask />} greeting={guest && <span className="ds-tag"><CoverGreeting guest={guest} accent="#7A5A22" /></span>} />
      <Lintel />
    </span>
  );
}

/** The leaves run into the walls to both sides (`.ds-leaf[data-opening]`). */
export const decoSoireeDoors: DoorsSpec = { opening: OPENING, panelBg: () => "transparent", Panel: Leaf, Content: Lift };
