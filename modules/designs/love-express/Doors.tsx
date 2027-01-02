"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState, type ComponentProps } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/lib/i18n";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import { skipOpening } from "@/modules/guest/lib/skip-opening";
import type { DoorsSpec } from "../types";
import { playEffects } from "./effects";
import { BellIcon } from "./icons";
import { ART, themeVars } from "./palette";
import { longNames } from "./text";
import { Door, Ticket, Watch } from "./Ticket";
import "./scene.css";
import "./opening.css";

/** Seconds from the tap; at `total` the page is the guest's. The doors slide by themselves in opening.css (1.9–3 s), where a busy page can't hold them up; the shell's own slide (`start` to `end`) comes after that, out of sight. The time line in opening.css, the train's start (Journey.tsx) and the first scene's arrival (motion.css) follow it: change them together. */
const OPENING = { start: 3.1, end: 3.2, total: 3.3 };
/** When the die meets the paper, when the jaws let go, and when the train moves off. */
const PUNCH = { punch: 1.26, release: 1.39, whistle: 2.1 };

/** Somebody who taps several times in a row only means to open it: just after a skip, a tap presses nothing that lies behind. */
function swallowTaps(ms: number) {
  const over = new AbortController();
  window.addEventListener("click", (e) => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal: over.signal });
  window.setTimeout(() => over.abort(), ms);
}

/** "Mechanical sounds", beside the opening button and not inside it: off until the guest turns them on. Its click stops here: React hands it on to the big button that owns the portal, and the doors would open. */
function SoundSwitch({ on, change }: { on: boolean; change: (on: boolean) => void }) {
  const km = useLanguage().lang === "km";
  return (
    <button type="button" aria-pressed={on} onClick={(e) => { e.stopPropagation(); change(!on); }} className="lx-sound">
      <BellIcon size={18} on={on} />
      <span lang={km ? "km" : "en"} className="lang-both">{km ? `សំឡេងបែបផែន៖ ${on ? "បើក" : "បិទ"}` : `Sound effects: ${on ? "on" : "off"}`}</span>
    </button>
  );
}

/**
 * "Punched": two carriage doors and the couple's ticket in its clip, a pocket watch ticking beside it. A tap brings
 * the watch up close; it falls away, and the conductor's hand comes in and punches the ticket, a real hole with the
 * door behind it. The ticket slips down into its slot, the doors slide apart, and the land begins to go by.
 * Another tap or key ends it at once. Nothing here waits for a picture or a sound.
 */
function Punched({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const [skipped, setSkipped] = useState(false), [sound, setSound] = useState(false), [ground, setGround] = useState<Element | null>(null);
  const gate = useRef<HTMLSpanElement>(null), wanted = useRef(false);

  // The switch can't stand inside the big button, so it is put beside it.
  useEffect(() => { const id = requestAnimationFrame(() => setGround(gate.current?.closest("button")?.parentElement ?? null)); return () => cancelAnimationFrame(id); }, []);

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
    const silence = wanted.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? playEffects(PUNCH) : undefined;
    let done = 0;
    const skip = () => {
      if (done) return;
      silence?.();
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
    <span ref={gate} data-opening={opening || undefined} data-skip={skipped || undefined} data-guest={guest ? "" : undefined} data-long={longNames(invitation) || undefined} className="lx-gate" style={themeVars(template.theme)}>
      <Ticket
        invitation={invitation}
        template={template}
        under={<span aria-hidden className="lx-punch lx-punch-under"><span><img src={ART.punch.back} alt="" /><img src={ART.punch.backShut} alt="" /></span></span>}
        over={<><i aria-hidden className="lx-disc" /><span aria-hidden className="lx-punch"><span><img src={ART.punch.open} alt="" /><img src={ART.punch.half} alt="" /><img src={ART.punch.shut} alt="" /></span></span></>}
        greeting={guest && <span className="lx-tag"><CoverGreeting guest={guest} accent={template.theme.fg} /></span>}
      />
      <Watch />
      {opening && <span className="lx-skip"><span lang="km">ចុចម្តងទៀតដើម្បីរំលង</span><span lang="en">Tap again to skip</span></span>}
      {ground && !opening && createPortal(<SoundSwitch on={sound} change={(on) => { wanted.current = on; setSound(on); }} />, ground)}
    </span>
  );
}

/** The doors run along their rail to both sides (`.lx-door[data-opening]`). */
export const loveExpressDoors: DoorsSpec = {
  opening: OPENING,
  panelBg: () => "transparent",
  Panel: Door,
  Content: Punched,
};
