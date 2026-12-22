"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { VenueMap } from "@/components/ui/VenueMap";
import { formatTime } from "@/lib/khmer";
import type { Invitation, Photo, ScheduleItem } from "@/lib/mock-data";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { PartnerBlock, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import { GildedDepth, GildedWipe } from "./film";
import { GcPinIcon } from "./icons";
import { RumdulCorner, RumdulSprig } from "./flora";
import { GcFilm } from "./reel";
import { GcViewerButton } from "./viewer";
import { BLUSH, GOLD_INK, NIGHT } from "./night";

/**
 * Gilded Card's own schedule, gallery, venue and buttons, in the card's inks
 * (navy, gold, a touch of blush) instead of the app's shared look, each with
 * its own slow, film-like motion. Every part waits for the doors, plays once,
 * and keeps to opacity when the guest asks for reduced motion.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const GOLD = "#B08D3C";

function useShow<T extends Element = HTMLDivElement>(margin = "0px 0px -80px 0px") {
  const ref = useRef<T>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { once: true, margin: margin as `${number}px ${number}px ${number}px ${number}px` });
  return [ref, opened && inView ? "show" : "hidden"] as const;
}

/**
 * Section heading in the opening's own hand: a rumdul sprig opens out from its
 * middle, the Khmer and English titles come into focus, then two fine gold
 * lines draw out to either side of a blush diamond.
 */
export function GcHeading({ km, en }: { km: string; en: string }) {
  const [ref, state] = useShow<HTMLHeadingElement>();
  const reduce = useReducedMotion();
  const focus = (delay: number) => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.5, ease: EASE, delay } },
  });
  const line = {
    hidden: { opacity: 0, scaleX: 0 },
    show: { opacity: 1, scaleX: 1, transition: { duration: 1.3, ease: EASE, delay: 0.7 } },
  };
  return (
    <GildedDepth>
    <motion.h2 ref={ref} initial="hidden" animate={state} className="mb-7 flex flex-col items-center">
      <motion.span
        aria-hidden
        className="-mb-1"
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 50% 0 50%)", filter: "blur(3px)" },
          show: { opacity: 1, clipPath: "inset(0 0% 0 0%)", filter: "blur(0px)", transition: { duration: 1.8, ease: EASE } },
        }}
      >
        <RumdulSprig width={112} />
      </motion.span>
      <motion.span lang="km" variants={focus(0.3)} className="mt-1 font-moul text-[17px] leading-[1.9]" style={{ color: NIGHT }}>{km}</motion.span>
      <motion.span lang="en" variants={focus(0.3)} className="mt-0.5 font-serif text-[19px] italic" style={{ color: GOLD_INK }}>{en}</motion.span>
      <span aria-hidden className="mt-2.5 flex items-center gap-2">
        <motion.span className="h-px w-12 origin-right" style={{ background: `linear-gradient(to left, ${GOLD}, transparent)` }} variants={line} />
        <motion.span className="size-1.5 rotate-45 border" style={{ borderColor: GOLD, background: BLUSH }} variants={focus(0.6)} />
        <motion.span className="h-px w-12 origin-left" style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }} variants={line} />
      </span>
    </motion.h2>
    </GildedDepth>
  );
}

/**
 * The programme: a gold thread draws down the timeline as the guest scrolls, and
 * each moment arrives in turn: its diamond lights with a blush glow, its time on a
 * navy plate, its title coming into focus.
 */
