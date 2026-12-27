"use client";

import { cn } from "@/lib/cn";
import { RumdulCorner, RumdulSprig } from "./flora";
import { KbachRosette } from "./kbach";
import { useScene } from "./scene";
import "./scene.css";

/**
 * Gilded Card's moving parts. Each one only says where on the screen it starts and
 * finishes; ./scene keeps its progress and ./scene.css draws it, the same way down and up.
 */

/** Comes up a little and clears as it enters the screen. */
export function GildedRise({ children, className, lang, style }: { children: React.ReactNode; className?: string; lang?: string; style?: React.CSSProperties }) {
  const ref = useScene();
  return <div ref={ref} lang={lang} className={cn("gc-rise", className)} style={style}><div className="[display:inherit] [flex-direction:inherit] [align-items:inherit] [justify-content:inherit] [gap:inherit]">{children}</div></div>;
}

/** The rumdul sprig over a title: it opens out from its middle. */
export function GildedSprig({ width = 150, className }: { width?: number; className?: string }) {
  const ref = useScene();
  return <div ref={ref} aria-hidden className={cn("gc-open", className)}><RumdulSprig width={width} /></div>;
}

/** Two foil lines coming in from the edges to meet at a diamond. `card`: joined by the card itself as it settles into the light. */
export function GildedJoin({ className, card }: { className?: string; card?: boolean }) {
  const ref = useScene<HTMLSpanElement>({ from: [0, 0.94], to: [0, 0.68] });
  return <span ref={ref} aria-hidden data-card={card ? "" : undefined} className={cn("gc-join", className)}><i /><b /><i /></span>;
}

/**
 * A sheet of the invitation: ivory cotton with a deckled edge. It rises from the cloth leaning
 * back, in the shade; stands parallel to the screen, catches one warm reflection, its lines
 * join under the title, and from then on it is ordinary page. Down its sides the printed
 * double rule turns to gold as far as the guest has read.
 */
export function GildedSheet({ children, corner = true }: { children: React.ReactNode; corner?: boolean }) {
  const ref = useScene({ from: [0, 1], to: [0, 0.22], name: "--card", flat: 0.6 });
  const read = useScene<HTMLSpanElement>({ from: [0, 0.7], to: [1, 0.7] });
  const foot = useScene<HTMLSpanElement>({ from: [0, 1], to: [0, 0.72] });
  return (
    <div ref={ref} className="gc-sheet">
      <div className="gc-sheet-body">
        <span aria-hidden className="gc-sheet-cast" />
        <span aria-hidden className="gc-paper" />
        <span aria-hidden className="gc-sheet-warm" />
        <span ref={read} aria-hidden className="gc-rule"><i className="t" /><i className="t" /><i className="s" /><i className="s" /><i className="s" /><i className="s" /><i className="f" /><i className="f" /><span /></span>
        {corner && <span aria-hidden className="gc-corner h-[126px] w-[121px]" data-at="top"><RumdulCorner size={121} className="top-0 left-0" /></span>}
        <span ref={foot} aria-hidden className="gc-corner h-[126px] w-[121px]" data-at="foot"><RumdulCorner size={121} className="top-0 left-0" /></span>
        <div className="gc-inner">{children}</div>
        <span aria-hidden className="gc-sheet-shade" />
      </div>
    </div>
  );
}

/** The date between two ruled lines: month, day, year. The rules draw out as it comes up. */
export function GildedBand({ children, className }: { children: React.ReactNode[]; className?: string }) {
  const ref = useScene({ from: [0, 0.94], to: [0, 0.66] });
  return (
    <div ref={ref} className={cn("gc-band", className)}>
      <i aria-hidden /><i aria-hidden />
      {children.map((child, i) => (
        <div key={i} className={cn("flex min-w-0 flex-col items-center justify-center gap-1 px-1.5 py-4", i === 1 && "border-x border-[#B08D3C]/60")}>{child}</div>
      ))}
    </div>
  );
}

/**
 * The day of the month, settling between the rules while the day before slips away above it in
 * faint gold. The day itself is always the real one, and always there to read.
 */
export function GildedDayReel({ km, en, before, kmClassName, enClassName }: { km: string; en: string; before?: { km: string; en: string }; kmClassName: string; enClassName: string }) {
  return (
    <>
      <span lang="km" className={cn("gc-day", kmClassName)}><b>{km}</b>{before && <i aria-hidden>{before.km}</i>}</span>
      <span lang="en" className={cn("gc-day", enClassName)}><b>{en}</b>{before && <i aria-hidden>{before.en}</i>}</span>
    </>
  );
}

/**
 * The final impression: the card's two rules gather round a gold rosette while the couple's
 * initials are pressed into the paper at its heart. `initials` is empty without English names:
 * the rosette then stands alone.
 */
export function GildedSeal({ initials }: { initials: string }) {
  const ref = useScene({ from: [0, 0.95], to: [1, 0.86] });
  return (
    <div ref={ref} aria-hidden className="gc-seal">
      <span className="gc-seal-ring" />
      <span className="gc-seal-press">
        <KbachRosette size={142} className="relative size-full" />
        {initials && <span className="gc-seal-paper font-serif italic"><span data-text={initials}>{initials}</span></span>}
      </span>
      <span className="gc-seal-light" />
    </div>
  );
}
