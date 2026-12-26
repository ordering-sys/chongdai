"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { GuestBarProps } from "../types";
import "./Bar.css";
import "./Controls.css";
import { BowIcon, GiftIcon, KiteIcon, PaperIcon, PinIcon, PrintsIcon, ReplyIcon } from "./icons";

/** The parts of the page the bar goes to (`to`: a place inside the part). One this invitation doesn't have (no programme, no photos) gets no tab. */
const PLACES: { id: string; to?: string; km: string; en: string; Icon: typeof KiteIcon }[] = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: KiteIcon },
  { id: "kk-schedule", km: "កម្មវិធី", en: "Schedule", Icon: PaperIcon },
  { id: "kk-gallery", to: "kk-photos", km: "រូបភាព", en: "Photos", Icon: PrintsIcon },
  { id: "kk-venue", km: "ទីតាំង", en: "Venue", Icon: PinIcon },
];
/** The last part: from its top down, the mark rests over the reply button. */
const REPLY = "kk-reply";
/** The reply button's width, where a tab is 1. */
const REPLY_WIDTH = 1.22;

/**
 * Which part the guest is reading: the last one whose top has passed the upper third of the
 * screen. A tapped tab is it at once, and stays it while the page travels past the others,
 * until the page rests or the guest scrolls by hand.
 */
function useReading() {
  const [here, setHere] = useState(PLACES[0].id);
  const [present, setPresent] = useState<string[] | null>(null);
  const [tapped, setTapped] = useState<string | null>(null);

  useEffect(() => {
    const parts = [...PLACES.map((p) => p.id), REPLY].flatMap((id) => document.getElementById(id) ?? []);
    const look = () => setHere(parts.findLast((part) => part.getBoundingClientRect().top < window.innerHeight / 3)?.id ?? PLACES[0].id);
    const first = requestAnimationFrame(() => { setPresent(parts.map((part) => part.id)); look(); });
    const over = new AbortController();
    window.addEventListener("scroll", look, { passive: true, signal: over.signal });
    window.addEventListener("resize", look, { signal: over.signal });
    return () => { cancelAnimationFrame(first); over.abort(); };
  }, []);

  useEffect(() => {
    if (!tapped) return;
    const over = new AbortController();
    const rest = () => setTapped(null);
    // Time for the page to set off, then for it to come to rest.
    let timer = window.setTimeout(rest, 400);
    window.addEventListener("scroll", () => { window.clearTimeout(timer); timer = window.setTimeout(rest, 160); }, { passive: true, signal: over.signal });
    for (const byHand of ["wheel", "touchmove"]) window.addEventListener(byHand, rest, { passive: true, signal: over.signal });
    return () => { window.clearTimeout(timer); over.abort(); };
  }, [tapped]);

  return { places: present ? PLACES.filter((p) => present.includes(p.id)) : PLACES, here: tapped ?? here, tap: setTapped };
}

/** Phones tint the browser's own bar: here it carries on the bar's own white paper, not the app's maroon. */
function usePaperBrowserBar() {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) return;
    const before = meta.content;
    meta.content = "#FBFAF6";
    return () => { meta.content = before; };
  }, []);
}

/**
 * Khmer Kite's bar: white paper with ink labels, hung from a thin strip of bamboo. A
 * red cotton tie goes along that strip to the part being read. The reply is the one filled button; it and the gift
 * open their sheets. Its height is `--step` in scene.css.
 */
export function KhmerKiteBar({ onRsvp, onGift }: GuestBarProps) {
  const { places, here, tap } = useReading();
  usePaperBrowserBar();
  const tabs = places.length + (onGift ? 1 : 0);
  const at = here === REPLY ? tabs + (REPLY_WIDTH - 1) / 2 : Math.max(0, places.findIndex((p) => p.id === here));

  return (
    <nav aria-label="ម៉ឺនុយ · Menu" className="kk-menu" style={{ gridTemplateColumns: `repeat(${tabs}, minmax(0, 1fr)) minmax(0, ${REPLY_WIDTH}fr)`, "--shares": tabs + REPLY_WIDTH, "--at": at } as CSSProperties}>
      <span aria-hidden className="kk-menu-mark"><i /></span>
      {places.map(({ id, to = id, km, en, Icon }) => (
        <a key={id} href={`#${to}`} aria-current={here === id ? "location" : undefined} onClick={(e) => { if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) tap(id); }} className="kk-tab">
          <Icon size={24} />
          <span lang="km">{km}</span>
          <span lang="en">{en}</span>
        </a>
      ))}
      {onGift && (
        <button type="button" onClick={onGift} className="kk-tab">
          <GiftIcon size={24} />
          <span lang="km">ចំណងដៃ</span>
          <span lang="en">Gift</span>
        </button>
      )}
      <button type="button" onClick={onRsvp} className="kk-tab kk-tab-reply">
        <ReplyIcon size={24} />
        <span lang="km">ឆ្លើយតប</span>
        <span lang="en">RSVP</span>
      </button>
    </nav>
  );
}

/** What a tap will do: pause while the song is heard, play while it is not (also when the browser refused to start it). */
export function KhmerKiteMusicIcon({ playing }: { playing: boolean }) {
  return <BowIcon playing={playing} />;
}
