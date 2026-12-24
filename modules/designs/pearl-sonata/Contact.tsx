"use client";

import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { CheckIcon, EnlargeIcon, SideIcon, SwapIcon } from "./icons";
import type { Side } from "./pair";
import { Photo, useNumerals, usePhotographs } from "./Photographs";

/**
 * The contact sheet: every photograph small, in the host's own order, with its number. For one
 * side of the locket the photo there now is ringed and the one opposite is marked, because
 * choosing it makes the two change places. `all`: a tap only shows the photo whole.
 * `onSide`: beside the locket, where the side is picked on the sheet itself.
 */
export function Contact({ side, all = false, onSide, onDone }: { side: Side; all?: boolean; onSide?: (side: Side) => void; onDone?: () => void }) {
  const { shots, pair, choose, enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const label = (i: number) => {
    const name = km ? `រូបទី${num(i + 1)}` : `Photo ${i + 1}`;
    if (all) return km ? `មើល${name} ពេញអេក្រង់` : `View photo ${i + 1} full screen`;
    if (pair[side] === i) return km ? `${name} កំពុងបង្ហាញ` : `${name}, shown now`;
    if (pair[side ? 0 : 1] === i) return km ? `${name} នៅម្ខាងទៀត ប្ដូរកន្លែងគ្នា` : `${name}, on the other side: swap them`;
    return name;
  };
  return (
    <>
      {onSide && (
        <div role="group" aria-label={km ? "ជ្រើសរើសម្ខាង" : "Which side"} className="mb-4 grid grid-cols-2 gap-2.5">
          {([0, 1] as const).map((s) => (
            <button key={s} type="button" aria-pressed={side === s} onClick={() => onSide(s)} className="ps-btn ps-btn-choice">
              <SideIcon side={s ? "right" : "left"} size={23} />
              <span lang="km" className="leading-[1.75]">{s ? "ខាងស្ដាំ" : "ខាងឆ្វេង"}</span>
              <span lang="en">{s ? "Right" : "Left"}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="ps-thumbs">
        {shots.map((shot, i) => {
          const now = !all && pair[side] === i, opposite = !all && pair[side ? 0 : 1] === i;
          return (
            <li key={shot.id}>
              <button
                type="button"
                aria-pressed={all ? undefined : now}
                aria-haspopup={all ? "dialog" : undefined}
                aria-label={label(i)}
                onClick={() => { if (all) return enlarge(i); onDone?.(); choose(side, i); }}
                className="ps-thumb"
              >
                <Photo src={shot.src} alt="" />
                {(now || opposite || all) && <span aria-hidden className={cn("ps-thumb-mark", now && "ps-thumb-now")}>{all ? <EnlargeIcon size={16} /> : now ? <CheckIcon size={17} /> : <SwapIcon size={17} />}</span>}
                <span aria-hidden className={cn("lang-both ps-thumb-no", !km && serif.className)}>{num(i + 1)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
