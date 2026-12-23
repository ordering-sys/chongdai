/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { toKhmerNumerals } from "@/lib/khmer";
import { ART, PL, initials, type Names } from "./palette";
import "./theme.css";

/** The recurring line: one pull of French-blue ink along a ruler, a little thicker where the nib rested. */
export function InkRule({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 200 6" preserveAspectRatio="none" className={cn("block h-1.5 w-full", className)} style={style}>
      <path d="M1 3.2C1.6 2 4 2.1 8 2.3 60 2 140 2.6 192 2.2c4-.1 6.6.3 7 .9-.6.8-3.6.7-7 .7C140 4 60 3.6 8 3.9 3.8 4.1 1.4 4.2 1 3.2Z" fill={PL.french} />
    </svg>
  );
}

/** Two numerals-only copies of a short date: ១៣ · ១២ · ២០២៦ and 13 · 12 · 2026. */
export function ShortDate({ date }: { date: string }) {
  const s = date.split("-").reverse().join(" · ");
  return (
    <>
      <span lang="km" className="block leading-[1.7]">{toKhmerNumerals(s)}</span>
      <span lang="en" className="block leading-[1.7]">{s}</span>
    </>
  );
}

/**
 * The couple's own stamp: engraved Paris roofs behind a hydrangea, and under
 * them their initials and the year as live text. Not a real issue of any post
 * office, so it carries no country and no value.
 */
export function WeddingStamp({ names, date, className, style }: { names: Names; date: string; className?: string; style?: CSSProperties }) {
  const pair = initials(names);
  const year = date.slice(0, 4);
  return (
    <span aria-hidden className={cn("relative block aspect-[600/744] [container-type:inline-size]", className)} style={style}>
      <img src={ART.stamp} alt="" className="absolute inset-0 size-full drop-shadow-[0_1px_1.5px_rgba(32,54,76,0.35)]" />
      <span className="absolute inset-x-[9%] top-[82.6%] flex h-[12%] items-center justify-between gap-1 px-[2%] font-serif leading-none" style={{ color: PL.deep }}>
        {pair ? (
          <span lang="en" className="lang-both shrink-0 text-[11cqw] whitespace-nowrap">{pair[0]}<span className="text-[0.7em] italic"> &amp; </span>{pair[1]}</span>
        ) : (
          <img src={ART.floret} alt="" className="h-[12cqw] w-auto" />
        )}
        {/* One line high: where a preview shows both languages, only the first year fits and shows. */}
        {year && (
          <span className="flex h-[1.5em] flex-wrap justify-end gap-x-[40cqw] overflow-hidden text-[9cqw] leading-[1.5] lining-nums">
            <span lang="km" className="font-khmer">{toKhmerNumerals(year)}</span>
            <span lang="en">{year}</span>
          </span>
        )}
      </span>
    </span>
  );
}

/**
 * A cancellation: two rings with the couple round the top and the occasion round
 * the bottom (English only: Khmer clusters can't follow a curve), and whatever
 * the ring holds in the middle. `id` must be unique on the page.
 */
export function Postmark({ id, names, type, children, className, style }: { id: string; names: Names; type: EventType; children: ReactNode; className?: string; style?: CSSProperties }) {
  const top = `${names.groomEn} & ${names.brideEn}`.toUpperCase();
  const latin = initials(names);
  return (
    <span className={cn("relative block aspect-square", className)} style={{ color: PL.french, ...style }}>
      <svg aria-hidden viewBox="0 0 200 200" fill="none" stroke="currentColor" className="pl-inked absolute inset-0 size-full overflow-visible">
        <circle cx="100" cy="100" r="96" strokeWidth="2.6" />
        <circle cx="100" cy="100" r="91.5" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="73" strokeWidth="1.2" />
        <path id={`${id}-t`} d="M22.5 100a77.5 77.5 0 0 1 155 0" stroke="none" />
        <path id={`${id}-b`} d="M13 100a87 87 0 0 0 174 0" stroke="none" />
        {latin && (
          <g lang="en" fill="currentColor" stroke="none" textAnchor="middle" className="font-serif" fontWeight="700">
            <text fontSize={Math.min(11.5, 205 / (top.length * 0.86))} letterSpacing="1.4"><textPath href={`#${id}-t`} startOffset="50%">{top}</textPath></text>
            <text fontSize="10" letterSpacing="2.4"><textPath href={`#${id}-b`} startOffset="50%">{eventType(type).en.toUpperCase()}</textPath></text>
          </g>
        )}
        {/* The Khmer mark has a ring of points where the English one has its lettering. */}
        <circle lang="km" cx="100" cy="100" r="82" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 8.486" />
        <g fill="currentColor" stroke="none"><circle cx="17" cy="106" r="2" /><circle cx="183" cy="106" r="2" /></g>
      </svg>
      <span className="absolute inset-[15%] flex flex-col items-center justify-center text-center">{children}</span>
    </span>
  );
}

/** The wavy bars a cancelling machine drags across the stamp. */
export function CancelWaves({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 60" preserveAspectRatio="none" fill="none" stroke={PL.french} strokeWidth="2.1" className={cn("pl-inked block", className)}>
      {[6, 18, 30, 42, 54].map((y) => <path key={y} d={`M0 ${y}q12.5-7 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0`} />)}
    </svg>
  );
}

/** A photographic print with a white, scalloped edge and the letter's blue line inside it. */
export function PrintFrame({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={cn("pl-print relative block", className)} style={style}>
      <span className="pl-print-line relative block size-full">{children}</span>
    </span>
  );
}

/** A sheet of cotton letter paper with torn edges, as tall as what is written on it. */
export function LetterPaper({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("pl-paper relative", className)} style={{ color: PL.ink }}>{children}</div>;
}
