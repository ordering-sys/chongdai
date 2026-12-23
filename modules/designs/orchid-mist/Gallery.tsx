"use client";
/* eslint-disable @next/next/no-img-element -- static design art */

import { useRef, useState, type ReactNode } from "react";
import { motion, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { GlassArch } from "./art";
import { ART, DRIFT } from "./palette";
import { useSceneProgress } from "./useSceneProgress";
import { OmPhotoButton, Photo, type Shot } from "./Viewer";

/**
 * Chapter 8, The Garden of Memories: a walk with a different frame at each
 * turn: a full-bleed portrait, the orchid arch, a printed memory with a pressed
 * sprig, an editorial pair, an oval garden window, a panorama, and a last
 * portrait on its own. Flowers stay outside the pictures; every photo opens the
 * viewer (./Viewer) uncropped.
 */

type FrameProps = { shot: Shot; index: number };
type Kind = "bleed" | "arch" | "print" | "pair" | "window" | "panorama" | "last";

/** The order of frames for `n` photos, so any number reads as a finished sequence (the first is already in the hero). */
function sequence(n: number): Kind[] {
  const plans: Record<number, Kind[]> = {
    0: [], 1: ["window"], 2: ["bleed", "print"], 3: ["bleed", "print", "window"], 4: ["bleed", "pair", "window"],
    5: ["bleed", "arch", "pair", "last"], 6: ["bleed", "arch", "print", "pair", "window"], 7: ["bleed", "arch", "print", "pair", "window", "last"],
  };
  if (n <= 7) return plans[n];
  return ["bleed", "arch", "print", "pair", "window", "panorama", ...sequence(n - 7)];
}

/** Settles into view once (instant for "reduce motion"). */
function Enter({ children, className, delay = 0, x = 0, y = 26 }: { children: ReactNode; className?: string; delay?: number; x?: number; y?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduced ? { duration: 0 } : { delay, duration: 1, ease: DRIFT }}
    >
      {children}
    </motion.div>
  );
}

const FILL = "size-full object-cover object-[50%_30%]";

