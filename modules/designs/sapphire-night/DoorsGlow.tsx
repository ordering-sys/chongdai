"use client";
/* eslint-disable @next/next/no-img-element -- flower cut-outs */

import { motion } from "motion/react";
import { useReducedMotion } from "./useMedia";
import type { ComponentProps } from "react";
import { eventType } from "@/lib/event-types";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import type { DoorsSpec } from "../types";
import { SAPPHIRE, SapphireOrnament } from "./art";
import "./Doors.css";

/** This design's own flower, the blue water lily (ព្រលឹត), and its petals: photographs, source in ./README.md. */
const LILY = (["lily", "lily-petal-1", "lily-petal-2", "lily-petal-3"] as const).map((n) => SAPPHIRE.art(n));

/** Lilies blown outward from the centre as the doors part. */
const PETALS = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 + 0.3;
  return { x: Math.round(Math.cos(a) * (150 + (i % 3) * 40)), y: Math.round(Math.sin(a) * (180 + (i % 4) * 30)), spin: (i % 2 ? 1 : -1) * (120 + i * 25), delay: (i % 5) * 0.04 };
});

/** Gold specks that rise from the seam when the doors open. Fixed values, so server and browser agree. */
const SPECKS = Array.from({ length: 14 }, (_, i) => ({
  x: ((i * 47) % 120) - 60,
  rise: 140 + ((i * 31) % 160),
  size: 3 + (i % 3),
  delay: (i % 7) * 0.06,
}));

/** Positions stay fixed across hydration. Stagger the light pulses and flight paths separately. */
const FIREFLIES = [
  [16, 17], [38, 11], [64, 15], [83, 21], [6, 39], [94, 35],
  [21, 52], [72, 49], [88, 59], [11, 67], [32, 72], [65, 76],
  [83, 83], [18, 86], [40, 94], [67, 95],
];

/** A mirrored kbach vine with curled shoots and pointed lotus leaves. */
function KbachVine() {
  return (
    <g fill="currentColor">
      <path d="M2 39C29 49 44 10 62 21C75 29 61 43 55 35C52 31 56 27 59 30M26 41Q54 53 93 37M41 26Q34 13 22 19Q13 25 23 29" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 39Q11 35 12 23Q18 32 12 38L22 34Q16 42 2 39ZM29 33Q50 17 40 7Q56 9 51 20Q44 31 29 33ZM50 45Q63 42 71 33Q69 42 60 45ZM85 40Q66 30 74 14Q75 23 80 22L79 15Q91 26 85 40Z" />
      <path d="M33 38Q25 38 19 42Q30 43 33 38M61 21Q61 13 54 8Q64 8 69 21Z" />
      <circle cx="23" cy="29" r="2" />
      <circle cx="59" cy="30" r="1.8" />
    </g>
  );
}

/** The name card grows with the text independently of the door hardware. */
export function SapphireDoorsContent({ invitation, template, guest, opening }: ComponentProps<NonNullable<DoorsSpec["Content"]>>) {
  const type = eventType(template.eventType);
  const name = (value: string) => value.trim().split(/\s+/).at(-1);
  return (
    <motion.span
      className="absolute inset-0 block text-center text-[#fff4d9]"
      initial={false}
      animate={{ opacity: opening ? 0 : 1, y: opening ? -10 : 0 }}
      transition={{ duration: 0.35 }}
    >
      <span className="@container absolute top-[30%] left-1/2 w-[83%] max-w-[370px] -translate-x-1/2 -translate-y-1/2">
        <span className="sn-door-plate">
          <span aria-hidden className="sn-door-crest">
            <svg viewBox="0 0 200 56">
              <KbachVine />
              <g transform="translate(200 0) scale(-1 1)"><KbachVine /></g>
            </svg>
            <SapphireOrnament name="lily" width="24%" className="sn-door-lily" />
          </span>
          {guest && <CoverGreeting guest={guest} accent="#f8e2ab" />}
          <span lang="en" className="font-serif text-[clamp(14px,5cqw,18px)] text-[#f2d59d] italic">{type.headingEn}</span>
          <span lang="km" className="font-moul text-[clamp(13px,4.5cqw,16px)] leading-[1.8] text-[#f2d59d]">{type.headingKm}</span>
          <svg aria-hidden viewBox="0 0 120 16" className="sn-door-rule" fill="#e3c388">
            <path d="M0 10 43 9v2ZM120 10 77 9v2ZM60 1Q67 9 60 15Q53 9 60 1ZM58 15Q50 15 47 6Q55 7 58 15ZM62 15Q70 15 73 6Q65 7 62 15Z" />
          </svg>
          <span lang="en" className="font-serif text-[clamp(23px,9.5cqw,34px)] leading-tight italic">
            {name(invitation.groomEn)} <span className="text-[.78em] text-[#edc988] not-italic">&amp;</span> {name(invitation.brideEn)}
          </span>
          <span lang="km" className="font-moul text-[clamp(16px,6.2cqw,23px)] leading-[1.8]">
            {name(invitation.groomKm)} <span className="text-[.75em] text-[#edc988]">និង</span> {name(invitation.brideKm)}
          </span>
        </span>
      </span>
      <span className="sn-door-open">
        <svg aria-hidden viewBox="0 0 94 56"><KbachVine /></svg>
        <span lang="km" className="text-sm">ចុចដើម្បីបើក</span>
        <span lang="en" className="font-serif text-lg">Tap to open</span>
        <svg aria-hidden viewBox="0 0 94 56"><KbachVine /></svg>
      </span>
    </motion.span>
  );
}

