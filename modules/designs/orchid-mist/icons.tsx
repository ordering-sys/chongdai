/* eslint-disable @next/next/no-img-element -- the pressed orchid on the music button */
import type { ComponentType, ReactNode } from "react";
import { ART } from "./palette";

/**
 * Orchid Mist's own line icons, drawn like pressed stems: one fine stroke with
 * round ends, open curves, and a small filled leaf as the recurring mark. All
 * decorative (aria-hidden): the button or link holding one carries the name.
 * Ceremony icons are plain objects, never figures or sacred images.
 */
function Icon({ size = 20, children, strokeWidth = 1.35 }: { size?: number; children: ReactNode; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

type P = { size?: number };
/** The recurring mark: a small filled leaf growing from (x, y) towards `turn` degrees. */
const Leaf = ({ x, y, turn = 0, s = 1 }: { x: number; y: number; turn?: number; s?: number }) => (
  <path d="M0 0C1.1-1.3 3.2-1.5 4.6 0 3.2 1.5 1.1 1.3 0 0Z" transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} fill="currentColor" stroke="none" />
);

/** RSVP: an open book with a stem as its bookmark. */
export const OmBookIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 7c-2.2-1.6-5-2-8.2-1.6v12.4c3.2-.4 6 0 8.2 1.6 2.2-1.6 5-2 8.2-1.6V5.4C17 5 14.2 5.4 12 7z" />
    <path d="M12 7v12.4" />
    <Leaf x={14.5} y={12.4} turn={-32} />
  </Icon>
);

/** Gift: a wrapped box tied with a stem and two leaves. */
export const OmGiftIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4.5 11.5h15v8h-15zM12 11.5v8" />
    <path d="M4.5 11.5c2-1.2 13-1.2 15 0" />
    <path d="M12 10.5V7.5" />
    <Leaf x={12} y={8.5} turn={-38} s={1.25} />
    <Leaf x={12} y={8.5} turn={-142} s={1.25} />
  </Icon>
);

export const OmCalendarIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4 6.5h16v13H4zM4 10.5h16M8.5 4v4M15.5 4v4" />
    <path d="M12 17.5v-4" />
    <Leaf x={12} y={15.5} turn={-40} s={0.8} />
    <Leaf x={12} y={16} turn={-140} s={0.8} />
  </Icon>
);

export const OmClockIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="12" cy="12.5" r="7.5" />
    <path d="M12 8.5v4l2.6 1.8" />
    <Leaf x={12} y={5} turn={-32} s={0.9} />
  </Icon>
);

export const OmPinIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 21s-6-5.4-6-10.4a6 6 0 0 1 12 0C18 15.6 12 21 12 21z" />
    <path d="M12 13.2V9.5" />
    <Leaf x={12} y={11.5} turn={-40} s={0.7} />
    <Leaf x={12} y={11.8} turn={-140} s={0.7} />
  </Icon>
);

/** Directions: a garden path curving up to its end. */
export const OmPathIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M6 20.5c0-5 11-4 11-9.5 0-3.5-3-4.5-5-4.5" />
    <path d="M14.2 4l-2.5 2.5L14.2 9" />
    <circle cx="6" cy="20.5" r=".6" fill="currentColor" />
    <Leaf x={9.5} y={15.8} turn={-120} s={0.9} />
  </Icon>
);

export const OmCloseIcon = ({ size = 18 }: P) => (
  <Icon size={size} strokeWidth={1.5}><path d="M6.5 6.5c3 3.5 7 7.5 11 11M17.5 6.5c-3.5 3-7.5 7-11 11" /></Icon>
);

export const OmChevronIcon = ({ size = 22, dir }: P & { dir: "left" | "right" }) => (
  <Icon size={size} strokeWidth={1.5}><path d={dir === "left" ? "M14.5 5.5c-1.5 2.5-3.5 4.7-5.5 6.5 2 1.8 4 4 5.5 6.5" : "M9.5 5.5c1.5 2.5 3.5 4.7 5.5 6.5-2 1.8-4 4-5.5 6.5"} /></Icon>
);

