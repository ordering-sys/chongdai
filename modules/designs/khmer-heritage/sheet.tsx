/* eslint-disable @next/next/no-img-element -- static design art */
import "./Sheet.css";
import { CrestRule, Rosette } from "./art";
import { KhCloseIcon } from "./icons";
import { ART, KH } from "./palette";

/**
 * Khmer Heritage's RSVP and gift sheets, as stationery from the same set
 * (Sheet.css): the gilded crest between gold rules at the head, a spray of
 * golden shower tucked into the top corner, and the gift KHQR in a carved teak
 * frame with a gold fillet and a kbach rosette at each corner.
 */
export function KhSheetDecor() {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-3.5 flex justify-center">
        <CrestRule crestClassName="w-[15px]" />
      </span>
      <img src={ART.spraySmall} alt="" aria-hidden className="kh-sheet-flower pointer-events-none absolute -top-7 -left-8 w-24 -scale-x-100 rotate-[8deg] drop-shadow-[0_8px_12px_rgba(48,37,28,0.25)]" />
    </>
  );
}

export function KhSheetClose() {
  return <KhCloseIcon size={18} />;
}

/**
 * The KHQR's frame: carved teak with a gold fillet round the ivory card that
 * holds the code, and a gilded rosette at each corner. Everything sits outside
 * the card: the code and its quiet zone are never covered, so it scans as the
 * host made it.
 */
export function KhGiftQrFrame() {
  return (
    <span aria-hidden className="pointer-events-none absolute -inset-4 z-10">
      <span
        className="absolute inset-0 rounded-[18px]"
        style={{
          padding: 9,
          backgroundColor: KH.rosewood,
          backgroundImage: `linear-gradient(135deg, rgba(255,214,160,0.22), transparent 45%, rgba(10,4,2,0.4)), url(${ART.teak})`,
          backgroundSize: "auto, cover",
          boxShadow: `0 0 0 1px ${KH.gold}, inset 0 0 0 1px rgba(255,214,160,0.25), 0 14px 30px -12px rgba(48,37,28,0.5)`,
          WebkitMask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
        }}
      />
      {/* The gold fillet on the frame's inner edge, just outside the card. */}
      <span className="absolute inset-[9px] rounded-[10px]" style={{ boxShadow: `0 0 0 1px ${KH.champagne}` }} />
      {["top-0 left-0 -translate-x-1/3 -translate-y-1/3", "top-0 right-0 translate-x-1/3 -translate-y-1/3", "bottom-0 left-0 -translate-x-1/3 translate-y-1/3", "right-0 bottom-0 translate-x-1/3 translate-y-1/3"].map((at) => (
        <Rosette key={at} className={`absolute ${at} w-6`} />
      ))}
    </span>
  );
}
