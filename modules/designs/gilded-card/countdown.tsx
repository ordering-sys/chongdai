"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { EASE } from "@/components/motion/Motion";
import { toKhmerNumerals } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { BLUSH, GOLD_INK } from "./night";

const GOLD = "#B08D3C";
const KHMER_DIGITS = "០១២៣៤៥៦៧៨៩";
const LATIN_DIGITS = "0123456789";

/** When each plate falls into place (s after the countdown comes on screen), one after another. */
const fallAt = (i: number) => 0.2 + i * 0.16;
/** When a plate's number starts to spin, and how long its slower (ones) wheel turns. */
const spinAt = (i: number) => fallAt(i) + 0.45;
const SPIN = 1.5;
const PLACE_LAG = 0.35;
/** When a plate's number has landed. */
const landAt = (i: number) => spinAt(i) + SPIN + PLACE_LAG;
/** After the last plate lands, the plates tick live. */
const LIVE_AT = landAt(3) + 0.15;

/**
 * Seconds left until the event (its date and start time in Cambodia, UTC+7), ticking
 * every second. `null` until the page has loaded (the server cannot know the guest's
 * "now"), then 0 once the time has come.
 */
function useSecondsLeft(date: string, time?: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const t = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(t); };
  }, []);
  if (!date || now === null) return null;
  const target = Date.parse(`${date}T${time || "00:00"}:00+07:00`);
  return Math.max(0, Math.floor((target - now) / 1000));
}

