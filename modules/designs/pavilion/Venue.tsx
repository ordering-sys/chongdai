"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { useSlowMotion } from "./motion";
import { VenueMap } from "@/components/ui/VenueMap";

/**
 * The venue's map as the arrival shot: a gold arched window, like the
 * pavilion's, that opens from the middle (an iris) when it is well on screen,
 * while the map flies in from over the city to the venue and a gold ring
 * pulses where the pin stands. Read-only, as everywhere for guests.
 */
export function PvVenueMap({ lat, lng, label }: { lat: number; lng: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, amount: 0.7, margin: "0px 0px -96px 0px" });
  const [ready, setReady] = useState(false);
  const arrive = reduce ? undefined : seen;
  // A slow camera push towards the window as it rises up the screen (and back as it goes down).
  const push = useSlowMotion(useScroll({ target: ref, offset: ["start end", "center 45%"] }).scrollYProgress);
  const scale = useTransform(push, [0, 1], [0.84, 1]);
  const y = useTransform(push, [0, 1], [40, 0]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { scale, y }} className="rounded-t-full bg-linear-to-b from-pv-gold-light via-pv-gold to-pv-gold-deep p-[3px] shadow-[0_18px_34px_-16px_rgba(126,44,65,0.45)]">
      <motion.div
        className="relative overflow-clip rounded-t-full bg-pv-paper p-1"
        initial={false}
        animate={{ clipPath: reduce || seen ? "circle(110% at 50% 55%)" : "circle(12% at 50% 55%)" }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={() => setReady(true)}
      >
        {/* The map graded warm, like a film still: its streets and water take the blush of the page. */}
        <VenueMap
          lat={lat}
          lng={lng}
          zoom={15}
          arrive={arrive}
          label={label}
          className="aspect-[4/5] w-full rounded-t-full [&_.leaflet-tile-pane]:[filter:sepia(0.32)_saturate(0.78)_hue-rotate(-14deg)_brightness(1.04)_contrast(0.95)]"
        />
        {/* Where the pin stands (the map is centred on it): a gold ring pulsing out. */}
        {!reduce && ready && (
          <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-[500] block size-6 -translate-x-1/2 -translate-y-1/2">
            <span className="bp-pulse absolute inset-0 block rounded-full border-2 border-pv-gold" />
            <span className="bp-pulse absolute inset-0 block rounded-full border-2 border-pv-gold [animation-delay:1.2s]" />
          </span>
        )}
        {/* Soft inner edge, so the map sits inside the frame like a view through a window. */}
        <span aria-hidden className="pointer-events-none absolute inset-1 z-[500] block rounded-t-full shadow-[inset_0_0_24px_rgba(126,44,65,0.18)]" />
      </motion.div>
    </motion.div>
  );
}
