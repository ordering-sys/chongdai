"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { heroFilm } from "./heroFilm";
import { ART, type Names } from "./palette";
import { Portrait } from "./Portrait";
import { Both, Couple } from "./text";

/** The blue water lilies in the lower corners: a leaf, and a photographed flower on it. */
export function Corners({ eager = false }: { eager?: boolean }) {
  const load = eager ? "eager" : "lazy";
  return (
    <>
      <span aria-hidden className="sn-corner" data-side="left"><img src={ART.lily.pad} width={520} height={393} alt="" loading={load} /><img src={ART.lily.wide} width={680} height={450} alt="" loading={load} /></span>
      <span aria-hidden className="sn-corner" data-side="right"><img src={ART.lily.pad} width={520} height={393} alt="" loading={load} /><img src={ART.lily.open} width={440} height={448} alt="" loading={load} /></span>
    </>
  );
}

export type FirstProps = { names: Names; type: EventType; date: string; venueKm: string; venueEn: string; photo?: string; alt: string; eager?: boolean };

/** What stands in front of the palace: the crowned portrait, the names, the day and the place. Also the still covers' picture (./cover.tsx). */
export function First({ names, type, date, venueKm, venueEn, photo, alt, eager = true }: FirstProps) {
  const t = eventType(type);
  const couple = <Couple names={names} size="clamp(19px, var(--ph) * 0.031, 34px)" sizeEn="clamp(28px, var(--ph) * 0.047, 54px)" room="var(--pw) - 40px" />;
  return (
    <div className="sn-first-in">
      <p className="sn-first-words text-[#F3D795]">
        <span lang="km" className="block font-moul text-[clamp(15px,calc(var(--ph)*0.021),20px)] leading-[1.95]">{t.headingKm}</span>
        <span lang="en" className="block font-serif text-[clamp(17px,calc(var(--ph)*0.025),25px)] leading-[1.45] italic">{t.headingEn}</span>
      </p>
      <Portrait src={photo} alt={alt} eager={eager}>{couple}</Portrait>
      {/* Where the words come close to the corners, the lilies there stand back (scene.css). */}
      <div data-long={!date || !(venueKm || venueEn) || Math.max(venueKm.length, venueEn.length) > 32 || undefined} className="sn-first-words sn-first-foot">
        {photo ? <h1>{couple}</h1> : <h1 className="sr-only">{names.groomKm} &amp; {names.brideKm}</h1>}
        {date && <p className="text-[clamp(14.5px,calc(var(--ph)*0.0185),18px)]"><Both name km={formatKhmerDate(date)} en={formatEnglishDate(date)} enClass="text-[1.12em] leading-[1.45]" /></p>}
        {(venueKm || venueEn) && <p className="sn-first-place text-[clamp(14px,calc(var(--ph)*0.0175),17px)] text-[#F3D795]"><Both km={venueKm} en={venueEn} kmClass="leading-[1.8]" enClass="leading-[1.5]" /></p>}
      </div>
    </div>
  );
}

/** The first scene. It is held while the light goes round the frame and the letter comes up over it (./heroFilm.ts). */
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
    <header ref={reel} className="sn-hero">
      <div ref={stage} className="sn-front">
        <First {...props} />
        <Corners eager />
        {/* On a wide screen the hall is closed on both sides of the doors until they open (Doors.css). */}
        <span aria-hidden className="sn-wall" data-side="left" /><span aria-hidden className="sn-wall" data-side="right" />
      </div>
    </header>
  );
}
