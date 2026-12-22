"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { PAVILION_GRAIN } from "./art";
import { PvLightbox, PvPhotoFan, type PvPhoto } from "./Gallery";
import { useSlowMotion } from "./motion";

/** Scroll, in screen heights, that moves the reel on by one photo. */
const PER_PHOTO = 0.62;

/**
 * Blush Pavilion's photos as a scroll film: the part pins to the screen and,
 * as the guest keeps scrolling, the photos glide past one by one in gold arches,
 * turning away like pages of an album, the one in front slowly settling from a
 * zoom; then the page moves on. With Lenis the wheel glides; on phones it
 * follows the finger. Tap a photo to see it whole.
 *
 * Pinning needs the window to be what scrolls. In a preview (a phone frame that
 * scrolls itself), for "reduce motion" and for a single photo it is the
 * swipeable fan instead.
 */
export function PvPhotoReel({ photos, heading, footer }: { photos: PvPhoto[]; heading: ReactNode; footer?: ReactNode }) {
  const probe = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    // Deferred a tick, so the first paint matches the server's (the fan).
    const t = setTimeout(() => setPinned(!reduce && photos.length > 1 && scrollsWithWindow(probe.current)));
    return () => clearTimeout(t);
  }, [reduce, photos.length]);

  if (!pinned) {
    return (
      <div ref={probe} className="relative px-[13cqw]">
        {heading}
        <PvPhotoFan photos={photos} />
        {footer}
      </div>
    );
  }
  return <PinnedReel photos={photos} heading={heading} footer={footer} />;
}

