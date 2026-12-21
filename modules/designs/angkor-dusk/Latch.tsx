"use client";

import "./Latch.css";
import { useId } from "react";
import type { ComponentProps } from "react";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import type { DoorsSpec, DoorSide } from "../types";

/** Each plate travels with its leaf. The latch between them clears the seam first. */
export function LotusPlate({ side, opening }: { side: DoorSide; opening: boolean }) {
  const id = useId();
  const gold = `url(#${id}-gold)`;
  const edge = `url(#${id}-edge)`;
  return (
    <svg aria-hidden data-unlocking={opening} data-leaf={side} viewBox="0 0 108 132" className="absolute top-[43%] -right-px w-[56%] max-w-[min(112px,20svh)] -translate-y-1/2 overflow-visible drop-shadow-[0_5px_4px_#110819bd]"
      style={side === "right" ? { left: -1, scale: "-1 1" } : undefined}>
      <defs>
        <linearGradient id={id+"-gold"} x2="90%" y2="75%">
          <stop stopColor="#895020"/><stop offset=".23" stopColor="#ffdf98"/><stop offset=".42" stopColor="#a36129"/>
          <stop offset=".62" stopColor="#f6bf6a"/><stop offset=".86" stopColor="#75411d"/><stop offset="1" stopColor="#ffc979"/>
        </linearGradient>
        <linearGradient id={id+"-edge"} x2="0" y2="100%">
          <stop stopColor="#925024"/><stop offset=".2" stopColor="#fff0b5"/><stop offset=".46" stopColor="#db9751"/>
          <stop offset=".83" stopColor="#633317"/><stop offset="1" stopColor="#edac62"/>
        </linearGradient>
        <radialGradient id={id+"-enamel"} cx="34%" cy="22%" r="80%">
          <stop stopColor="#a56569"/><stop offset=".35" stopColor="#622c42"/><stop offset=".85" stopColor="#301324"/><stop offset="1" stopColor="#130910"/>
        </radialGradient>
        <radialGradient id={id+"-stud"} cx=".32" cy=".22" r=".8">
          <stop stopColor="#fff4c9"/><stop offset=".32" stopColor="#d9a964"/><stop offset=".78" stopColor="#74411f"/><stop offset="1" stopColor="#281407"/>
        </radialGradient>
        <g id={id+"-finial"}>
          <path d="M0-34Q-12-46 0-62Q12-46 0-34M-4-34Q-17-35-18-52Q-9-50-4-34M4-34Q17-35 18-52Q9-50 4-34" fill={gold} stroke="#5c3016"/>
          <path d="M0-40Q-5-49 0-59M-6-36Q-13-40-16-49M6-36Q13-40 16-49" stroke="#ffe3a3" fill="none" strokeWidth=".8"/>
          <circle cy="-43" r="4.5" fill={`url(#${id}-stud)`} stroke="#452411"/>
        </g>
        <path id={id+"-plate"} d="M56 4Q61 17 75 21L73 28Q99 37 98 66Q99 95 73 104L75 111Q61 115 56 128Q51 115 37 111L39 104Q14 95 14 66Q14 37 39 28L37 21Q51 17 56 4Z"/>
      </defs>
      <use href={"#"+id+"-plate"} transform="translate(0 3)" fill="#482119" stroke="#190d08" />
      <use href={"#"+id+"-plate"} fill={gold} stroke="#e9c68d"/>
      <use href={"#"+id+"-plate"} transform="translate(5.6 6.6) scale(.9)" fill="#542b1b" stroke="#ffdb90" strokeWidth="1.5"/>
      <g transform="translate(56 66)">
        <use href={"#"+id+"-finial"}/>
        <use href={"#"+id+"-finial"} transform="scale(1 -1)"/>
        <circle r="39" fill="#371b12" stroke={edge} strokeWidth="2"/>
        <circle r="36.7" fill="none" stroke="#d5a868" strokeWidth="1.4" strokeDasharray="1 2.2"/>
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i*30})`}>
            <path d="M0-20Q-12-25 0-36Q12-25 0-20" fill={gold} stroke="#512a16" strokeWidth=".7"/>
            <path d="M0-22Q-6-27 0-34Q6-27 0-22" fill="#704021" stroke="#ffe5aa" strokeWidth=".7"/>
            <path d="M0-23L-2-28L0-32L2-28Z" fill={edge}/>
          </g>
        ))}
        <circle r="24" fill="#32190e" stroke={gold}/>
        <circle r="22" fill={edge} stroke="#51260e" />
        <circle r="18" fill={`url(#${id}-enamel)`} stroke="#edc180"/>
        <circle r="16" fill="none" stroke="#dfa858" strokeWidth=".65" opacity=".75"/>
        <path d="M-14-4A15 15 0 0 1 7-13" stroke="#fff1c8" opacity=".5" fill="none"/>
        <g className="ad-lock-turn">
          <circle r="19.7" fill="none" stroke="#623817" strokeWidth="2" strokeDasharray="1 2.1"/>
          <path d="M-5-20L0-29L5-20L0-15Z" fill={gold} stroke="#ffe7a6" strokeWidth=".8"/>
          <circle cy="-21" r="2.1" fill="#74411f" stroke="#b98040"/>
          <path d="M-12-10Q-3-18 9-12" fill="none" stroke="#ffdfb1" opacity=".55"/>
        </g>
      </g>
      <rect x="74" y="59" width="23" height="14" rx="3" fill={edge} stroke="#6c3715"/>
      {/* Both halves show the same sliding shaft through their own panel clip. */}
      <svg x="90" y="54" width="19" height="24" viewBox="90 54 19 24" overflow="hidden">
        <g className="ad-lock-bolt">
          <rect x={side === "left" ? 88 : 84} y="60" width="44" height="12" rx="3" fill={edge} stroke="#502612"/>
          <path d="M91 62H124" stroke="#ffe9b7" strokeWidth=".8"/>
          <path d={side === "left" ? "M104 60V72M107 60V72" : "M93 60V72M96 60V72"} stroke="#714023" />
        </g>
      </svg>
      <rect x="83" y="54" width="15" height="24" rx="3" fill={gold} stroke="#653316"/>
      <path d="M86 55V77M95 55V77" stroke="#ffe1a1"/>
      <rect x="88" y="55" width="5" height="22" rx="1" fill={edge}/>
      {[58,74].map(y => <circle key={y} cx="90.5" cy={y} r="2.3" fill={`url(#${id}-stud)`} stroke="#573212" strokeWidth=".6" />)}
      <path className="ad-lock-rim" d="M17 66A39 39 0 0 1 95 66" fill="none" stroke="#fff5d1" strokeLinecap="round" strokeWidth="1.7" opacity="0"/>
      <path className="ad-lock-glint" d="M55 4Q61 17 75 21L73 28Q99 37 98 66" fill="none" stroke="#fff6d5" strokeWidth="1.6" opacity="0"/>
    </svg>
  );
}

