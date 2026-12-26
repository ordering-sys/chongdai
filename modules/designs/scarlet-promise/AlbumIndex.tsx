"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";
import { Photo, useHeldPage, useNumerals, usePhotographs } from "./Photographs";

/**
 * Every photograph small, in the host's own order. Choosing one closes the index and unrolls
 * the handscroll to it. A native modal dialog, so Escape closes it and the focus goes back to
 * the button that opened it.
 */
export function AlbumIndex({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { shots, index, choose } = usePhotographs();
  const { km, num } = useNumerals();
  const box = useRef<HTMLDialogElement>(null);
  useHeldPage(open);
  useEffect(() => {
    const el = box.current;
    if (!el || el.open === open) return;
    if (!open) return el.close();
    el.showModal();
    el.querySelector<HTMLElement>('[aria-current="true"]')?.focus();
  }, [open]);

  return (
    <dialog ref={box} aria-labelledby="sp-index-title" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} className="sp-index">
      {open && (
        <div className="sp-index-in">
          <div className="flex items-center justify-between gap-4 pb-3">
            <h3 id="sp-index-title">
              <span lang="km" className="block font-moul text-[18px] leading-[1.95]">រូបទាំងអស់</span>
              <span lang="en" className={cn(serif.className, "block text-[30px] leading-[1.2]")}>All photos</span>
            </h3>
            <button type="button" onClick={onClose} aria-label={km ? "បិទ" : "Close"} className="sp-key"><CloseIcon size={22} /></button>
          </div>
          <div data-lenis-prevent className="sp-index-list">
            <ul className="sp-thumbs">
              {shots.map((shot, i) => (
                <li key={shot.id}>
                  <button type="button" aria-current={i === index || undefined} aria-label={km ? `រូបទី${num(i + 1)}` : `Photo ${i + 1}`} onClick={() => { choose(i); onClose(); }} className="sp-thumb">
                    <Photo src={shot.src} alt="" className="size-full object-cover object-[50%_30%]" />
                    <span aria-hidden className={cn("lang-both", !km && serif.className)}>{num(i + 1)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  );
}