export function GcSchedule({ schedule }: { schedule: ScheduleItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const thread = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 60, damping: 20 });
  // Once the thread is drawn to the end, a bead of light flows down it now and then.
  const [drawn, setDrawn] = useState(false);
  useMotionValueEvent(thread, "change", (v) => {
    if (v > 0.97 && !drawn) setDrawn(true);
  });
  if (schedule.length === 0) return null;
  return (
    <ol ref={ref} className="relative mx-auto max-w-[320px] text-left">
      {/* The thread: a faint rule, and the gold one drawing over it. */}
      <span aria-hidden className="absolute top-2 bottom-2 left-[11px] w-px" style={{ background: `${GOLD}33` }} />
      <motion.span aria-hidden className="absolute top-2 bottom-2 left-[11px] w-px origin-top" style={{ background: GOLD, scaleY: reduce ? 1 : thread }} />
      {drawn && !reduce && (
        <span aria-hidden className="pointer-events-none absolute top-2 bottom-2 left-[11px] w-px">
          <motion.span
            className="absolute left-1/2 h-10 w-[5px] -translate-x-1/2 rounded-full blur-[1.5px]"
            style={{ background: "linear-gradient(to bottom, transparent, #fff5d6 60%, rgba(233,207,142,0.9) 80%, transparent)", boxShadow: `0 0 10px ${BLUSH}` }}
            initial={{ top: "-10%", opacity: 0 }}
            animate={{ top: ["-10%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4.5, ease: [0.45, 0, 0.55, 1], repeat: Infinity, repeatDelay: 5, delay: 0.6 }}
          />
        </span>
      )}
      {schedule.map((ev, i) => (
        <GcMoment key={ev.id ?? i} ev={ev} index={i} />
      ))}
    </ol>
  );
}

function GcMoment({ ev, index }: { ev: ScheduleItem; index: number }) {
  const [ref, state] = useShow<HTMLLIElement>("0px 0px -120px 0px");
  const reduce = useReducedMotion();
  return (
    <motion.li ref={ref} initial="hidden" animate={state} className="relative flex gap-4 pb-7 last:pb-0">
      <motion.span
        aria-hidden
        className="relative z-10 mt-1.5 size-[23px] shrink-0"
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0, rotate: -90 },
          show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 200, damping: 14, delay: 0.1 + index * 0.05 } },
        }}
      >
        <span className="absolute inset-[4px] rotate-45 border-[1.5px]" style={{ borderColor: GOLD, background: "#FBF7EE", boxShadow: `0 0 14px ${BLUSH}` }} />
        <span className="absolute inset-[9px] rotate-45" style={{ background: GOLD }} />
      </motion.span>
      <motion.div
        className="min-w-0"
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, x: 30, filter: "blur(6px)" },
          show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 1.5, ease: EASE, delay: 0.3 } },
        }}
      >
        {ev.time && (
          <span className="inline-flex px-3 py-0.5 text-[12.5px] leading-[1.8] font-semibold" style={{ background: NIGHT, color: "#E9CF8E", boxShadow: `inset 0 0 0 1px ${GOLD}` }}>
            <span lang="km">{formatTime(ev.time, "km")}</span><span className="lang-sep">&nbsp;·&nbsp;</span><span lang="en">{formatTime(ev.time, "en")}</span>
          </span>
        )}
        <div lang="km" className="mt-1.5 text-[16px] leading-[1.7] font-semibold">{ev.titleKm}</div>
        <div lang="en" className="font-serif text-[15px] italic opacity-80">{ev.titleEn}</div>
      </motion.div>
    </motion.li>
  );
}

/**
 * The gallery as prints on the card: each photo in a gold double-ruled mat,
 * the first one large. They develop one after another like film (sepia and soft
 * focus clearing to full colour), each set down at a slight tilt, and drift
 * gently against the scroll.
 */
export function GcGallery({ invitation: inv, photos }: { invitation: Invitation; photos: Photo[] }) {
  const gallery = galleryPhotos(inv, photos);
  if (gallery.length === 0) return null;
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  // The viewer itself (GcViewer) wraps the whole card in ./Layout, so the photo in the opening arch opens it too.
  return (
    // A film the page locks on while the guest scrolls; the prints laid on the card where it cannot lock.
    <GcFilm
      photos={shots}
      fallback={
        <ul className="grid grid-cols-2 gap-3 px-1">
          {gallery.map((p, i) => (
            <GcPrint key={p.id} src={p.url} alt={shots[i].alt} index={i} wide={i === 0 || (gallery.length % 2 === 0 && i === gallery.length - 1)} />
          ))}
        </ul>
      }
    />
  );
}

