"use client";
/* eslint-disable @next/next/no-img-element -- static design art and the host's photo, sized by CSS */

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { heroFilm } from "./heroFilm";
import { ART, type Names } from "./palette";
import { Photo } from "./Photographs";
import { Both, Couple } from "./text";

/** Morning light from the upper left, and one leaf out of focus in the lower corner. */
export function Morning() {
  return <span aria-hidden className="gl-morning"><img src={ART.leafSoft} width={500} height={506} alt="" className="gl-far-leaf" /></span>;
}

/**
 * The gold arch of three lotus petals, with the couple in it and the open flower at its foot.
 * Its lower rim is a piece of its own: it becomes the letter's top rule (./heroFilm.ts).
 */
function Arch({ photo, alt, eager, children }: { photo?: string; alt: string; eager: boolean; children: ReactNode }) {
  return (
    <div className="gl-slot">
      <div className="gl-arch">
        <img src={ART.leafSoft} width={500} height={506} alt="" aria-hidden className="gl-behind" />
        <div className="gl-pane">{photo ? <Photo src={photo} alt={alt} eager={eager} className="gl-portrait" /> : <div className="gl-pane-names">{children}</div>}</div>
        <img src={ART.arch} width={1044} height={1104} alt="" aria-hidden className="gl-arch-gold" />
        <span aria-hidden className="gl-rim" />
        <span aria-hidden className="gl-foot">
          <img src={ART.petal} width={620} height={198} alt="" className="gl-foot-petal" data-side="left" />
          <img src={ART.petal} width={620} height={198} alt="" className="gl-foot-petal" data-side="right" />
          <span className="gl-bloom"><img src={ART.full} width={1000} height={750} alt="" fetchPriority={eager ? "high" : undefined} /><i className="gl-shine" /></span>
        </span>
      </div>
    </div>
  );
}

export type FirstProps = { names: Names; type: EventType; date: string; venueKm: string; venueEn: string; photo?: string; alt: string; eager?: boolean };

/** The first view: the event, the couple in their arch, the day and the place. Also the still covers' picture (./cover.tsx). */
export function First({ names, type, date, venueKm, venueEn, photo, alt, eager = true }: FirstProps) {
  const t = eventType(type);
  const couple = <Couple names={names} size="var(--name-km)" sizeEn="var(--name-en)" room="var(--name-room)" />;
  const day = date && <p className="gl-first-day"><Both name km={formatKhmerDate(date)} en={formatEnglishDate(date)} enClass="text-[1.12em] leading-[1.45]" /></p>;
  return (
    <div className="gl-first-in">
      <p className="gl-first-words gl-first-head">
        <span lang="km" className="block font-moul leading-[1.95]">{t.headingKm}</span>
        <span lang="en" className="block font-serif text-[1.24em] leading-[1.45] italic">{t.headingEn}</span>
      </p>
      <Arch photo={photo} alt={alt} eager={eager}>{couple}{day}</Arch>
      <div className="gl-first-words gl-first-foot">
        {photo ? <h1>{couple}</h1> : <h1 className="sr-only">{names.groomKm} &amp; {names.brideKm}</h1>}
        {photo && day}
        {(venueKm || venueEn) && <p className="gl-first-place"><Both km={venueKm} en={venueEn} kmClass="leading-[1.8]" enClass="leading-[1.5]" /></p>}
      </div>
    </div>
  );
}

/** The first scene. It is held while the rim comes away from the arch and the letter rises under it (./heroFilm.ts). */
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
    <header ref={reel} className="gl-geo gl-hero" data-film={reduced ? undefined : ""}>
      <div ref={stage} className="gl-front"><Morning /><First {...props} /></div>
    </header>
  );
}
