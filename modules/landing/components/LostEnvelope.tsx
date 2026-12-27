"use client";

/* eslint-disable @next/next/no-img-element -- static brand mark and flower cut-outs */

import { motion, useSpring, useTransform, type MotionValue } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { GRAIN } from "@/modules/guest/components/GuestNotice";

/**
 * Opening sequence, in seconds from page load. The envelope drops in, the seal
 * pulses, the flap folds open and the card rises; champei petals spill out of
 * the envelope, a champei flower opens as the "0" of 404, and two more land on
 * the envelope. Same build as the error screen's envelope (SealedEnvelope),
 * smaller and scalable. The loops (sway, float, petals) are CSS `nf-*` classes
 * in app/globals.css, so "reduce motion" sees the finished picture.
 */
const T = { land: 0.15, seal: 0.95, flapClose: 1.2, flapOpen: 1.5, card: 1.7, flower: 2.25, rest: 2.7 };
const FLAP = 0.3;

/** How far the card rises out of the envelope, in artwork units (the envelope is 460 wide). */
const RISE = 180;

/** The champei (ចំប៉ី, plumeria) photographs the guest notice pages use: the error pages' own flower. Source: public/guest/README.md. */
const FLOWER = "/guest/champei.webp";
const PETALS = ["/guest/champei-petal-1.webp", "/guest/champei-petal-2.webp", "/guest/champei-petal-3.webp"];

/** Petals that spill out of the envelope mouth with the card, then drift down. Fixed values so server and client agree. */
const PUFF = [
  { x: -170, y: -150, r: -200, d: 0.05, w: 26 },
  { x: -110, y: -230, r: 160, d: 0.25, w: 20 },
  { x: -50, y: -190, r: -120, d: 0.4, w: 16 },
  { x: 30, y: -250, r: 220, d: 0.15, w: 22 },
  { x: 95, y: -170, r: -180, d: 0.35, w: 18 },
  { x: 165, y: -215, r: 140, d: 0.1, w: 26 },
];

/** One "4" on the card: lifts in out of a soft blur as the card comes up. */
function Four({ delay }: { delay: number }) {
  return (
    <motion.span
      className="font-serif text-[108px] leading-none font-bold text-maroon"
      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      4
    </motion.span>
  );
}

/** The "0" of 404: a champei that opens out with a turn, then sways on the card. */
function Bloom() {
  return (
    <motion.span
      className="relative mx-2.5 -mb-3 inline-block size-[92px]"
      initial={{ opacity: 0, scale: 0.2, rotate: -140 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 13, delay: T.flower }}
    >
      <img src={FLOWER} alt="" draggable={false} className="nf-sway size-full drop-shadow-[0_4px_5px_rgba(110,84,24,0.32)]" />
    </motion.span>
  );
}

/**
 * 404 artwork: the landing hero's envelope, opening on a card that reads 4❀4.
 * Decorative only (aria-hidden); the page's heading carries the message.
 * `tiltX` / `tiltY` (-0.5 to 0.5) are where the mouse is on the page, for a
 * slight 3D tilt; they stay 0 on touch and under "reduce motion".
 */
