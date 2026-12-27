"use client";
/* eslint-disable @next/next/no-img-element -- guest photos use signed URLs */

import { createContext, useContext, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronRightIcon, CloseIcon } from "@/components/ui/Icons";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { AdLotus } from "./art";

const OpenPhoto = createContext<(index: number) => void>(() => {});
type Photo = { src: string; alt: string };

/**
 * A photograph in its stone window; a tap shows it on the full screen. The window takes the
 * photograph's own shape, so nothing of it is ever cut away. Without `src` its turn has not come yet.
 */
export function Print({ index = 0, src, alt, priority, children }: { index?: number; src?: string; alt: string; priority?: boolean; children?: ReactNode }) {
  const open = useContext(OpenPhoto);
  const { lang } = useLanguage();
  const [shape, setShape] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const measure = (img: HTMLImageElement | null) => {
    if (!img?.naturalWidth) {
      if (priority && img?.complete) setFailed(true);
      return;
    }
    const r = Math.min(3.6, Math.max(0.5, img.naturalWidth / img.naturalHeight));
    setShape((was) => (was === r ? was : r));
  };
  return (
    <figure className="ad-window" style={shape ? ({ "--r": shape.toFixed(4) } as CSSProperties) : undefined}>
      <span aria-hidden className="ad-recess" />
      <button type="button" aria-haspopup="dialog" aria-label={lang === "km" ? `មើលរូបភាពទី${toKhmerNumerals(index + 1)} ពេញអេក្រង់` : `View photo ${index + 1} full screen`} className="ad-print" onClick={() => open(index)}>
        {/* The photograph may have come before React did, and then never says so again. */}
        {failed && <AdLotus className="ad-print-none" />}
        {src && !failed && <img ref={measure} src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" onLoad={(e) => measure(e.currentTarget)} onError={() => setFailed(true)} />}
      </button>
      {children}
    </figure>
  );
}

export function PhotoViewer({ photos, children }: { photos: Photo[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const km = useLanguage().lang === "km";
  const count = photos.length;
  const photo = photos[index];
  const counter = `${index + 1} / ${count}`;
  const move = (step: number) => setIndex(i => (i + step + count) % count);
  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };

  return (
    <OpenPhoto.Provider value={open}>
      {children}
      {photo && (
        <dialog ref={dialog} aria-label={km ? "រូបភាព" : "Photo preview"} data-lenis-prevent
          className="ad-photo-dialog m-auto max-h-none max-w-none bg-transparent p-0 text-[#ffe4a8] backdrop:bg-[#20122b]/95"
          onClick={event => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onKeyDown={event => {
            if (event.key === "ArrowRight") move(1);
            if (event.key === "ArrowLeft") move(-1);
          }}
          onTouchStart={({ touches }) => {
            touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = changedTouches[0].clientX - start.x;
            if (Math.abs(dx) > Math.max(44, Math.abs(changedTouches[0].clientY - start.y))) move(dx < 0 ? 1 : -1);
          }}>
          <button type="button" aria-label={km ? "បិទ" : "Close"} onClick={() => dialog.current?.close()}
            className="absolute top-0 right-0"><CloseIcon size={20} /></button>
          <img key={photo.src} src={photo.src} alt={photo.alt} className="ad-enlarged" />
          {count > 1 && <>
            <button type="button" aria-label={km ? "រូបមុន" : "Previous photo"} onClick={() => move(-1)}
              className="absolute left-0 rotate-180"><ChevronRightIcon size={21} /></button>
            <button type="button" aria-label={km ? "រូបបន្ទាប់" : "Next photo"} onClick={() => move(1)}
              className="absolute right-0"><ChevronRightIcon size={21} /></button>
          </>}
          <output className="absolute inset-x-0 bottom-0 text-center text-base leading-[44px] tabular-nums pointer-events-none">
            {km ? toKhmerNumerals(counter) : counter}
          </output>
        </dialog>
      )}
    </OpenPhoto.Provider>
  );
}