function PinnedReel({ photos, heading, footer }: { photos: PvPhoto[]; heading: ReactNode; footer?: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const n = photos.length;
  // The photos glide in slow motion behind the scroll (`useSlowMotion`).
  const scrollYProgress = useSlowMotion(useScroll({ target: track, offset: ["start start", "end end"] }).scrollYProgress);
  // A short rest on the first and last photo, so neither flicks past.
  const pos = useTransform(scrollYProgress, [0.08, 0.92], [0, n - 1], { clamp: true });
  const bar = useTransform(scrollYProgress, [0.08, 0.92], [0, 1], { clamp: true });
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  useMotionValueEvent(pos, "change", (v) => setActive(Math.round(v)));
  // The edges dim while the film plays, like a lens vignette, and clear as it lets go.
  const vignette = useTransform(scrollYProgress, [0.02, 0.1, 0.88, 0.97], [0, 1, 1, 0]);
  // A warm light leak flares as one photo hands over to the next, strongest halfway.
  const leak = useTransform(pos, (v) => {
    const f = v - Math.floor(v);
    return Math.max(0, 1 - Math.abs(f - 0.5) * 2.6) * 0.85;
  });
  const leakX = useTransform(pos, (v) => `${(v - Math.floor(v)) * 120 - 60}%`);

  return (
    <div ref={track} className="relative" style={{ height: `${100 + (n - 1) * PER_PHOTO * 100}svh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-clip pb-[72px]">
        {/* The scene behind the film: the photo in front, soft and wide, dissolving into the next as they change. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_50%,black_30%,transparent_80%)]">
          {photos.map((p, i) => (
            <Backdrop key={p.id} url={p.url} index={i} pos={pos} />
          ))}
          <div className="absolute inset-0 bg-pv-blush/55" />
        </div>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[60] mix-blend-screen"
          style={{
            opacity: leak,
            x: leakX,
            background: "radial-gradient(ellipse 45% 70% at 50% 45%, rgba(255,214,170,0.9), rgba(255,190,190,0.35) 45%, transparent 75%)",
          }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[61] opacity-[0.07] mix-blend-multiply" style={{ backgroundImage: PAVILION_GRAIN }} />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[62] bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,transparent_55%,rgba(90,26,36,0.32)_100%)]"
          style={{ opacity: vignette }}
        />
        <div className="relative px-[13cqw]">{heading}</div>
        {/* The stage is as tall as a 3 : 4 photo that fits; --h is that height. */}
        <div className="relative mx-auto h-(--h) w-full [--h:min(52svh,84cqw)] [perspective:900px]" aria-label="រូបភាព · Photos" role="group">
          {photos.map((p, i) => (
            <ReelCard key={p.id} photo={p} index={i} pos={pos} front={i === active} onOpen={() => setOpen(i)} />
          ))}
        </div>
        <div className="relative mx-auto mt-[calc(var(--h)*0.16+0.75rem)] flex w-[40cqw] items-center gap-3 [--h:min(52svh,84cqw)]">
          <span className="min-w-[2.6rem] text-right font-serif text-[13px] text-pv-gold-deep tabular-nums" aria-live="polite">
            <span lang="km">{toKhmerNumerals(active + 1)} / {toKhmerNumerals(n)}</span>
            <span lang="en">{active + 1} / {n}</span>
          </span>
          <span className="relative h-px grow bg-pv-gold/40">
            <motion.span className="absolute inset-0 origin-left bg-pv-gold-deep" style={{ scaleX: bar }} />
          </span>
        </div>
        <p lang="km" className="relative mt-2 text-xs leading-[1.7] text-pv-ink-soft">រំកិលចុះ ដើម្បីមើលរូបបន្ទាប់ · ចុចលើរូបដើម្បីពង្រីក</p>
        <p lang="en" className="relative text-[11px] text-pv-ink-soft">Keep scrolling for the next photo · Tap to enlarge</p>
        {footer && <div className="relative px-[13cqw]">{footer}</div>}
      </div>
      {open !== null && <PvLightbox photos={photos} start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

/** One photo in the film: placed, turned and lit from how far it is from the front (`pos`). */
function ReelCard({ photo, index, pos, front, onOpen }: { photo: PvPhoto; index: number; pos: MotionValue<number>; front: boolean; onOpen: () => void }) {
  const d = useTransform(pos, (v) => index - v);
  const x = useTransform(d, (v) => `${v * 74}%`);
  const rotateY = useTransform(d, (v) => Math.max(-1, Math.min(1, v)) * -40);
  const scale = useTransform(d, (v) => 1 - Math.min(Math.abs(v), 2) * 0.13);
  const opacity = useTransform(d, (v) => Math.max(0, 1 - Math.max(0, Math.abs(v) - 0.6) * 0.9));
  const zIndex = useTransform(d, (v) => 50 - Math.round(Math.abs(v) * 10));
  // The photo in front settles from a slow zoom, like a camera holding on it.
  const zoom = useTransform(d, (v) => 1 + Math.min(Math.abs(v), 1) * 0.12);
  // Light catching the glass as the photo turns through the front.
  const glintX = useTransform(d, [-0.6, 0.6], ["160%", "-160%"]);
  const glintOpacity = useTransform(d, [-0.6, -0.2, 0, 0.2, 0.6], [0, 0.9, 0.6, 0.9, 0]);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      tabIndex={front ? 0 : -1}
      aria-hidden={!front}
      aria-label={`${photo.alt} · ចុចដើម្បីពង្រីក · Tap to enlarge`}
      className="absolute top-0 left-[calc(50%-var(--h)*0.375)] block h-full w-[calc(var(--h)*0.75)] cursor-pointer rounded-t-full rounded-b-2xl bg-linear-to-b from-pv-gold-light via-pv-gold to-pv-gold-deep p-[3px] shadow-[0_18px_34px_-14px_rgba(126,44,65,0.5)] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pv-gold"
      style={{ x, rotateY, scale, opacity, zIndex }}
    >
      <span className="block h-full overflow-clip rounded-t-full rounded-b-[14px] bg-pv-paper p-1">
        <span className="block h-full overflow-clip rounded-t-full rounded-b-xl">
          <motion.span className="block h-full w-full" style={{ scale: zoom }}>
            {/* While it is in front, a slow Ken Burns drift: the camera never quite stands still. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- photos come from Supabase Storage (signed URLs) */}
            <img src={photo.url} alt={photo.alt} loading="lazy" draggable={false} className={cn("block h-full w-full object-cover", front && "bp-kenburns")} />
          </motion.span>
        </span>
      </span>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 block overflow-clip rounded-t-full rounded-b-2xl"
        style={{ opacity: glintOpacity }}
      >
        <motion.span
          className="absolute inset-y-0 -left-1/4 block w-1/2 skew-x-[-14deg] bg-[linear-gradient(90deg,transparent,rgba(255,252,240,0.55),transparent)]"
          style={{ x: glintX }}
        />
      </motion.span>
      {/* Its reflection on the floor below, fading away. */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-[calc(100%+6px)] right-0 left-0 block h-[16%] overflow-clip rounded-b-2xl opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      >
        {/* As tall as the photo (100 / 16 %), turned upside down, so the strip shows the photo's foot. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- photos come from Supabase Storage (signed URLs) */}
        <img src={photo.url} alt="" draggable={false} loading="lazy" className="absolute top-0 left-0 block h-[625%] w-full -scale-y-100 object-cover" />
      </span>
    </motion.button>
  );
}

/** One photo as the soft, wide scene behind the film, seen while it is in front. */
function Backdrop({ url, index, pos }: { url: string; index: number; pos: MotionValue<number> }) {
  const opacity = useTransform(pos, (v) => Math.max(0, 1 - Math.abs(index - v)));
  return (
    <motion.img
      src={url}
      alt=""
      draggable={false}
      loading="lazy"
      className="absolute inset-0 size-full scale-125 object-cover blur-2xl will-change-[opacity]"
      style={{ opacity }}
    />
  );
}

/** True when no box between `el` and the page scrolls on its own (so the window does, and sticky pins to the screen). */
export function scrollsWithWindow(el: HTMLElement | null) {
  for (let node = el?.parentElement; node && node !== document.body; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === "auto" || overflowY === "scroll") return false;
  }
  return !!el;
}
