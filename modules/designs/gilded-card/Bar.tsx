"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import type { GuestBarProps } from "../types";
import { GcEnvelopeIcon, GcFrameIcon, GcGiftIcon, GcLotusIcon, GcPinIcon, GcScrollIcon } from "./icons";
import "./Controls.css";
import { RumdulSprig } from "./flora";
import { NIGHT_DEEP } from "./night";

/** The card's own inks (the Gilded template's theme). */
const NAVY = "#1F2A44";
const GOLD = "#B08D3C";
const EASE = [0.16, 1, 0.3, 1] as const;

const links = [
  { id: "invitation", km: "ទំព័រដើម", en: "Home", Icon: GcLotusIcon },
  { id: "gc-schedule", km: "កម្មវិធី", en: "Schedule", Icon: GcScrollIcon },
  { id: "gc-gallery", km: "រូបភាព", en: "Photos", Icon: GcFrameIcon },
  { id: "gc-venue", km: "ទីតាំង", en: "Venue", Icon: GcPinIcon },
];

/**
 * The page is about to measure where a section stands. A sheet still leaning back would give a wrong place, so the
 * sheets lie flat (./scene.css) while that happens, and lean again before the next picture is drawn.
 */
function layFlat() {
  const leaning = document.querySelectorAll(".gc-sheet:not([data-flat])");
  leaning.forEach((sheet) => sheet.setAttribute("data-flat", ""));
  setTimeout(() => leaning.forEach((sheet) => sheet.removeAttribute("data-flat")));
}

const tab =
  "relative isolate flex min-h-[54px] min-w-0 flex-1 cursor-pointer touch-manipulation flex-col items-center justify-center gap-0.5 text-[clamp(10.5px,2.9vw,12.5px)] leading-[1.6] whitespace-nowrap no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B08D3C] motion-safe:transition-colors motion-safe:duration-200 motion-safe:active:scale-95";

/**
 * Gilded Card's tab bar: a strip of the same ivory paper with the card's
 * double gold rule, its own gold line icons, a navy plate that slides under
 * the section in view (a diamond marks it, as in the card's dividers), and
 * the RSVP as a navy seal with a gold edge.
 */