export function DuskLatch({ template, invitation: inv, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType);
  const short = (s: string) => s.trim().split(/\s+/).at(-1) ?? "";
  const fade = opening ? "opacity-0" : "opacity-100";
  return (
    <span className="absolute inset-0 text-center text-[#fff3df]">
      <span aria-hidden className={`absolute inset-x-0 top-0 h-[43%] transition-opacity duration-500 ${fade}`}
        style={{ background: "radial-gradient(ellipse 18% 21% at 50% 70%, #302250 24%, transparent 100%)" }} />
      <span aria-hidden className={`absolute inset-x-0 top-[43%] h-[30%] transition-opacity duration-500 ${fade}`}
        style={{ background: "radial-gradient(ellipse 48% 36% at 50% 48%, #301831 12%, transparent 100%)" }} />
      <span className={`absolute inset-x-6 bottom-[calc(57%+min(11svh,77px))] flex flex-col items-center text-[#ffdfa2] transition-opacity duration-500 ${fade}`}>
        {guest && <CoverGreeting guest={guest} accent="#ffdea6"/>}
        <span lang="en" className="font-serif text-xl italic">{type.headingEn}</span>
        <span lang="km" className="font-moul leading-loose">{type.headingKm}</span>
      </span>
      <span aria-hidden className="absolute top-[43%] left-1/2 flex w-[min(56%,224px,40svh)] -translate-x-1/2 -translate-y-1/2 items-center">
        {[inv.groomEn, inv.brideEn].map((name, i) => (
          <span key={i} className={`ad-engraving lang-both relative w-1/2 font-serif text-[clamp(15px,min(5vw,2.8svh),22px)] text-[#ffe7ab] italic transition-opacity duration-500 ${fade}`}
            style={{ left: i ? "-1%" : "1%" }}>{short(name).charAt(0).toUpperCase()}</span>
        ))}
      </span>
      <span className={`ad-door-names absolute inset-x-6 top-[calc(43%+min(11svh,77px))] flex flex-col items-center transition-opacity duration-500 ${fade}`}>
        <span lang="en" className="font-serif text-[clamp(24px,7vw,34px)] leading-tight wrap-anywhere italic">{short(inv.groomEn)} &amp; {short(inv.brideEn)}</span>
        <span lang="km" className="font-moul text-xl leading-loose wrap-anywhere">{short(inv.groomKm)} និង {short(inv.brideKm)}</span>
        <span className="ad-open-label mt-[2svh] rounded-full border border-[#f2bf7d] bg-[#301936]/90 px-6 py-2.5 text-[#ffe8bb]">
          <span lang="km">ចុចដើម្បីបើក</span><span lang="en" className="font-serif">Tap to open</span>
        </span>
      </span>
    </span>
  );
}
