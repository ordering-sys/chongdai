"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation, Template } from "@/lib/mock-data";
import { CoverGreeting } from "@/modules/guest/components/opening/CoverGreeting";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { GILT } from "./carving";
import { RumdulCorner } from "./flora";
import { BLUSH, GOLD_INK, NIGHT } from "./night";
import { CARD_TOP, GildedTie, HANG_ORIGIN } from "./tie";

const GOLD = "#B08D3C";
const last = (s: string) => s.split(" ").at(-1) || s;
/** The card's width: the same on the doors and the Basic cover, with room either side on a narrow phone. */
const CARD_WIDTH = "min(292px, calc(100% - 48px))";
/** The least room kept under the card at the foot of the screen, px. */
const FOOT = 16;

type CardProps = { invitation: Invitation; template: Template; guest?: InvitedGuest };

/**
 * How much smaller to draw the card so that it ends above the foot of the screen: 1 when it fits, as it does on a
 * phone held upright. On a short screen (a phone turned sideways, or the page zoomed in) the ring line stops near
 * the top (./tie) and the card, still hanging from the same knot, is drawn smaller rather than running off the
 * bottom. Measured, because the card's height depends on the names and the guest's greeting. `ref` goes on the
 * element placed at `CARD_TOP`; the scale goes on an element inside it.
 */
