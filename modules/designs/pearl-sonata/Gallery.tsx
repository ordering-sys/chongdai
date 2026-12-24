"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Contact } from "./Contact";
import { ease, going } from "./film";
import { serif } from "./fonts";
import { ChevronIcon, CloseIcon, EnlargeIcon, IndexIcon, SideIcon, SwapIcon } from "./icons";
import { Locket } from "./Locket";
import type { Side } from "./pair";
import { useHeldPage, useNumerals, usePhotographs } from "./Photographs";
import { Settle } from "./Settle";
import { Both, Heading } from "./text";

/** From here the contact sheet stands beside the locket, on the guest page (theme.css). */
const BESIDE = "(min-width: 900px)";

/**
 * "The Memory Locket". The guest puts any two of the couple's photographs beside each other.
 * It opens as it comes up the page and folds a little as it goes, but it is never held on
 * screen, takes no wheel and changes no photograph by itself: only a tap does. Without photos
 * only the anchor stays, for the editor.
 */
export function Gallery({ initials }: { initials: string[] }) {
  const { shots, pair, swap, turn, said, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const reduced = useReducedMotion();
  const ground = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  /** The side being chosen for, and what the sheet is showing: that choice, or every photograph to look at. */
  const [side, setSide] = useState<Side>(0);
  const [sheet, setSheet] = useState<"choose" | "all" | null>(null);
  const n = shots.length, many = n > 2;
  useHeldPage(sheet !== null);

  // The locket unfolds and the satin behind it drifts, with the scroll, both ways.
  useEffect(() => {
    const el = ground.current;
    if (!el || reduced || n === 0) return;
    const satin = el.querySelector<HTMLElement>(".ps-drape > i")!, box = el.querySelector<HTMLElement>(".ps-locket")!;
    const halves = [...box.querySelectorAll<HTMLElement>(".ps-half")], shade = box.querySelector<HTMLElement>(".ps-locket-shadow")!;
    const fold = (angle: number) => {
      halves.forEach((half, i) => { half.style.transform = angle < 0.05 ? "" : `rotateY(${i ? -angle : angle}deg)`; });
      shade.style.transform = `scaleX(${Math.cos((angle * Math.PI) / 180)})`;
    };
    const stops = [
      going(el, { from: 1, to: 0 }, { draw: (at) => { satin.style.transform = `translate3d(0, ${(at - 0.5) * 16}%, 0) scale(${1.12 - 0.08 * at})`; }, lag: 60 }),
      // Coming in over the lower edge it is nearly closed; it is flat long before it is in the middle.
      going(box, { from: 1.02, to: -0.02 }, { draw: (at) => fold(64 * (1 - ease(0, 0.42, at)) + 38 * ease(0.8, 1, at)) }),
    ];
    return () => { stops.forEach((stop) => stop()); for (const part of [satin, shade, ...halves]) part.style.transform = ""; };
  }, [reduced, n]);

  // The pairs either side of this one, ready before they are asked for.
  useEffect(() => {
    const el = ground.current, at = pair[0] ?? pair[1];
    if (!el || !many || at === null) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const first = Math.floor(at / 2) * 2;
      for (const i of [first + 2, first + 3, first - 2, first - 1]) { const shot = shots[(i + n) % n]; if (shot) new Image().src = shot.src; }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [pair, shots, many, n]);

  if (n === 0) return <><div id="ps-photos" /><div data-preview-section="gallery" /></>;

  /** The button says which side (`data-side`). Beside the locket the sheet is already there, and only takes the focus. */
  const choose = (e: MouseEvent<HTMLButtonElement>) => {
    setSide(e.currentTarget.dataset.side === "1" ? 1 : 0);
    const beside = panel.current;
    if (beside?.offsetParent && window.matchMedia(BESIDE).matches) {
      beside.querySelector<HTMLElement>(".ps-thumb")?.focus();
    } else {
      setSheet("choose");
      dialog.current?.showModal();
    }
  };
  const all = () => { setSheet("all"); dialog.current?.showModal(); };
  const photo = (i: number | null) => (i === null ? (km ? "ក្បាច់ផ្កាខាមេលៀ" : "an engraved camellia") : km ? `រូបទី${num(i + 1)}` : `photo ${i + 1}`);
  const shown = pair.filter((i) => i !== null);
  const sideName = (s: Side) => (km ? (s ? "ខាងស្ដាំ" : "ខាងឆ្វេង") : s ? "right" : "left");

  return (
    <section ref={ground} id="ps-gallery" aria-labelledby="ps-gallery-title" className="ps-ground ps-gallery">
      <span aria-hidden className="ps-drape"><i /></span>
      <div data-preview-section="gallery" className="absolute top-0" />
      <div className="px-6">
        <Heading id="ps-gallery-title" km="រូបភាពរបស់យើង" en="Our photographs" className="text-center" />
        <Settle><p className="ps-rise mx-auto mt-3 max-w-[330px] text-center text-[16.5px] text-balance">
          {many ? <Both km="សូមជ្រើសរើសរូបភាពពីរ ដាក់ក្នុងបន្តោងរបស់លោកអ្នក។" en="Choose any two for your locket. Only you will see them together." />
            : n === 2 ? <Both km="អនុស្សាវរីយ៍ពីរ ក្នុងបន្តោងតែមួយ។" en="Two memories in one locket." />
            : <Both km="អនុស្សាវរីយ៍មួយ ក្នុងបន្តោងតែមួយ។" en="One memory, kept in a locket." />}
        </p></Settle>
      </div>

      <div id="ps-photos" className="ps-locket-room">
        <div>
          <div role="group" aria-label={km ? "បន្តោងរូបភាព" : "Photo locket"} className="relative">
            <Locket initials={initials} />
            {([0, 1] as const).map((s) => {
              const at = pair[s];
              if (at === null) return null;
              return (
                <span key={s} data-half={s ? "right" : "left"} className="ps-over-half">
                  {/* The photograph itself does what the button under it says. */}
                  <button type="button" tabIndex={-1} aria-hidden data-side={s} onClick={many ? choose : () => enlarge(at)} className="ps-over-oval" />
                  <button type="button" aria-haspopup="dialog" aria-label={km ? `ពង្រីករូប${sideName(s)} (${photo(at)})` : `Enlarge the ${sideName(s)} photo (${photo(at)})`} onClick={() => enlarge(at)} className="ps-key ps-loupe"><EnlargeIcon size={21} /></button>
                </span>
              );
            })}
          </div>

          <div className="ps-locket-controls">
            {many && ([0, 1] as const).map((s) => (
              <button key={s} type="button" aria-haspopup="dialog" data-side={s} onClick={choose} className="ps-btn">
                <SideIcon side={s ? "right" : "left"} size={23} />
                <span lang="km" className="leading-[1.75]">{s ? "រើសរូបស្ដាំ" : "រើសរូបឆ្វេង"}<span className="sr-only"> (ឥឡូវ{photo(pair[s])})</span></span>
                <span lang="en">{s ? "Choose right" : "Choose left"}<span className="sr-only"> (now {photo(pair[s])})</span></span>
              </button>
            ))}
            {many && (
              <div className="ps-pairs">
                <button type="button" onClick={() => turn(-1)} aria-label={km ? "គូមុន" : "Previous pair"} className="ps-key ps-key-line"><ChevronIcon dir="left" size={22} /></button>
                <p className="min-w-0 flex-1 text-center">
                  <span lang="km" className="block text-[15.5px] leading-[1.8] font-semibold">{shown.map((i) => `រូបទី${num(i + 1)}`).join(" និង ")}</span>
                  <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.3]")}>{shown.length > 1 ? `Photos ${shown.map((i) => i + 1).join(" and ")}` : `Photo ${shown[0] + 1}`}</span>
                  <span className="block text-[14px] text-[#5a4350]"><Both km={`ក្នុងចំណោម ${num(n)} រូប`} en={`of ${n}`} enClass="leading-[1.4]" /></span>
                </p>
                <button type="button" onClick={() => turn(1)} aria-label={km ? "គូបន្ទាប់" : "Next pair"} className="ps-key ps-key-line"><ChevronIcon dir="right" size={22} /></button>
              </div>
            )}
            {n > 1 && (
              <button type="button" onClick={swap} className={cn("ps-btn ps-btn-line", !many && "col-span-2 mx-auto")}>
                <SwapIcon size={23} />
                <span lang="km" className="leading-[1.75]">ប្ដូរកន្លែង</span>
                <span lang="en">Swap sides</span>
              </button>
            )}
            {many && (
              <button type="button" aria-haspopup="dialog" onClick={all} className="ps-btn ps-btn-line">
                <IndexIcon size={22} />
                <span lang="km" className="leading-[1.75]">រូបទាំងអស់</span>
                <span lang="en">All photos</span>
              </button>
            )}
          </div>
          <p role="status" className="sr-only"><span lang="km">{said.km}</span><span lang="en">{said.en}</span></p>
        </div>

        {/* Computers: the contact sheet lies beside the locket. */}
        {many && <div ref={panel} className="ps-beside"><Contact side={side} onSide={setSide} /></div>}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="ps-sheet-title"
        onClose={() => setSheet(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="ps-contact-sheet"
      >
        {sheet && (
          <div className="ps-contact-in">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 id="ps-sheet-title" className="min-w-0">
                <span lang="km" className="block font-moul text-[16px] leading-[1.95]">{sheet === "all" ? "រូបភាពទាំងអស់" : side ? "រើសរូបខាងស្ដាំ" : "រើសរូបខាងឆ្វេង"}</span>
                <span lang="en" className={cn(serif.className, "block text-[25px] leading-[1.2]")}>{sheet === "all" ? "All photographs" : side ? "Choose the right photo" : "Choose the left photo"}</span>
              </h3>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className="ps-key ps-key-line"><CloseIcon size={21} /></button>
            </div>
            <Contact side={side} all={sheet === "all"} onDone={() => dialog.current?.close()} />
          </div>
        )}
      </dialog>
    </section>
  );
}