export function SapphireDoorsGlow({ opening }: { opening: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {!opening && <span className="sn-door-light" />}
      <span className="absolute inset-0">
        {FIREFLIES.map(([x, y], i) => (
          <motion.span
            key={i}
            className="sn-door-flight absolute"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={false}
            animate={opening && !reduce ? {
              x: (x < 50 ? -1 : 1) * (48 + (i * 23) % 105),
              y: -38 - (i * 29) % 112, opacity: [1, 1, 0],
            } : { x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 0.48 + (i % 5) * 0.07, duration: 1.45, ease: "easeOut" }}
          >
            <span className="sn-door-firefly" style={{
              animationDuration: `${9 + i % 6}s, ${3.1 + (i % 5) * 0.53}s`,
              animationDelay: `-${i * 2.7}s, -${i * 1.13}s`,
            }} />
          </motion.span>
        ))}
      </span>
      {/* Light behind the plaque, only as the doors open. */}
      {opening && !reduce && (
        <motion.span
          className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(232,200,114,0.35) 0%, rgba(232,200,114,0.12) 40%, transparent 70%)" }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 1, 0], scale: [0.8, 1.8, 2.4] }}
          transition={{ delay: 0.45, duration: 2.45, ease: "easeInOut" }}
        />
      )}
      {opening && !reduce &&
        SPECKS.map((s, i) => (
          <motion.span
            key={i}
            className="absolute top-1/2 left-1/2 rounded-full"
            style={{ width: s.size, height: s.size, background: "#FFE6A3", boxShadow: "0 0 8px 2px rgba(232,200,114,0.7)" }}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], x: s.x, y: -s.rise }}
            transition={{ duration: 1.65, delay: 0.55 + s.delay, ease: "easeOut" }}
          />
        ))}
      {opening && !reduce && (
        <>
          {/* A beam of light bursts through the seam and widens as the doors part. */}
          <motion.span
            className="absolute inset-y-0 left-1/2 w-24 -translate-x-1/2"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,230,163,0.85) 50%, transparent)" }}
            initial={{ opacity: 0, scaleX: 0.05 }}
            animate={{ opacity: [0, 1, 0.64, 0], scaleX: [0.02, 0.1, 1.4, 4] }}
            transition={{ duration: 2.5, times: [0, 0.22, 0.57, 1], ease: "easeInOut" }}
          />
          {/* Slow golden rays from the doorway. */}
          <motion.span
            className="absolute top-1/2 left-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: "repeating-conic-gradient(from 0deg, rgba(255,226,160,0.32) 0deg 6deg, transparent 6deg 20deg)",
              maskImage: "radial-gradient(circle, black 10%, transparent 65%)",
              WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 65%)",
            }}
            initial={{ opacity: 0, rotate: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 0], rotate: 40, scale: 1.3 }}
            transition={{ duration: 1.8, delay: 0.65, ease: "easeInOut" }}
          />
          {/* Lilies thrown outward, turning as they go. */}
          {PETALS.map((p, i) => (
            <motion.span
              key={i}
              className="absolute top-1/2 left-1/2 -mt-2.5 -ml-2.5"
              initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.4 }}
              animate={{ opacity: [0, 1, 0], x: p.x, y: p.y, rotate: p.spin, scale: [0.4, 1.1, 0.8] }}
              transition={{ duration: 1.55, delay: 0.85 + p.delay, ease: "easeOut" }}
            >
              <img src={LILY[i % 4]} alt="" className="max-w-none" style={{ width: i % 4 === 0 ? 52 : 20 }} />
            </motion.span>
          ))}
        </>
      )}
    </span>
  );
}