export const OmExpandIcon = ({ size = 16 }: P) => (
  <Icon size={size}><path d="M13.5 5h5.5v5.5M19 5l-6 6M10.5 19H5v-5.5M5 19l6-6" /></Icon>
);

export const OmPlayIcon = ({ size = 20 }: P) => (
  <Icon size={size}><path d="M8.5 5.5c4 1.7 7 3.9 9.5 6.5-2.5 2.6-5.5 4.8-9.5 6.5z" fill="currentColor" /></Icon>
);

export const OmPauseIcon = ({ size = 20 }: P) => (
  <Icon size={size} strokeWidth={2}><path d="M9 6v12M15 6v12" /></Icon>
);

/**
 * The music medallion's mark: a real orchid pressed under glass (the glass is
 * Controls.css). Playing: the flower is in colour and light breathes round it.
 * Off: the flower fades and a small struck-out note says so.
 */
export function OmMusicMark({ playing }: { playing: boolean }) {
  return (
    <span aria-hidden className="relative flex size-full items-center justify-center">
      <img src={ART.bloom} alt="" className={playing ? "w-[27px]" : "w-[27px] opacity-55 saturate-50"} />
      <span className="absolute -right-0.5 -bottom-0.5 flex size-[18px] items-center justify-center rounded-full bg-[#365B46] text-white">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 17V6l7-1.5v3" />
          <circle cx="7.5" cy="17" r="2.5" fill="currentColor" stroke="none" />
          {!playing && <path d="M4 4l16 16" />}
        </svg>
      </span>
      {playing && <span className="om-music-arcs absolute inset-[1px] rounded-full border border-[#4E715D]" />}
    </span>
  );
}

/* ----- Ceremonies ------------------------------------------------------- */

/** Procession and gifts: a basket with leaves over its rim. */
const BasketIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4.5 11.5h15l-1.7 8H6.2z" />
    <path d="M7 11.5C7 7 9.2 4.5 12 4.5s5 2.5 5 7" />
    <path d="M8 15.5h8" />
    <Leaf x={9} y={11} turn={-70} s={0.9} />
    <Leaf x={13.5} y={11} turn={-50} s={0.9} />
  </Icon>
);

const RingsIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="9" cy="14.5" r="4.8" />
    <circle cx="15" cy="13" r="4.8" />
    <Leaf x={15} y={8.2} turn={-52} s={0.9} />
    <Leaf x={15} y={8.2} turn={-128} s={0.9} />
  </Icon>
);

/** Wrist-tying: a loop of thread with its bow. */
const ThreadIcon = ({ size }: P) => (
  <Icon size={size}>
    <ellipse cx="12" cy="9.5" rx="7" ry="4.2" />
    <path d="M12 13.7c-1.8 1.5-2.6 3.6-2.2 6M12 13.7c1.8 1.5 2.6 3.6 2.2 6" />
    <Leaf x={12} y={13.7} turn={18} s={0.85} />
    <Leaf x={12} y={13.7} turn={162} s={0.85} />
  </Icon>
);

/** A blessing: a flower offering floating in a bowl. */
const BlessingIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4 13h16c-.5 4-3.6 6.5-8 6.5S4.5 17 4 13z" />
    <path d="M12 13c-2.5-2-2.5-5 0-7.5 2.5 2.5 2.5 5.5 0 7.5z" />
    <path d="M9.8 10.3C8.3 9.6 6.9 9.7 5.6 10.5c.8 1.4 1.9 2.2 3.4 2.5M14.2 10.3c1.5-.7 2.9-.6 4.2.2-.8 1.4-1.9 2.2-3.4 2.5" />
  </Icon>
);

const ScissorsIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="7.5" cy="17.5" r="2.5" />
    <circle cx="16.5" cy="17.5" r="2.5" />
    <path d="M9 15.5L16 4.5M15 15.5L8 4.5" />
  </Icon>
);

/** Dinner: a plate with a leaf on it, between fork and knife. */
const DinnerIcon = ({ size }: P) => (
  <Icon size={size}>
    <circle cx="12" cy="12.5" r="5.5" />
    <path d="M3.5 5v4M3.5 9v10.5M20.5 19.5V5c-1.5 1.5-1.8 5-1.3 8h1.3" />
    <Leaf x={10} y={13.8} turn={-34} s={1} />
  </Icon>
);

const SongIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M9 17V7l9-2.5v10" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="16" cy="14.5" r="2" />
    <Leaf x={9} y={12} turn={-20} s={0.9} />
  </Icon>
);

const CameraIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4 8.5h3.5L9 6.2h6l1.5 2.3H20v10H4z" />
    <circle cx="12" cy="13.3" r="3.3" />
    <Leaf x={10.7} y={14.3} turn={-36} s={0.6} />
  </Icon>
);

/** Welcome: the garden gate standing open. */
const GateIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4 20V6M20 20V6" />
    <path d="M4 9c3-.4 5-1.6 6.5-3.5V18.5L4 17M20 9c-3-.4-5-1.6-6.5-3.5V18.5L20 17" />
    <path d="M7.3 8.2v9.6M16.7 8.2v9.6" />
  </Icon>
);

/** A moth orchid, the design's flower: the fallback. */
const OrchidIcon = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 10.5c-2.4-1.7-2.4-5 0-7 2.4 2 2.4 5.3 0 7z" />
    <path d="M11 11C8.5 7.8 4.2 8 3 11.5c1.8 2.9 6 3 8 .5M13 11c2.5-3.2 6.8-3 8 .5-1.8 2.9-6 3-8 .5" />
    <path d="M10.8 13.2c-2.3 1-3.3 3.4-2.6 6 2.3-.7 3.6-2.6 3.8-5M13.2 13.2c2.3 1 3.3 3.4 2.6 6-2.3-.7-3.6-2.6-3.8-5" />
    <circle cx="12" cy="12.3" r="1.1" fill="currentColor" stroke="none" />
  </Icon>
);

type IconC = ComponentType<P>;
/** Keywords in the host's own titles (English and Khmer) → the icon for that part of the day. */
const RULES: [RegExp, IconC][] = [
  [/\bhair|កាត់សក់/i, ScissorsIcon],
  [/wrist|\btying|thread|ចងដៃ|សំពះផ្ទឹម/i, ThreadIcon],
  [/\bmonks?\b|bless|\bpray|chant|សូត្រ|ព្រះសង្ឃ|ចម្រើនព្រះបរិត្ត/i, BlessingIcon],
  [/\brings?\b|engage|ចិញ្ចៀន|ភ្ជាប់ពាក្យ/i, RingsIcon],
  [/proces|gift|tray|dowry|ហែ|ជំនូន|ស្លា|ជូនខាន់|ចូលរោង/i, BasketIcon],
  [/dinner|lunch|reception|banquet|meal|feast|ពិសា|អាហារ|ជប់លៀង|លៀង/i, DinnerIcon],
  [/danc|music|band|song|រាំ|តន្ត្រី|ចម្រៀង/i, SongIcon],
  [/photo|picture|ថតរូប|រូបថត/i, CameraIcon],
  [/welcome|guest|arriv|ទទួល|ស្វាគមន៍|ភ្ញៀវ/i, GateIcon],
];

/** The icon for one schedule item, from its titles; the orchid when nothing matches. */
export function ceremonyIcon(titleEn: string, titleKm: string): IconC {
  const text = `${titleEn} ${titleKm}`;
  return RULES.find(([re]) => re.test(text))?.[1] ?? OrchidIcon;
}
