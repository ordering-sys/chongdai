"use client";
/* eslint-disable @next/next/no-img-element -- static design art and the host's photo, sized by CSS */

import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { heroFilm } from "./heroFilm";
import { ART, fitWord, initials, upright, type Names } from "./palette";
import { Photo } from "./Photographs";
import { Both, Couple } from "./text";

/** The arch's outline from each foot to the top, in the box of `.rf-thread` (scene.css): the way of the two lights. */
const SIDES = ["M-2.9 132V50A52.9 52.9 0 0 1 50 -2.9", "M102.9 132V50A52.9 52.9 0 0 0 50 -2.9"];

/**
 * "The Gilded Alcove": a shallow lacquer recess, an ivory mat and the couple's photograph in a
 * double brass arch, with one orchid at its lower corner. A photograph wider than it is tall
 * lies whole on a wide mat. Without a photograph the names and the date stand in the arch.
 * Its lower line is a piece of its own: it becomes the letter's top edge (./heroFilm.ts).
 */
function Alcove({ photo, alt, eager, mark, children }: { photo?: string; alt: string; eager: boolean; mark: string[]; children: ReactNode }) {
  const [wide, setWide] = useState(false);
  // A cover that can no longer be loaded: the names take its place.
  const [lost, setLost] = useState<string | null>(null);
  return (
    <div className="rf-slot">
      <div className="rf-arch">
        <div className="rf-arch-in">
          <span aria-hidden className="rf-recess" />
          <div className="rf-mat">
            {photo && wide && <img src={ART.kbach} width={400} height={400} alt="" aria-hidden className="rf-crest" />}
            <div className="rf-print" data-wide={(photo && wide) || undefined}>{photo && lost !== photo ? <Photo src={photo} alt={alt} eager={eager} onReady={(img) => { setWide(!!img && img.naturalWidth > img.naturalHeight * 1.08); if (!img) setLost(photo); }} className="rf-portrait" /> : <div aria-hidden={!!photo || undefined} className="rf-print-names">{children}</div>}</div>
          </div>
          <img src={ART.arch} width={900} height={1140} alt="" aria-hidden fetchPriority={eager ? "high" : undefined} className="rf-arch-gold" />
          <svg aria-hidden className="rf-thread" viewBox="0 0 100 132">{SIDES.map((d) => <path key={d} d={d} pathLength={1} />)}</svg>
        </div>
        <span aria-hidden className="rf-sill" />
        <span aria-hidden className="rf-foot">
          {mark.every(Boolean) && <span className="rf-mark"><span lang="en" className={cn("lang-both", mark.some((m) => upright(m)) ? "font-khmer text-[0.74em] font-semibold" : "font-serif italic")}>{mark[0]}<small>&amp;</small>{mark[1]}</span></span>}
          <span className="rf-orchid"><img src={ART.half} width={300} height={358} alt="" className="rf-orchid-half" /><img src={ART.bloom} width={560} height={540} alt="" className="rf-orchid-open" /></span>
        </span>
      </div>
    </div>
  );
}

export type FirstProps = { names: Names; type: EventType; date: string; photo?: string; alt: string; eager?: boolean };

/** On a wide screen the groom's name stands to the left of the arch and the bride's to the right. The heading for screen readers is the one under the arch. */
function Side({ side, km, en }: { side: "left" | "right"; km: string; en: string }) {
  const room = "min(27vw, 420px)";
  return (
    <span aria-hidden className="rf-first-words rf-first-side" data-side={side}>
      <span lang="km" className="block font-moul leading-[1.95]" style={{ fontSize: fitWord("min(4.1vw, 72px)", km, room, 20, 0.82) }}>{km}</span>
      <span lang="en" className={cn("block font-serif leading-[1.2] italic", upright(en))} style={{ fontSize: fitWord("min(5.6vw, 100px)", en, room, 24, 0.55) }}>{en}</span>
    </span>
  );
}

/** The first view: the event, the couple in their arch, and the day. Also the still covers' picture (./cover.tsx). */
export function First({ names, type, date, photo, alt, eager = true }: FirstProps) {
  const t = eventType(type);
  const couple = <Couple names={names} size="var(--name-km)" sizeEn="var(--name-en)" room="var(--name-room)" />;
  const day = date && <p className="rf-first-day"><Both name km={formatKhmerDate(date)} en={formatEnglishDate(date)} enClass="text-[1.12em] leading-[1.45]" /></p>;
  return (
    <div className="rf-first" data-sides={photo ? "" : undefined}>
      <p className="rf-first-words rf-first-head">
        <span lang="km" className="block font-moul leading-[1.95]">{t.headingKm}</span>
        <span lang="en" className="block font-serif text-[1.24em] leading-[1.45] italic">{t.headingEn}</span>
      </p>
      {photo && <Side side="left" km={names.groomKm} en={names.groomEn} />}
      <Alcove photo={photo} alt={alt} eager={eager} mark={initials(names)}>{couple}{day}</Alcove>
      {photo && <Side side="right" km={names.brideKm} en={names.brideEn} />}
      <div className="rf-first-words rf-first-foot">
        {photo ? <h1>{couple}</h1> : <h1 className="sr-only">{names.groomKm} &amp; {names.brideKm}</h1>}
        {photo && day}
      </div>
    </div>
  );
}

/** The first scene. It is held while the guest comes nearer to the arch and its lower line goes down to meet the letter (./heroFilm.ts). */
export function Hero(props: FirstProps) {
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || !opened || reduced) return;
    return heroFilm(whole, scene);
  }, [opened, reduced]);
  return (
    <header ref={reel} className="rf-geo rf-hero" data-film={reduced ? undefined : ""}>
      <div ref={stage} className="rf-front"><span aria-hidden className="rf-light" /><First {...props} /></div>
    </header>
  );
}