/** A number that rolls like a flap clock when it changes: the old value drops out, the new one drops in from above. */
function Roll({ text, reduce }: { text: string; reduce: boolean | null }) {
  if (reduce) return <span className="block">{text}</span>;
  return (
    <span className="relative block overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          className="block"
          initial={{ y: "-90%", opacity: 0, filter: "blur(2px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "90%", opacity: 0, filter: "blur(2px)" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * The number spinning in on a reel, like the day on the card: each wheel turns a
 * full round in a motion blur and lands, the ones after the tens. It aims at the
 * value it was given when it appeared (its first state), so a tick mid-spin
 * cannot jerk it.
 */
function SpinIn({ value, digits, delay }: { value: string; digits: string; delay: number }) {
  const [target] = useState(value);
  return (
    <span className="relative flex justify-center">
      {[...target].map((ch, k) => {
        const d = digits.indexOf(ch);
        if (d < 0) return <span key={k}>{ch}</span>;
        const duration = SPIN + k * PLACE_LAG;
        return (
          <span key={k} className="relative inline-block overflow-y-clip">
            <span className="invisible">{ch}</span>
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col items-center"
              initial={{ y: "0%" }}
              animate={{ y: `${-((d + 10) * 100) / 20}%`, filter: ["blur(0px)", "blur(2.5px)", "blur(0px)"] }}
              transition={{ duration, ease: [0.25, 0.6, 0.2, 1], delay, filter: { duration, delay, times: [0, 0.4, 1] } }}
            >
              {Array.from({ length: 20 }, (_, n) => <span key={n} className="block">{digits[n % 10]}</span>)}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

// Navy numerals in small gilt-framed ivory plates.
const PLATE = `inset 0 0 0 1px ${GOLD}, inset 0 0 0 3px #FFFDF7, inset 0 0 0 4px ${GOLD}66, 0 10px 18px -12px rgba(31,42,68,0.45)`;
const WARM = "radial-gradient(circle at 50% 45%, rgba(255,240,200,0.95), rgba(233,207,142,0.35) 55%, transparent 80%)";

type Phase = "wait" | "spin" | "live";

/**
 * The countdown to the event, as a short scene: the heading's rules draw out, then
 * the four gilt-framed plates fall into place one after another like flaps on a
 * hinge, and each number spins in on a reel and lands in a little flash of light.
 * Then it runs like a clock: the diamonds between the plates pulse with each
 * second, a plate lights up as its number turns over, and now and then a glint
 * runs along the row. Khmer numerals in Khmer. Hidden once the time has come;
 * only the plain ticking with reduced motion.
 */
export function GcCountdown({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const reduce = useReducedMotion();
  const opened = useContext(DoorsOpenContext);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const s = useSecondsLeft(inv.eventDate, inv.startTime || inv.schedule[0]?.time);
  const known = s !== null;
  const show = opened && inView && known;

  const [phase, setPhase] = useState<Phase>("wait");
  // Both cues hang on the moment it comes on screen (once), so moving to "spin" cannot cancel the move to "live".
  useEffect(() => {
    if (!show) return;
    const start = setTimeout(() => setPhase((p) => (p === "wait" ? (reduce ? "live" : "spin") : p)), 0);
    const live = setTimeout(() => setPhase("live"), reduce ? 0 : LIVE_AT * 1000);
    return () => { clearTimeout(start); clearTimeout(live); };
  }, [show, reduce]);

  if (!inv.eventDate || s === 0) return null;
  const parts = [
    { km: "ថ្ងៃ", en: "Days", v: s === null ? null : Math.floor(s / 86400) },
    { km: "ម៉ោង", en: "Hours", v: s === null ? null : Math.floor(s / 3600) % 24 },
    { km: "នាទី", en: "Minutes", v: s === null ? null : Math.floor(s / 60) % 60 },
    { km: "វិនាទី", en: "Seconds", v: s === null ? null : s % 60 },
  ];
  const playing = phase !== "wait";
  const still = reduce;
  const focus = (delay: number) =>
    still
      ? { initial: { opacity: 0 }, animate: playing ? { opacity: 1 } : undefined, transition: { duration: 0.6 } }
      : {
          initial: { opacity: 0, y: 8, filter: "blur(5px)" },
          animate: playing ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
          transition: { duration: 1.2, ease: EASE, delay },
        };
  const rule = (origin: "left" | "right") => ({
    className: `h-px w-8 ${origin === "left" ? "origin-left" : "origin-right"}`,
    initial: { scaleX: still ? 1 : 0, opacity: 0 },
    animate: playing ? { scaleX: 1, opacity: 1 } : undefined,
    transition: { duration: 1.2, ease: EASE, delay: 0.25 },
  });

  return (
    <div ref={ref} className={className}>
      <div className="flex items-center justify-center gap-2.5" style={{ color: GOLD_INK }}>
        <motion.span aria-hidden {...rule("right")} style={{ background: `linear-gradient(to left, ${GOLD}, transparent)` }} />
        <motion.span lang="km" className="text-[12.5px] leading-[1.8] tracking-wide" {...focus(0)}>រាប់ថយក្រោយ</motion.span>
        <motion.span lang="en" className="text-[10px] tracking-[0.32em] uppercase" {...focus(0)}>Counting down</motion.span>
        <motion.span aria-hidden {...rule("left")} style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }} />
      </div>
      <div role="timer" aria-label="រាប់ថយក្រោយ · Countdown" className="mt-3 flex items-start justify-center gap-1.5">
        {parts.map((p, i) => {
          const two = p.v === null ? "––" : String(p.v).padStart(2, "0");
          // The seconds aim ahead by their own spin, so they land on the live second.
          const ahead = p.v === null || i < 3 ? two : String((p.v - Math.round(landAt(i)) + 600) % 60).padStart(2, "0");
          const spinning = phase === "spin";
          return (
            <div key={p.en} className="flex items-start gap-1.5">
              {i > 0 && (
                // A blush diamond between the plates, like the dots of a clock: it pulses with each second once live.
                <motion.span
                  aria-hidden
                  className="relative mt-[22px] size-[5px] rotate-45"
                  style={{ background: BLUSH, boxShadow: `0 0 0 1px ${GOLD}` }}
                  initial={still ? { opacity: 0 } : { opacity: 0, scale: 0 }}
                  animate={playing ? { opacity: 1, scale: 1 } : undefined}
                  transition={{ duration: 0.8, ease: EASE, delay: still ? 0 : fallAt(i) + 0.3 }}
                >
                  {phase === "live" && !still && (
                    <motion.span
                      key={s ?? 0}
                      className="absolute inset-0"
                      style={{ background: "#FFF3D0" }}
                      initial={{ opacity: 0.95, scale: 1.9 }}
                      animate={{ opacity: 0, scale: 1 }}
                      transition={{ duration: 0.75, ease: "easeOut", delay: (i - 1) * 0.07 }}
                    />
                  )}
                </motion.span>
              )}
              <div className="flex w-[62px] flex-col items-center">
                {/* The plate falls into place on its top hinge, with a little bounce, out of the shade. */}
                <motion.div
                  className="relative flex h-[58px] w-full items-center justify-center overflow-hidden bg-[#FFFDF7]"
                  style={{ boxShadow: PLATE, transformPerspective: 520, transformOrigin: "50% 0%" }}
                  initial={still ? { opacity: 0 } : { opacity: 0, rotateX: -100, filter: "brightness(0.6)" }}
                  animate={playing ? { opacity: 1, rotateX: 0, filter: "brightness(1)" } : undefined}
                  transition={
                    still
                      ? { duration: 0.6 }
                      : { rotateX: { type: "spring", stiffness: 140, damping: 11, delay: fallAt(i) }, opacity: { duration: 0.25, delay: fallAt(i) }, filter: { duration: 0.9, delay: fallAt(i) } }
                  }
                >
                  <span lang="km" className="font-serif text-[25px] leading-[1.6] font-medium text-[#1F2A44] tabular-nums">
                    {spinning ? (
                      <span aria-hidden><SpinIn value={toKhmerNumerals(ahead)} digits={KHMER_DIGITS} delay={spinAt(i) - 0.05} /></span>
                    ) : (
                      <Roll text={p.v === null ? two : toKhmerNumerals(two)} reduce={reduce} />
                    )}
                  </span>
                  <span lang="en" className="font-serif text-[26px] leading-[1.3] font-medium text-[#1F2A44] tabular-nums">
                    {spinning ? (
                      <span aria-hidden><SpinIn value={ahead} digits={LATIN_DIGITS} delay={spinAt(i) - 0.05} /></span>
                    ) : (
                      <Roll text={two} reduce={reduce} />
                    )}
                  </span>
                  {spinning && <span className="sr-only">{two}</span>}
                  {!still && (
                    <>
                      {/* A little flash as the number lands. */}
                      {spinning && (
                        <motion.span
                          aria-hidden
                          className="pointer-events-none absolute inset-0"
                          style={{ background: WARM }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 0.85, 0] }}
                          transition={{ duration: 0.9, ease: "easeOut", delay: landAt(i) - 0.15, times: [0, 0.25, 1] }}
                        />
                      )}
                      {/* The plate lights up when its number turns over (not the seconds, which turn every second). */}
                      {phase === "live" && i < 3 && (
                        <AnimatePresence initial={false}>
                          <motion.span
                            key={two}
                            aria-hidden
                            className="pointer-events-none absolute inset-0"
                            style={{ background: WARM }}
                            initial={{ opacity: 0.8 }}
                            animate={{ opacity: 0 }}
                            exit={{ opacity: 0, transition: { duration: 0 } }}
                            transition={{ duration: 1.4, ease: "easeOut" }}
                          />
                        </AnimatePresence>
                      )}
                      {/* Now and then a glint runs along the row, plate by plate. */}
                      {phase === "live" && (
                        <motion.span
                          aria-hidden
                          className="pointer-events-none absolute -inset-y-2 -left-full w-full -skew-x-12"
                          style={{ background: "linear-gradient(90deg, transparent, rgba(233,207,142,0.45) 50%, transparent)" }}
                          initial={{ x: "0%" }}
                          animate={{ x: ["0%", "220%"] }}
                          transition={{ duration: 0.9, ease: [0.45, 0, 0.55, 1], delay: 1.5 + i * 0.22, repeat: Infinity, repeatDelay: 9.1 }}
                        />
                      )}
                    </>
                  )}
                </motion.div>
                <motion.span lang="km" className="mt-1.5 text-[11.5px] leading-[1.7] text-[#1F2A44]/70" {...focus(fallAt(i) + 0.45)}>{p.km}</motion.span>
                <motion.span lang="en" className="mt-1.5 text-[9.5px] tracking-[0.18em] text-[#1F2A44]/70 uppercase" {...focus(fallAt(i) + 0.45)}>{p.en}</motion.span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
