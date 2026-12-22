import "./Sheet.css";
import { RumdulCorner, RumdulSprig } from "./flora";
import { GcSheetCue } from "./sheet-cue";

/**
 * Gilded Card's RSVP and gift sheets, drawn as another card from the same set:
 * ivory paper with the card's double gold rule (Sheet.css), a rumdul sprig at
 * the head, and the gift KHQR held between two rumdul sprays, like the opening photo.
 */

const GOLD = "#B08D3C";

/**
 * The head of the sheet: a rumdul sprig between two fine gold rules, and a band
 * of light that crosses the paper once as the sheet comes up, like a card turned
 * under a lamp. Each time the sheet opens, the sprig opens out from its middle and
 * the rules draw out from it (Sheet.css).
 */
export function GcSheetDecor() {
  return (
    <>
      <GcSheetCue />
      <span aria-hidden className="gc-sheet-crest pointer-events-none absolute inset-x-0 top-[10px] flex items-end justify-center gap-2">
        <span className="gc-sheet-rule mb-[3px] h-px w-[22%] origin-right" style={{ background: `linear-gradient(to left, ${GOLD}, transparent)` }} />
        <span className="gc-sheet-sprig"><RumdulSprig width={96} /></span>
        <span className="gc-sheet-rule mb-[3px] h-px w-[22%] origin-left" style={{ background: `linear-gradient(to right, ${GOLD}, transparent)` }} />
      </span>
      <span aria-hidden className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        <span className="gc-sheet-sweep absolute -inset-y-1/4 -left-full w-full -skew-x-12" />
      </span>
    </>
  );
}

/** The close mark: a fine engraved cross in the card's line weight. */
export function GcCloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  );
}

/** How far the sprays reach out round the QR card. Kept under the sheet's own gaps (20 px margin + 10 px to the caption). */
const QR_REACH = 28;

/**
 * The gift KHQR tucked between two rumdul sprays at opposite corners, like the
 * opening photo in its wreath. The frame is cut out where the QR card sits
 * (an even-odd clip-path with a hole the card's size), so the flowers only show
 * round its edge, as if tucked behind it, and never cover the code: a tightly
 * cropped KHQR still scans.
 */
export function GcGiftQrFrame() {
  const r = `${QR_REACH}px`;
  const far = `calc(100% - ${r})`;
  const hole = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${r} ${r}, ${r} ${far}, ${far} ${far}, ${far} ${r}, ${r} ${r})`;
  return (
    <span aria-hidden className="pointer-events-none absolute z-10" style={{ inset: -QR_REACH, clipPath: hole }}>
      <RumdulCorner size={72} className="gc-qr-spray top-0 left-0" />
      <RumdulCorner size={72} className="gc-qr-spray right-0 bottom-0 rotate-180" />
    </span>
  );
}