function GcPrint({ src, alt, index, wide }: { src: string; alt: string; index: number; wide: boolean }) {
  const [ref, state] = useShow<HTMLLIElement>("0px 0px -60px 0px");
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const tilt = wide ? 0 : index % 2 ? 1.6 : -1.6;
  return (
    <motion.li
      ref={ref}
      initial="hidden"
      animate={state}
      className={wide ? "col-span-2" : undefined}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotate: tilt * 3, scale: 0.94 },
        show: { opacity: 1, y: 0, rotate: tilt, scale: 1, transition: { duration: 1.8, ease: EASE, delay: (index % 2) * 0.25 } },
      }}
    >
      <GcViewerButton index={index}>
      <div className="bg-white p-2" style={{ boxShadow: `inset 0 0 0 1px ${GOLD}, 0 10px 24px rgba(31,42,68,0.18)` }}>
        <div className="relative overflow-hidden" style={{ boxShadow: `0 0 0 1px ${GOLD}80`, aspectRatio: wide ? "4 / 3" : "3 / 4" }}>
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            className="absolute inset-0 h-[112%] w-full object-cover"
            style={reduce ? undefined : { y }}
            variants={{
              hidden: reduce ? {} : { filter: "sepia(1) blur(6px) brightness(1.25)", scale: 1 },
              show: reduce
                ? {}
                : {
                    filter: "sepia(0) blur(0px) brightness(1)",
                    // Once developed, the print is held like a long shot: a very slow push in and back while it is on screen.
                    scale: [1, 1.07, 1],
                    transition: {
                      filter: { duration: 2.6, ease: EASE, delay: 0.4 + (index % 2) * 0.25 },
                      scale: { duration: 22, ease: "easeInOut", repeat: Infinity, delay: 3 + index * 0.8 },
                    },
                  },
            }}
          />
        </div>
      </div>
      </GcViewerButton>
    </motion.li>
  );
}

/**
 * The couple as a two-shot: the groom comes in from the left and the bride from
 * the right, out of a soft focus, then the gold "&" lights between them and its
 * thread draws down.
 */
export function GcCouple({ invitation: inv, ink }: { invitation: Invitation; ink: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  const enter = (from: number) => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, x: from, filter: "blur(8px)" },
    show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 2, ease: EASE, delay: 0.2 } },
  });
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className="mt-6 grid grid-cols-[1fr_auto_1fr] items-start gap-2">
      <motion.div variants={enter(-36)} className="min-w-0">
        <PartnerBlock invitation={inv} side="groom" nameColor={ink} />
      </motion.div>
      <div aria-hidden className="flex flex-col items-center gap-1.5 self-stretch pt-6">
        <motion.span
          className="font-serif text-2xl italic"
          style={{ color: GOLD, textShadow: `0 0 14px ${BLUSH}` }}
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, filter: "blur(6px)" },
            show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 1.6, ease: EASE, delay: 1.3 } },
          }}
        >
          &amp;
        </motion.span>
        <motion.span
          className="w-px grow origin-top"
          style={{ background: `linear-gradient(to bottom, ${GOLD}, transparent)` }}
          variants={{
            hidden: reduce ? { opacity: 0 } : { scaleY: 0 },
            show: { opacity: 1, scaleY: 1, transition: { duration: 2.4, ease: EASE, delay: 1.8 } },
          }}
        />
      </div>
      <motion.div variants={enter(36)} className="min-w-0">
        <PartnerBlock invitation={inv} side="bride" nameColor={ink} />
      </motion.div>
    </motion.div>
  );
}

/** The map window's arch: a half-ellipse over the full width, `ARCH_RY` of the window's height tall. */
const ARCH_RY = 34;
const ARCH_RADIUS = `50% 50% 0 0 / ${ARCH_RY}% ${ARCH_RY}% 0 0`;
/** When the camera has come down over the venue (the map's fly-in takes 2.6 s), in seconds after the mat starts to open. */
const LAND = 2.7;

/**
 * The venue as one shot. The block tilts up into place as the guest scrolls to
 * it, the gold mat unfolds, and the map, in an arched window like the opening
 * photo's, flies down over the city while it develops out of sepia and a gold
 * line draws the arch out from its crown. Rumdul grows in the two corners above
 * the arch, a gold ring closes in on the spot, then the pin drops onto it
 * with a flash of light and starts its beacon. The name is wiped in by light,
 * and the route button catches one glint.
 */
