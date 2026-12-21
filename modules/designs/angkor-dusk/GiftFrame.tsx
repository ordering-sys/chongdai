import { AdLotus } from "./art";
import "./GuestSheets.css";

/** Keep the entire white margin around the uploaded payment image clear. */
export function DuskGiftFrame() {
  return (
    <span aria-hidden className="ad-gift-frame pointer-events-none absolute -inset-1.5 rounded-[19px] border border-[#d8a96f]/70">
      {[false, true].map(right => (
        <span key={String(right)} className={right ? "absolute inset-0 -scale-x-100" : "absolute inset-0"}>
          <svg viewBox="0 0 88 88" className="absolute -top-3 -left-3 w-[33%] fill-[#e1b376] stroke-[#683f27] stroke-[.65]">
            <path d="M12 84Q8 44 9 27Q10 10 27 9Q44 8 84 12Q46 12 29 14Q14 15 14 29Z"/>
            <path d="M15 15Q14 4 3 1Q1 13 15 15M14 13Q15 1 29 1Q24 12 14 13M13 14Q1 15 1 29Q12 24 13 14"/>
            <path d="M22 12Q34-5 48 6Q36 5 30 12M12 22Q-5 34 6 48Q5 36 12 30"/>
            <circle cx="14" cy="14" r="4" fill="#642641" stroke="#ffe2a7"/>
          </svg>
          <AdLotus className="absolute -bottom-2 -left-2 w-6 -rotate-12 saturate-[.8]" />
        </span>
      ))}
    </span>
  );
}
