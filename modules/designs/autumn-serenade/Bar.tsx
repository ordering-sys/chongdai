"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { GuestBarProps } from "../types";
import "./Bar.css";
import "./Controls.css";
import { Leaf } from "./art";
import { BookIcon, GiftIcon, KeysIcon, PinIcon, PortraitIcon, ProgrammeIcon, ReplyIcon } from "./icons";
import { AS } from "./palette";

/** The parts of the page the bar goes to. A part this invitation doesn't have (no programme, no photos) gets no tab. */
const PLACES = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: PortraitIcon },
  { id: "as-schedule", km: "កម្មវិធី", en: "Schedule", Icon: ProgrammeIcon },
  { id: "as-gallery", km: "រូបភាព", en: "Photos", Icon: BookIcon },
  { id: "as-venue", km: "ទីតាំង", en: "Venue", Icon: PinIcon },
];
/** From here down the mark rests over the reply button. */
const REPLY = "as-reply";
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

/** Phones tint the browser's own bar with this colour; on this page it is walnut, not the app's maroon. */
function useWalnutBrowserBar() {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) return;
    const before = meta.content;
    meta.content = AS.walnut;
    return () => { meta.content = before; };
  }, []);
}

/**
 * Autumn Serenade's bar: walnut under a brass rule. A small golden leaf lies on the
 * rule over the part of the page the guest is reading. The reply is the one filled
 * button, an ivory key; it and the gift open their sheets.
 */
export function AutumnSerenadeBar({ onRsvp, onGift }: GuestBarProps) {
  const { places, here, choose } = usePlace();
  useWalnutBrowserBar();
  const plain = places.length + (onGift ? 1 : 0);
  const at = here === REPLY ? plain + (REPLY_WIDTH - 1) / 2 : Math.max(0, places.findIndex((p) => p.id === here));

  return (
    <nav aria-label="ម៉ឺនុយ · Menu" className="as-menu" style={{ gridTemplateColumns: `repeat(${plain}, minmax(0, 1fr)) minmax(0, ${REPLY_WIDTH}fr)`, "--tabs": plain, "--reply": REPLY_WIDTH, "--at": at } as CSSProperties}>
      <span aria-hidden className="as-menu-mark"><Leaf kind="gold" lazy={false} className="as-menu-leaf" /></span>
      {places.map(({ id, km, en, Icon }) => (
        <a key={id} href={`#${id}`} aria-current={here === id ? "location" : undefined} onClick={(e) => { if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) choose(id); }} className="as-tab">
          <Icon size={23} />
          <span lang="km">{km}</span>
          <span lang="en">{en}</span>
        </a>
      ))}
      {onGift && (
        <button type="button" onClick={onGift} className="as-tab">
          <GiftIcon size={23} />
          <span lang="km">ចំណងដៃ</span>
          <span lang="en">Gift</span>
        </button>
      )}
      <button type="button" onClick={onRsvp} className="as-tab as-tab-reply">
        <ReplyIcon size={22} />
        <span lang="km">ឆ្លើយតប</span>
        <span lang="en">RSVP</span>
      </button>
    </nav>
  );
}

/** What a tap will do: pause while the song is heard, play while it is not (also when the browser refused to start it). */
export function AutumnSerenadeMusicIcon({ playing }: { playing: boolean }) {
  return <KeysIcon playing={playing} />;
}