export function GcVenue({ invitation: inv }: { invitation: Invitation }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  const show = state === "show";
  const map = hasMapPin(inv);

  // The camera: tipped back and low until the block is well on screen, then level (follows the scroll, eased).
  const cam = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: cam, offset: ["start end", "start 0.45"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6 });
  // Settled exactly level (not a hair off), so the block goes back to a flat layer and its fine gold edges stay crisp.
  const level = (v: number) => (v > 0.995 ? 1 : v);
  const rotateX = useTransform(p, (v) => 16 * (1 - level(v)));
  const y = useTransform(p, (v) => 56 * (1 - level(v)));
  const scale = useTransform(p, (v) => 0.94 + 0.06 * level(v));

  // The pin waits off the map until the camera has come down, then drops (night.css, `data-landed`).
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    if (!show || landed) return;
    const t = setTimeout(() => setLanded(true), LAND * 1000);
    return () => clearTimeout(t);
  }, [show, landed]);

  const at = (delay: number, duration = 1.6) => ({ duration, ease: EASE, delay });
  const corner = (delay: number) => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 0% 0%)", filter: "blur(3px)" },
    show: { opacity: 1, clipPath: "circle(145% at 0% 0%)", filter: "blur(0px)", transition: at(delay, 2.2) },
  });

  return (
    <div ref={cam} style={{ perspective: 1200 }}>
    <motion.div style={reduce ? undefined : { rotateX, y, scale, transformOrigin: "50% 100%" }}>
    <motion.div
      ref={ref}
      initial="hidden"
      animate={state}
      className="relative bg-white p-2 text-left"
      style={{ boxShadow: `inset 0 0 0 1px ${GOLD}, 0 12px 28px rgba(31,42,68,0.16)` }}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(50% 0 50% 0)" },
        show: { opacity: 1, clipPath: "inset(0% 0 0% 0)", transition: { duration: 1.8, ease: EASE }, transitionEnd: { clipPath: "none" } },
      }}
    >
      {map && (
        <div className="relative">
          {/* An aerial shot: the map waits over the city and flies down to the venue, developing like a print as it comes. */}
          <motion.div
            className="gc-venue relative overflow-hidden"
            data-landed={landed ? "" : undefined}
            style={{ borderRadius: ARCH_RADIUS }}
            variants={{
              hidden: reduce ? {} : { filter: "sepia(0.85) brightness(1.18) blur(2.5px)" },
              show: reduce ? {} : { filter: "sepia(0) brightness(1) blur(0px)", transition: at(0.2, 2.8), transitionEnd: { filter: "none" } },
            }}
          >
            <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-56" pin={{ fill: GOLD, ink: NIGHT }} arrive={reduce ? undefined : show} />
            {!reduce && (
              <span aria-hidden className="pointer-events-none absolute inset-0 z-[1]">
                {/* A gold ring on the ground, closing in on the spot as the camera comes down. */}
                <motion.span
                  className="absolute top-1/2 left-1/2 -mt-1.5 -ml-6 h-3 w-12 rounded-[50%] border-[1.5px]"
                  style={{ borderColor: LIGHT_GOLD, boxShadow: `0 0 12px ${GOLD}` }}
                  initial={{ opacity: 0, scale: 7 }}
                  animate={show ? { opacity: [0, 0.9, 0.9, 0], scale: 1 } : undefined}
                  transition={{ duration: LAND - 0.3, ease: [0.3, 0, 0.2, 1], delay: 0.3, opacity: { duration: LAND, times: [0, 0.25, 0.85, 1], delay: 0.3 } }}
                />
                {/* The flash as the pin lands. */}
                <motion.span
                  className="absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
                  style={{ background: "radial-gradient(circle, rgba(255,240,200,0.95), rgba(233,207,142,0.45) 35%, transparent 70%)" }}
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={landed ? { opacity: [0, 0.9, 0], scale: [0.3, 1.2, 1.6] } : undefined}
                  transition={{ duration: 1.4, ease: "easeOut", delay: 0.25, times: [0, 0.3, 1] }}
                />
                {/* A soft vignette so the window reads as lit from the middle. */}
                <span className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 55%, transparent 55%, rgba(31,42,68,0.22) 100%)" }} />
              </span>
            )}
          </motion.div>
          {/* The arch line, drawn out from the crown down both sides (a light that widens from the top), and a finer rule inside it once it is drawn. */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute -inset-px z-[2] border-[1.5px] border-b-0"
            style={{ borderRadius: ARCH_RADIUS, borderColor: GOLD, filter: "drop-shadow(0 0 2px rgba(233,207,142,0.9))" }}
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 50% 0%)" },
              show: { opacity: 1, clipPath: "circle(130% at 50% 0%)", transition: { clipPath: at(0.5, 2.4), opacity: at(0.5, 0.3) } },
            }}
          />
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-[5px] z-[2] border"
            style={{ borderRadius: ARCH_RADIUS, borderColor: `${GOLD}80` }}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: at(2.2, 1.2) } }}
          />
          {/* Rumdul in the two corners above the arch, growing out of them. */}
          <motion.span aria-hidden className="pointer-events-none absolute top-0 left-0 z-[3] h-[61px] w-[58px]" variants={corner(1.1)}>
            <span className="gc-breathe absolute inset-0" style={{ transformOrigin: "0 0" }}><RumdulCorner size={58} className="top-0 left-0" /></span>
          </motion.span>
          <span aria-hidden className="pointer-events-none absolute top-0 right-0 z-[3] h-[61px] w-[58px] -scale-x-100">
            <motion.span className="absolute inset-0" variants={corner(1.3)}>
              <span className="gc-breathe absolute inset-0" style={{ transformOrigin: "0 0", animationDelay: "-3s" }}><RumdulCorner size={58} className="top-0 left-0" /></span>
            </motion.span>
          </span>
        </div>
      )}
      <div className="flex flex-col items-center gap-0.5 px-3 pt-4 pb-2 text-center" style={{ color: NIGHT }}>
        <GildedWipe lang="km" delay={map ? 1.4 : 0.6} className="text-[17px] leading-[1.7] font-bold">{inv.venueNameKm}</GildedWipe>
        <GildedWipe lang="en" delay={map ? 1.7 : 0.9} className="font-serif text-[16px] italic">{inv.venueNameEn}</GildedWipe>
        <motion.div
          className="mt-1 text-[13px] leading-[1.7]"
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" },
            show: { opacity: 0.7, y: 0, filter: "blur(0px)", transition: at(map ? 2.1 : 1.2) },
          }}
        >
          <span lang="km">{inv.venueAddressKm}</span>
          {inv.venueAddressKm && inv.venueAddressEn && <span className="lang-sep"> · </span>}
          <span lang="en">{inv.venueAddressEn}</span>
        </motion.div>
        <motion.div
          className="relative mt-3 w-full"
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0, transition: at(map ? 2.4 : 1.4) },
          }}
        >
          <DirectionsLink invitation={inv} className={GC_BUTTON + " w-full"} icon={<GcPinIcon size={20} />} />
          {!reduce && (
            // One glint across the plate once the pin has landed, like light catching gilt.
            <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <motion.span
                className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,236,190,0.45), transparent)" }}
                initial={{ x: "0%" }}
                animate={show ? { x: "450%" } : undefined}
                transition={{ duration: 1.4, ease: [0.45, 0, 0.2, 1], delay: (map ? LAND : 1.4) + 1 }}
              />
            </span>
          )}
        </motion.div>
      </div>
    </motion.div>
    </motion.div>
    </div>
  );
}