/** Across the whole page, easing back a little as it crosses the screen. */
function Bleed({ shot, index, aspect }: FrameProps & { aspect: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const scale = useTransform(useSceneProgress(ref, "bottom"), [0, 1], [1.08, 1]);
  return (
    <div ref={ref} className="relative -mx-6 overflow-hidden" style={{ aspectRatio: aspect }}>
      <OmPhotoButton index={index} inset className="absolute inset-0">
        <motion.span className="absolute inset-0 block" style={reduced ? undefined : { scale }}>
          <Photo src={shot.src} alt={shot.alt} className={FILL} />
        </motion.span>
      </OmPhotoButton>
    </div>
  );
}

function ArchFrame({ shot, index }: FrameProps) {
  return (
    <div className="relative mr-auto ml-[4%] w-[70%]">
      <GlassArch>
        <OmPhotoButton index={index} inset className="relative size-full"><Photo src={shot.src} alt={shot.alt} className={FILL} /></OmPhotoButton>
      </GlassArch>
      <img src={ART.cluster} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute right-[-26%] bottom-[-7%] w-[58%] drop-shadow-[0_10px_12px_rgba(28,53,43,0.28)]" />
    </div>
  );
}

/** A photograph printed on heavy paper, a sprig pressed under its corner. Keeps the photo's own shape. */
function Print({ shot, index }: FrameProps) {
  const [ratio, setRatio] = useState<number | null>(null);
  return (
    <div className="relative mr-[2%] ml-auto w-[84%]">
      <img src={ART.sprigB} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute top-[-9%] left-[-19%] w-[52%] rotate-[-24deg] drop-shadow-[0_3px_3px_rgba(28,53,43,0.2)]" />
      <div className="relative rotate-[1.2deg] bg-[#FDFCF8] p-[4.5%] pb-[13%] shadow-[0_20px_34px_-18px_rgba(28,53,43,0.5),0_1px_3px_rgba(28,53,43,0.16)]">
        <OmPhotoButton index={index} className="relative w-full">
          <span className="block overflow-hidden" style={{ aspectRatio: ratio ? Math.min(1.7, Math.max(0.72, ratio)) : 0.8 }}>
            <Photo src={shot.src} alt={shot.alt} onRatio={setRatio} className={FILL} />
          </span>
        </OmPhotoButton>
      </div>
    </div>
  );
}

function Pair({ a, b, index }: { a: Shot; b: Shot; index: number }) {
  return (
    <div className="grid grid-cols-[1.25fr_1fr] items-end gap-3">
      <Enter x={-10} y={0}>
        <OmPhotoButton index={index} className="relative w-full"><span className="block aspect-[3/4] overflow-hidden"><Photo src={a.src} alt={a.alt} className={FILL} /></span></OmPhotoButton>
      </Enter>
      <Enter x={10} y={0} delay={0.15} className="mb-[-28px]">
        <OmPhotoButton index={index + 1} className="relative w-full"><span className="block aspect-[4/5] overflow-hidden"><Photo src={b.src} alt={b.alt} className={FILL} /></span></OmPhotoButton>
      </Enter>
    </div>
  );
}

/** An oval garden window with eucalyptus growing along one side of it. */
function Oval({ shot, index }: FrameProps) {
  return (
    <div className="relative mx-auto w-[74%]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[50%] shadow-[0_0_0_5px_#FCFCF8,0_0_0_6px_#B99D70,0_22px_36px_-16px_rgba(28,53,43,0.5)]">
        <OmPhotoButton index={index} inset className="relative size-full rounded-[50%]"><Photo src={shot.src} alt={shot.alt} className={FILL} /></OmPhotoButton>
      </div>
      <img src={ART.sprigA} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute bottom-[-3%] left-[-14%] w-[66%] rotate-[38deg] drop-shadow-[0_4px_4px_rgba(28,53,43,0.25)]" />
      <img src={ART.bloom} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute bottom-[-2%] left-[34%] w-[24%] drop-shadow-[0_6px_6px_rgba(28,53,43,0.3)]" />
    </div>
  );
}

/** The last one: large, alone, at its own shape. */
function Last({ shot, index }: FrameProps) {
  const [ratio, setRatio] = useState<number | null>(null);
  return (
    <OmPhotoButton index={index} className="relative w-full">
      <span className="block overflow-hidden" style={{ aspectRatio: ratio ? Math.min(1.8, Math.max(0.7, ratio)) : 0.8 }}>
        <Photo src={shot.src} alt={shot.alt} onRatio={setRatio} className={FILL} />
      </span>
    </OmPhotoButton>
  );
}

/** The gallery. Renders nothing without photos. */
export function OmGallery({ shots }: { shots: Shot[] }) {
  const kinds = sequence(shots.length);
  const blocks: ReactNode[] = kinds.map((kind, k) => {
    // Every frame before this one took one photo, a pair two.
    const index = k + kinds.slice(0, k).filter((x) => x === "pair").length;
    const shot = shots[index];
    if (kind === "pair") return <Pair key={k} a={shot} b={shots[index + 1]} index={index} />;
    return (
      <Enter key={k} className={cn(kind === "window" && "py-4")}>
        {kind === "bleed" && <Bleed shot={shot} index={index} aspect="4 / 5" />}
        {kind === "panorama" && <Bleed shot={shot} index={index} aspect="16 / 10" />}
        {kind === "arch" && <ArchFrame shot={shot} index={index} />}
        {kind === "print" && <Print shot={shot} index={index} />}
        {kind === "window" && <Oval shot={shot} index={index} />}
        {kind === "last" && <Last shot={shot} index={index} />}
      </Enter>
    );
  });
  if (blocks.length === 0) return null;
  return <div className="flex flex-col gap-16">{blocks}</div>;
}
