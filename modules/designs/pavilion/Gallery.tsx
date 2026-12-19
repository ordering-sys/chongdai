"use client";
/* eslint-disable @next/next/no-img-element -- photos come from Supabase Storage (signed URLs) */

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";

export type PvPhoto = { id: string; url: string; alt: string };
type Photo = PvPhoto;

/**
 * Blush Pavilion's photos as a swipeable fan: the photo in the middle stands
 * large and straight, its neighbours turn away behind it like pages of an album.
 * The swipe is the browser's own (scroll snap), so it follows the finger exactly;
 * the turning is drawn from the scroll position. Tap a photo to see it whole.
 */
export function PvPhotoFan({ photos }: { photos: Photo[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0, bestD = Infinity;
      [...el.children].forEach((li, i) => {
        const item = li as HTMLElement;
        const d = (item.offsetLeft + item.offsetWidth / 2 - mid) / item.offsetWidth;
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
        const card = item.firstElementChild as HTMLElement;
        const a = Math.max(-1.6, Math.min(1.6, d));
        card.style.transform = reduce
          ? ""
          : `perspective(900px) rotateY(${-a * 28}deg) scale(${1 - Math.min(1, Math.abs(a)) * 0.16})`;
        card.style.opacity = String(1 - Math.min(1, Math.abs(a)) * 0.35);
        item.style.zIndex = String(10 - Math.round(Math.abs(a) * 4));
      });
      setActive(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { el.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [photos.length]);

  const go = (i: number) => {
    const item = track.current?.children[i] as HTMLElement | undefined;
    item?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <div>
      <ul
        ref={track}
        className="relative -mx-[13cqw] flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-[25cqw] py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="រូបភាព · Photos"
      >
        {photos.map((p, i) => (
          <li key={p.id} className="relative -mx-[3cqw] w-[56cqw] shrink-0 snap-center">
            <button
              type="button"
              onClick={() => (i === active ? setOpen(i) : go(i))}
              aria-label={`${p.alt} · ចុចដើម្បីពង្រីក · Tap to enlarge`}
              className="block w-full cursor-pointer rounded-t-full rounded-b-2xl bg-linear-to-b from-pv-gold-light via-pv-gold to-pv-gold-deep p-[3px] shadow-[0_14px_28px_-12px_rgba(126,44,65,0.45)] transition-[opacity] will-change-transform"
            >
              <span className="block rounded-t-full rounded-b-[14px] bg-pv-paper p-1">
                <img src={p.url} alt={p.alt} loading="lazy" draggable={false} className="aspect-[3/4] w-full rounded-t-full rounded-b-xl object-cover" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {photos.length > 1 && (
        <div className="mt-1 flex items-center justify-center gap-1">
          {photos.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`រូបទី ${toKhmerNumerals(i + 1)} · Photo ${i + 1}`}
              aria-current={i === active}
              className="grid size-6 cursor-pointer place-items-center"
            >
              <span className={cn("block h-1.5 rounded-full transition-all duration-300", i === active ? "w-5 bg-pv-gold-deep" : "w-1.5 bg-pv-gold/50")} />
            </button>
          ))}
        </div>
      )}
      <p lang="km" className="mt-2 text-xs leading-[1.7] text-pv-ink-soft">អូសដើម្បីមើលបន្ត · ចុចលើរូបដើម្បីពង្រីក</p>
      <p lang="en" className="text-[11px] text-pv-ink-soft">Swipe for more · Tap a photo to enlarge</p>
      {open !== null && <PvLightbox photos={photos} start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

/** One photo whole, on a dimmed page; swipe or the arrows for the next, Escape or ✕ to close. */
export function PvLightbox({ photos, start, onClose }: { photos: Photo[]; start: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(start);
  const touch = useRef<number | null>(null);
  // No close() on cleanup: in development React runs this twice, and a close would fire onClose.
  // Unmounting removes the dialog anyway.
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  const step = (n: number) => setI((v) => (v + n + photos.length) % photos.length);
  const p = photos[i];
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-[#2B1218]/85 backdrop:backdrop-blur-sm"
    >
      <figure className="relative flex h-[100dvh] w-screen max-w-[480px] flex-col items-center justify-center px-4">
        <img key={p.id} src={p.url} alt={p.alt} className="bp-photo-in max-h-[78dvh] w-auto max-w-full rounded-xl border-2 border-pv-gold/80 object-contain shadow-2xl" />
        <figcaption className="mt-3 text-sm text-white/85">{toKhmerNumerals(i + 1)} / {toKhmerNumerals(photos.length)} · {i + 1} / {photos.length}</figcaption>
        <button type="button" onClick={onClose} aria-label="បិទ · Close" className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white/15 text-xl text-white hover:bg-white/25">✕</button>
        {photos.length > 1 && (
          <>
            <button type="button" onClick={() => step(-1)} aria-label="មុន · Previous" className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25">‹</button>
            <button type="button" onClick={() => step(1)} aria-label="បន្ទាប់ · Next" className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25">›</button>
          </>
        )}
      </figure>
    </dialog>
  );
}

/**
 * Days, hours, minutes and seconds until the event, in Khmer numerals with the
 * English label under each. Hidden once the time has come. Drawn after the page
 * loads (the server cannot know the guest's "now").
 */
export function PvCountdown({ date, time }: { date: string; time?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const t = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(t); };
  }, []);
  if (!date) return null;
  // The event's time in Cambodia (UTC+7).
  const target = Date.parse(`${date}T${time || "00:00"}:00+07:00`);
  const left = now === null ? null : target - now;
  if (left !== null && left <= 0) return null;
  const s = left === null ? null : Math.floor(left / 1000);
  const parts = [
    { km: "ថ្ងៃ", en: "Days", v: s === null ? null : Math.floor(s / 86400) },
    { km: "ម៉ោង", en: "Hours", v: s === null ? null : Math.floor(s / 3600) % 24 },
    { km: "នាទី", en: "Mins", v: s === null ? null : Math.floor(s / 60) % 60 },
    { km: "វិនាទី", en: "Secs", v: s === null ? null : s % 60 },
  ];
  return (
    <div role="timer" aria-label="រាប់ថយក្រោយ · Countdown" className="mx-auto mt-5 grid max-w-[300px] grid-cols-4 gap-2">
      {parts.map((p) => (
        <div key={p.en} className="rounded-xl border border-pv-gold/60 bg-pv-paper/80 px-1 py-2 shadow-[0_6px_14px_-8px_rgba(126,44,65,0.3)]">
          <div lang="km" className="font-serif text-[22px] leading-[1.6] text-pv-gold-deep tabular-nums">
            {p.v === null ? "—" : toKhmerNumerals(String(p.v).padStart(2, "0"))}
          </div>
          <div lang="en" className="font-serif text-[22px] leading-[1.6] text-pv-gold-deep tabular-nums">
            {p.v === null ? "—" : String(p.v).padStart(2, "0")}
          </div>
          <div lang="km" className="text-[11px] leading-[1.6]">{p.km}</div>
          <div lang="en" className="text-[10px] text-pv-ink-soft [html[lang=en]_&]:text-[11px] [html[lang=en]_&]:text-current">{p.en}</div>
        </div>
      ))}
    </div>
  );
}