function useHangFit() {
  const ref = useRef<HTMLSpanElement>(null);
  const [fit, setFit] = useState(1);
  useLayoutEffect(() => {
    const card = ref.current;
    const box = card?.offsetParent;
    if (!card || !(box instanceof HTMLElement)) return;
    const measure = () => {
      if (!card.offsetHeight) return;
      const room = box.clientHeight - card.offsetTop - FOOT;
      // Two decimals, and never under 0.6: smaller than that, the date would be too small to read.
      setFit(Math.min(1, Math.max(0.6, Math.floor((room / card.offsetHeight) * 100) / 100)));
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(card);
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  return [ref, fit] as const;
}

/**
 * The invitation itself, as the template's name says: a gilded card. Ivory
 * card with a burnished gilt edge, the card's own fine double gold rule with
 * rumdul in the top-left and bottom-right corners (as on the card inside), the
 * event, the couple's names with a gold "&", the date (Khmer, with the Western
 * date under it), and a navy "tap to open" plate.
 */
function GildedLetter({ invitation: inv, template, guest }: CardProps) {
  const { bg, fg } = template.theme;
  const type = eventType(template.eventType);
  return (
    <span
      className="relative block overflow-hidden p-[3px]"
      style={{ background: GILT, boxShadow: `0 26px 44px -10px rgba(5,10,25,0.8), 0 6px 12px rgba(5,10,25,0.45), 0 0 0 1px rgba(0,0,0,0.35), 0 0 46px ${BLUSH}38` }}
    >
      <span
        className="relative flex flex-col items-center px-7 pt-7 pb-6 text-center"
        style={{ background: `radial-gradient(130% 70% at 50% 0%, rgba(255,253,247,0.7), transparent 55%, rgba(226,206,160,0.35)), ${bg} url(/templates/gilded-card/cotton.webp) 0 0 / 256px`, color: fg }}
      >
        <span aria-hidden className="pointer-events-none absolute inset-[6px] border" style={{ borderColor: `${GOLD}b3` }} />
        <span aria-hidden className="pointer-events-none absolute inset-[9px] border" style={{ borderColor: `${GOLD}66` }} />
        <RumdulCorner size={50} className="top-[2px] left-[2px]" />
        <RumdulCorner size={50} className="right-[2px] bottom-[2px] rotate-180" />

        {guest && <CoverGreeting guest={guest} accent={GOLD_INK} />}
        <span lang="km" className="text-[12.5px] leading-[1.8] tracking-wide" style={{ color: GOLD_INK }}>{type.headingKm}</span>
        <span lang="en" className="text-[11px] tracking-[0.26em] uppercase" style={{ color: GOLD_INK }}>{type.headingEn}</span>

        <span lang="km" className="mt-1 flex flex-wrap items-baseline justify-center gap-x-2">
          <span className="font-moul text-[19px] leading-[1.8]">{last(inv.groomKm)}</span>
          {/* The "&" stays with the bride's name when the line wraps. */}
          <span className="flex items-baseline gap-x-2 whitespace-nowrap">
            <span className="font-serif text-[22px] italic" style={{ color: GOLD_INK }}>&amp;</span>
            <span className="font-moul text-[19px] leading-[1.8]">{last(inv.brideKm)}</span>
          </span>
        </span>
        <span lang="en" className="mt-1.5 flex flex-wrap items-baseline justify-center gap-x-2 font-serif text-[22px] leading-[1.25] font-medium">
          <span>{last(inv.groomEn)}</span>
          <span className="whitespace-nowrap">
            <span className="text-[0.85em] font-normal italic" style={{ color: GOLD_INK }}>&amp;</span> {last(inv.brideEn)}
          </span>
        </span>

        {/* A small gold divider, then the date. */}
        <span aria-hidden className="mt-2.5 flex items-center gap-2">
          <span className="h-px w-8" style={{ background: `linear-gradient(to left, ${GOLD}, transparent)` }} />
          <span className="size-[6px] rotate-45" style={{ background: BLUSH, boxShadow: `0 0 0 1px ${GOLD}` }} />
          <span className="h-px w-8" style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }} />
        </span>
        <span lang="km" className="mt-1.5 text-[12.5px] leading-[1.8] font-semibold whitespace-nowrap">{formatKhmerDate(inv.eventDate)}</span>
        <span lang="en" className="mt-1.5 font-serif text-[13.5px] whitespace-nowrap italic">{formatEnglishDate(inv.eventDate)}</span>
        <span lang="km" className="text-[11px] opacity-75">{formatEnglishDate(inv.eventDate)}</span>

        <span
          className={"relative mt-4 flex min-h-11 items-center justify-center gap-2 px-6 text-[13.5px] leading-[1.7] font-semibold text-[#F3DFA8]"}
          style={{ background: `linear-gradient(160deg, #2C3A5C, ${NIGHT})`, boxShadow: `inset 0 0 0 1px ${GOLD}, inset 0 0 0 3px ${NIGHT}, inset 0 0 0 4px ${GOLD}80` }}
        >
          <span aria-hidden className="size-1.5 rotate-45" style={{ background: BLUSH }} />
          <span lang="km">ចុចដើម្បីបើក</span>
          <span lang="en">Tap to open</span>
          <span aria-hidden className="size-1.5 rotate-45" style={{ background: BLUSH }} />
        </span>
      </span>
    </span>
  );
}

/** Basic's still cover: the card hanging from its silk tie on the closed doors (./PlainCoverArt). */
export function GildedCoverCard({ invitation, template, guest }: CardProps) {
  const [hang, fit] = useHangFit();
  return (
    <>
      <GildedTie />
      <span ref={hang} className="absolute left-1/2 block -translate-x-1/2" style={{ top: CARD_TOP, width: CARD_WIDTH }}>
        <span className="block" style={{ scale: String(fit), transformOrigin: HANG_ORIGIN }}>
          <GildedLetter invitation={invitation} template={template} guest={guest} />
        </span>
      </span>
    </>
  );
}

/**
 * The card on the Premium doors, as a film. As the doors come up out of the dark, the ribbon draws out from the
 * rings, the bow is tied, and the card drops onto it and settles like a pendulum. Then it waits, still
 * (CSS, night.css). On the tap the knot comes undone, and the card, let go, slips down and
 * is gone as the doors start to swing (at 0.9 s).
 */
export function GildedDoorsContent({ invitation, template, guest, opening }: CardProps & { opening: boolean }) {
  const reduce = useReducedMotion();
  const [hang, fit] = useHangFit();
  return (
    // Over the doors' light (./DoorsArt, z 10): the light from the room beyond comes through the gap at the seam, behind
    // the card. Nothing here shows before the scene has come up out of the dark, so it needs no veil of its own.
    <span className="pointer-events-none absolute inset-0 z-20">
      <GildedTie intro opening={opening} reduce={reduce} />
      <motion.span
        ref={hang}
        className="absolute left-1/2 block"
        style={{ top: CARD_TOP, width: CARD_WIDTH, x: "-50%" }}
        // No entrance from here: the server-rendered doors must be readable before JavaScript loads.
        initial={false}
        animate={
          opening
            ? reduce ? { opacity: 0 } : { opacity: 0, scale: 1.05, y: 40 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={reduce ? { duration: 0.3 } : { duration: 0.55, ease: [0.5, 0, 0.6, 1], delay: 0.4 }}
      >
        <span className="block" style={{ scale: String(fit), transformOrigin: HANG_ORIGIN }}>
          <span className="gc-card-hang block">
            <GildedLetter invitation={invitation} template={template} guest={guest} />
          </span>
        </span>
      </motion.span>
    </span>
  );
}
