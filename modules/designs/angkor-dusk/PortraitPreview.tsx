"use client";
/* eslint-disable @next/next/no-img-element -- guest photos use signed URLs */

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { ChevronRightIcon, CloseIcon } from "@/components/ui/Icons";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";

const OpenPhoto = createContext<(index: number) => void>(() => {});
type Photo = { src: string; alt: string };

export function PortraitPreview({ index = 0, src, alt, priority, imageClass = "ring-[#eac589]" }: Photo & {
  index?: number; priority?: boolean; imageClass?: string;
}) {
  const open = useContext(OpenPhoto);
  const { lang } = useLanguage();
  return (
    <button type="button" aria-haspopup="dialog" aria-label={lang === "km" ? "មើលរូបភាពធំ" : "View full photo"}
      className="block max-w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#ffe4a8]"
      onClick={() => open(index)}>
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={`block h-auto w-auto max-w-full object-contain ring-1 ${imageClass}`} />
    </button>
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