export function GildedBar({ onRsvp, onGift }: GuestBarProps) {
  const [available, setAvailable] = useState(links);
  const [visible, setVisible] = useState("invitation");
  const [destination, setDestination] = useState<string | null>(null);
  const active = destination ?? visible;
  const reduce = useReducedMotion();
  // The chapter card shown while the page travels to a tapped section (mounted on the first tap).
  const [chapter, setChapter] = useState<(typeof links)[number] | null>(null);
  const [stage, setStage] = useState(false);
  const chapterTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(chapterTimer.current), []);

  // Keep the plate on the chosen link while smooth scrolling passes other sections.
  useEffect(() => {
    if (!destination) return;
    const release = () => setDestination(null);
    let timer = window.setTimeout(release, 350);
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(release, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
    };
  }, [destination]);

  useEffect(() => {
    const sections = links.flatMap((link) => {
      const element = document.getElementById(link.id);
      return element ? [{ link, element }] : [];
    });
    const update = () => {
      const current = sections.findLast(({ element }) => element.getBoundingClientRect().top <= Math.max(84, window.innerHeight * 0.32));
      setVisible(current?.link.id ?? "invitation");
    };
    const frame = requestAnimationFrame(() => {
      setAvailable(sections.map((s) => s.link));
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav
      aria-label="ម៉ឺនុយ · Menu"
      className="relative mx-[clamp(6px,2.5vw,14px)] mb-[max(12px,env(safe-area-inset-bottom))] flex items-stretch gap-0.5 border-[1.5px] bg-[#FBF7EE]/95 p-[5px] shadow-[0_10px_28px_rgba(31,42,68,0.22)] backdrop-blur-md"
      style={{ borderColor: GOLD, color: NAVY }}
    >
      {/* The inner rule of the card's double frame. */}
      <span aria-hidden className="pointer-events-none absolute inset-[3px] border" style={{ borderColor: `${GOLD}80` }} />

      {available.map((link) => {
        const { id, km, en, Icon } = link;
        const on = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={on ? "location" : undefined}
            onClickCapture={layFlat}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              setDestination(id);
              // A cut, as between scenes of a film: the screen dips to the night, the section's title card shows while the page travels, and the scene fades back in there.
              if (reduce || id === active) return;
              setStage(true);
              setChapter(link);
              window.clearTimeout(chapterTimer.current);
              chapterTimer.current = window.setTimeout(() => setChapter(null), 1050);
            }}
            className={tab}
            style={{ color: on ? "#E9CF8E" : NAVY }}
          >
            {on && (
              <motion.span
                aria-hidden
                layoutId={reduce ? undefined : "gc-current"}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute inset-0 -z-10"
                style={{ background: NAVY, boxShadow: `inset 0 0 0 1px ${GOLD}` }}
              >
                <span className="absolute -top-[4px] left-1/2 size-[7px] -translate-x-1/2 rotate-45 border" style={{ background: "#FBF7EE", borderColor: GOLD }} />
              </motion.span>
            )}
            <span style={{ color: on ? "#E9CF8E" : GOLD }}><Icon size={22} /></span>
            <span lang="km">{km}</span>
            <span lang="en" className="font-serif italic">{en}</span>
          </a>
        );
      })}

      {onGift && (
        <button type="button" onClick={onGift} className={tab} style={{ color: NAVY }}>
          <span style={{ color: GOLD }}><GcGiftIcon size={22} /></span>
          <span lang="km">ចំណងដៃ</span>
          <span lang="en" className="font-serif italic">Gift</span>
        </button>
      )}

      <button
        type="button"
        onClick={onRsvp}
        className={`${tab} flex-[1.15] text-[#F3DFA8] hover:brightness-110`}
        style={{ background: `linear-gradient(160deg, #2C3A5C, ${NAVY})`, boxShadow: `inset 0 0 0 1px ${GOLD}, inset 0 0 0 3px ${NAVY}, inset 0 0 0 4px ${GOLD}80` }}
      >
        <span className="text-[#E9CF8E]"><GcEnvelopeIcon size={22} /></span>
        <span lang="km">ឆ្លើយតប</span>
        <span lang="en" className="font-serif italic">RSVP</span>
      </button>

      {stage && createPortal(<ChapterCard chapter={chapter} />, document.body)}
    </nav>
  );
}

/**
 * A chapter card between scenes: the navy, a rumdul sprig, and the section's
 * name coming into focus in Khmer and English (one shows, by the page's
 * language). Drawn under the tab bar, so the bar's plate is seen sliding over it.
 */
function ChapterCard({ chapter }: { chapter: (typeof links)[number] | null }) {
  const focus = (delay: number) => ({
    initial: { opacity: 0, y: 10, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, ease: EASE, delay },
  });
  return (
    <AnimatePresence>
      {chapter && (
        <motion.div
          key="chapter"
          aria-hidden
          className="guest-one-lang pointer-events-none fixed inset-0 z-[15] flex flex-col items-center justify-center"
          style={{ background: `radial-gradient(ellipse 70% 35% at 50% 45%, rgba(246,223,164,0.14), transparent 70%), linear-gradient(180deg, ${NIGHT_DEEP}, ${NAVY})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.3, ease: "easeOut" } }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } }}
        >
          <motion.span key={`crest-${chapter.id}`} {...focus(0)}>
            <RumdulSprig width={120} />
          </motion.span>
          <motion.span key={`km-${chapter.id}`} lang="km" className="mt-3 font-moul text-[22px] leading-[1.9] text-[#F3DFA8]" {...focus(0.08)}>
            {chapter.km}
          </motion.span>
          <motion.span key={`en-${chapter.id}`} lang="en" className="mt-2 font-serif text-[26px] italic text-[#E9CF8E]" {...focus(0.08)}>
            {chapter.en}
          </motion.span>
          <motion.span
            key={`rule-${chapter.id}`}
            className="mt-4 flex items-center gap-2"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          >
            <span className="h-px w-14" style={{ background: `linear-gradient(to left, ${GOLD}, transparent)` }} />
            <span className="size-[7px] rotate-45 border" style={{ borderColor: GOLD, background: "#E9B7BC" }} />
            <span className="h-px w-14" style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }} />
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
