"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { GuestBarProps } from "../types";
import "./Bar.css";
import "./Controls.css";
import { FrameIcon, GalleryIcon, GiftIcon, PauseIcon, PinIcon, PlayIcon, PrismIcon, ReplyIcon } from "./icons";
import { CP } from "./palette";

/** The parts of the page the bar goes to. A part this invitation doesn't have (no programme, no photos) gets no tab. */
const PLACES = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: FrameIcon },
  { id: "cp-schedule", km: "កម្មវិធី", en: "Schedule", Icon: PrismIcon },
  { id: "cp-gallery", km: "រូបភាព", en: "Photos", Icon: GalleryIcon },
  { id: "cp-venue", km: "ទីតាំង", en: "Venue", Icon: PinIcon },
];
/** From here down the mark rests over the reply button. */
const REPLY = "cp-reply";
/** The reply tab's width, where every other tab is 1. */
const REPLY_WIDTH = 1.2;

/**
 * Where the guest is: the last of `PLACES` (or the reply) whose top has passed the
 * upper third of the screen. After a tap it is the chosen place at once, and stays so
 * while the page travels past the others, until it stops or the guest takes over.
 */
function usePlace() {
  const [places, setPlaces] = useState(PLACES);
  const [seen, setSeen] = useState(PLACES[0].id);
  const [chosen, setChosen] = useState<string | null>(null);

  useEffect(() => {
    const found = [...PLACES.map((p) => p.id), REPLY].flatMap((id) => document.getElementById(id) ?? []);
    const update = () => setSeen(found.findLast((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.34)?.id ?? PLACES[0].id);
    const frame = requestAnimationFrame(() => {
      setPlaces(PLACES.filter((p) => found.some((el) => el.id === p.id)));
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!chosen) return;
    const release = () => setChosen(null);
    let timer = window.setTimeout(release, 400);
    const onScroll = () => { window.clearTimeout(timer); timer = window.setTimeout(release, 160); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
    };
  }, [chosen]);

  return { places, here: chosen ?? seen, choose: setChosen };
}

/** Phones tint the browser's own bar with this colour; on this page it is the hall's slate, not the app's maroon. */
function useSlateBrowserBar() {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) return;
    const before = meta.content;
    meta.content = CP.slate;
    return () => { meta.content = before; };
  }, []);
}

/**
 * Crystal Palace's tab bar: slate with a silver edge. One cut stone slides along the
 * edge to the part of the page the guest is reading. The reply is the one filled
 * button; it and the gift open their sheets.
 */
export function CrystalPalaceBar({ onRsvp, onGift }: GuestBarProps) {
  const { places, here, choose } = usePlace();
  useSlateBrowserBar();
  const plain = places.length + (onGift ? 1 : 0);
  const at = here === REPLY ? plain + (REPLY_WIDTH - 1) / 2 : Math.max(0, places.findIndex((p) => p.id === here));

  return (
    <nav aria-label="ម៉ឺនុយ · Menu" className="cp-bar" style={{ gridTemplateColumns: `repeat(${plain}, minmax(0, 1fr)) minmax(0, ${REPLY_WIDTH}fr)`, "--tabs": plain, "--reply": REPLY_WIDTH, "--at": at } as CSSProperties}>
      <span aria-hidden className="cp-bar-mark"><span /></span>
      {places.map(({ id, km, en, Icon }) => (
        <a key={id} href={`#${id}`} aria-current={here === id ? "location" : undefined} onClick={(e) => { if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) choose(id); }} className="cp-tab">
          <Icon size={23} />
          <span lang="km">{km}</span>
          <span lang="en">{en}</span>
        </a>
      ))}
      {onGift && (
        <button type="button" onClick={onGift} className="cp-tab">
          <GiftIcon size={23} />
          <span lang="km">ចំណងដៃ</span>
          <span lang="en">Gift</span>
        </button>
      )}
      <button type="button" onClick={onRsvp} className="cp-tab cp-tab-reply">
        <ReplyIcon size={23} />
        <span lang="km">ឆ្លើយតប</span>
        <span lang="en">RSVP</span>
      </button>
    </nav>
  );
}

/** What a tap will do: pause while the song is heard, play while it is not (also when the browser refused to start it). */
export function CrystalPalaceMusicIcon({ playing }: { playing: boolean }) {
  return playing ? <PauseIcon size={19} /> : <PlayIcon size={19} />;
}