export function LostEnvelope({ tiltX, tiltY }: { tiltX: MotionValue<number>; tiltY: MotionValue<number> }) {
  const smoothX = useSpring(tiltX, { stiffness: 110, damping: 20, mass: 0.6 });
  const smoothY = useSpring(tiltY, { stiffness: 110, damping: 20, mass: 0.6 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  return (
    <div aria-hidden className="relative h-[300px] w-[276px] sm:h-[340px] sm:w-[313px] lg:h-[450px] lg:w-[414px]">
      {/* Artwork drawn at 460 × 500 and scaled to the box. */}
      <div className="absolute top-0 left-0 h-[500px] w-[460px] origin-top-left scale-[0.6] sm:scale-[0.68] lg:scale-[0.9]">
        <motion.div
          className="size-full"
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          initial={{ opacity: 0, y: -70, rotate: -10 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{
            y: { type: "spring", stiffness: 140, damping: 14, delay: T.land },
            rotate: { duration: 0.9, ease: EASE, delay: T.land },
            opacity: { duration: 0.4, delay: T.land },
          }}
        >
          <div className="nf-float relative size-full">
            {/* Soft shadow on the "floor" under the envelope. */}
            <div className="absolute inset-x-[60px] bottom-[-18px] h-[26px] rounded-[50%] bg-maroon-dark/20 blur-md" />

            <div className="absolute inset-x-0 bottom-0 h-[300px]">
              {/* Open flap, behind the card: unfolds upward once the closed flap has folded away. */}
              <motion.svg
                width="460" height="160" viewBox="0 0 460 160" className="absolute -top-[158px] left-0"
                style={{ originY: 1 }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: FLAP, ease: "easeOut", delay: T.flapOpen }}
              >
                <polygon points="0,160 230,0 460,160" fill="var(--color-maroon-dark)" />
                <polyline points="22,156 230,16 438,156" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" opacity="0.8" />
              </motion.svg>

              {/* Inside of the envelope. */}
              <div className="absolute inset-0 rounded-md bg-maroon-dark" />

              {/* The card waits inside, then slides up. The box clips anything below the envelope. */}
              <div className="absolute left-0 w-[460px] overflow-hidden" style={{ top: -(RISE + 15), height: RISE + 15 + 300 }}>
                <motion.div
                  initial={{ y: RISE + 12 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: T.card }}
                  className="light-surface absolute top-[15px] left-[40px] h-[420px] w-[380px] overflow-hidden rounded-[3px] bg-[#FFFDF8] text-center shadow-[0_1px_2px_rgba(70,45,25,0.18),0_10px_30px_rgba(43,43,43,0.16)]"
                >
                  <span className="pointer-events-none absolute inset-0 opacity-25" style={{ backgroundImage: GRAIN }} />
                  <div className="absolute inset-2.5 rounded-[2px] border border-gold" />
                  <div className="absolute inset-[15px] rounded-[2px] border border-gold/50" />

                  <div className="relative flex flex-col items-center pt-[42px]">
                    <div className="flex items-end justify-center">
                      <Four delay={T.card + 0.25} />
                      <Bloom />
                      <Four delay={T.card + 0.4} />
                    </div>
                    <motion.div
                      className="mt-3 h-px w-[170px] bg-gold/70"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1, ease: EASE, delay: T.card + 0.7 }}
                    />
                  </div>

                  {/* One warm shine across the card once it has settled. */}
                  <motion.span
                    className="pointer-events-none absolute -inset-y-10 left-0 w-1/3 -skew-x-20 bg-linear-to-r from-transparent via-gold-light/25 to-transparent"
                    initial={{ x: "-150%" }}
                    animate={{ x: "400%" }}
                    transition={{ duration: 1.3, ease: "easeInOut", delay: T.card + 1.2 }}
                  />
                </motion.div>
              </div>

              {/* Petals spilling out of the envelope mouth as the card comes up (once). */}
              {PUFF.map((p, i) => (
                <img
                  key={i} src={PETALS[i % PETALS.length]} alt="" draggable={false}
                  className="nf-puff pointer-events-none absolute top-[20px] left-[220px] drop-shadow-[0_2px_2px_rgba(60,40,20,0.25)]"
                  style={{ width: p.w, animationDelay: `${T.card + p.d}s`, "--x": `${p.x}px`, "--y": `${p.y}px`, "--r": `${p.r}deg` } as React.CSSProperties}
                />
              ))}

              {/* Front pocket, over the card. */}
              <svg width="460" height="300" viewBox="0 0 460 300" className="absolute top-0 left-0">
                <path d="M0 0 L230 128 L460 0 L460 294 Q460 300 454 300 L6 300 Q0 300 0 294 Z" fill="var(--color-maroon)" />
                <path d="M0 300 L196 150 M460 300 L264 150" stroke="var(--color-maroon-dark)" strokeWidth="1.5" opacity="0.6" />
                <polyline points="16,20 230,140 444,20" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" />
                <path d="M16 22 L16 284 L444 284 L444 22" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" opacity="0.9" />
              </svg>
              <span className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply" style={{ backgroundImage: GRAIN, clipPath: "polygon(0 0, 50% 42.7%, 100% 0, 100% 100%, 0 100%)" }} />

              {/* Closed flap, over everything: folds up out of sight to open the envelope. */}
              <motion.svg
                width="460" height="156" viewBox="0 0 460 156"
                className="absolute top-0 left-0 drop-shadow-[0_4px_6px_rgba(43,43,43,0.25)]"
                style={{ originY: 0 }}
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                transition={{ duration: FLAP, ease: "easeIn", delay: T.flapClose }}
              >
                <path d="M0 6 Q0 0 6 0 L454 0 Q460 0 460 6 L230 156 Z" fill="var(--color-maroon)" />
                <polyline points="22,10 230,142 438,10" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" />
              </motion.svg>

              {/* Gold seal with the logo mark: holds the flap shut, pulses as the envelope opens. */}
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.14, 1] }}
                transition={{ duration: 0.4, ease: "easeInOut", delay: T.seal }}
                className="absolute top-[100px] left-[194px] flex size-[72px] items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#F0D58E_0%,var(--color-gold)_45%,var(--color-gold-deep)_100%)] shadow-[0_6px_14px_rgba(43,43,43,0.3),inset_0_0_0_3px_rgba(255,255,255,0.18)]"
              >
                <div className="relative size-[54px] overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgba(90,20,30,0.45),0_1px_2px_rgba(255,255,255,0.35)]">
                  <img src="/brand/app-icon-green.svg" alt="" width={54} height={54} className="size-full" />
                </div>
              </motion.div>

              {/* Two champei and a loose petal that land on the envelope once it is open. */}
              <motion.span
                className="absolute right-[-34px] bottom-[-30px] block w-[150px]"
                initial={{ opacity: 0, y: -60, rotate: -28 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 110, damping: 14, delay: T.rest }}
              >
                <img src={PETALS[2]} alt="" draggable={false} className="absolute bottom-[10%] -left-[22%] w-[30%] rotate-[38deg] drop-shadow-[0_3px_3px_rgba(60,40,20,0.35)]" />
                <img src={FLOWER} alt="" draggable={false} className="relative w-[78%] rotate-[14deg] drop-shadow-[0_6px_6px_rgba(60,40,20,0.38)]" />
                <img src={FLOWER} alt="" draggable={false} className="absolute -top-[24%] right-0 w-[50%] -rotate-[38deg] drop-shadow-[0_4px_4px_rgba(60,40,20,0.35)]" />
              </motion.span>
              <motion.img
                src={PETALS[0]} alt="" draggable={false}
                className="absolute bottom-[26px] left-[38px] w-[30px] drop-shadow-[0_2px_3px_rgba(60,40,20,0.3)]"
                initial={{ opacity: 0, y: -70, rotate: 80 }}
                animate={{ opacity: 1, y: 0, rotate: -24 }}
                transition={{ type: "spring", stiffness: 90, damping: 14, delay: T.rest + 0.25 }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