const LIGHT_GOLD = "#E9CF8E";

/** Navy plate with a double gold edge and gold ink: the card's one strong button style. */
const GC_BUTTON =
  "flex min-h-12 items-center justify-center gap-2 bg-[#1F2A44] px-6 text-[15px] leading-[1.7] font-semibold text-[#F3DFA8] no-underline shadow-[inset_0_0_0_1px_#B08D3C,inset_0_0_0_3px_#1F2A44,inset_0_0_0_4px_#B08D3C80] cursor-pointer motion-safe:transition hover:brightness-115 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D3C]";

/** "Add to calendar" in the card's quiet style: a gold outline on ivory, navy ink, the card's own calendar mark. */
export function GcCalendar({ invitation, url }: { invitation: Invitation; url: string }) {
  return (
    <AddToCalendar
      invitation={invitation}
      url={url}
      className="mx-auto mt-6 flex min-h-12 cursor-pointer items-center justify-center gap-2 bg-transparent px-6 text-[15px] leading-[1.7] font-semibold text-[#1F2A44] shadow-[inset_0_0_0_1px_#B08D3C,inset_0_0_0_3px_#FBF7EE,inset_0_0_0_4px_#B08D3C80] hover:bg-[#B08D3C14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D3C]"
      icon={
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 6.5h16v13H4zM4 10.5h16M8.5 4v4M15.5 4v4" />
          <path d="M12 12.8l2 2-2 2-2-2Z" fill={GOLD} />
        </svg>
      }
    />
  );
}
