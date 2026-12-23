/* eslint-disable @next/next/no-img-element -- static design art */
import "./Sheet.css";
import { Scallop, TideLine } from "./art";
import { OvCloseIcon } from "./icons";
import { ART, OV } from "./palette";

/**
 * Ocean Vows' RSVP and gift sheets, as pearl stationery from the same set
 * (Sheet.css): a coastal header with the scallop between two tide lines, a
 * hibiscus tucked into the top corner, and the gift KHQR in a mother-of-pearl frame.
 */
export function OvSheetDecor() {
  return (
    <>
      <span aria-hidden className="ov-sheet-crest pointer-events-none absolute inset-x-0 top-3 flex items-center justify-center gap-2" style={{ color: OV.champagneInk }}>
        <TideLine className="w-16 -scale-x-100" />
        <Scallop className="w-7" strokeWidth={2.6} />
        <TideLine className="w-16" />
      </span>
      <img src={ART.hibiscusSmall} alt="" aria-hidden className="ov-sheet-flower pointer-events-none absolute -top-5 -left-6 w-24 -rotate-12 drop-shadow-[0_8px_12px_rgba(18,63,75,0.2)]" />
    </>
  );
}

export function OvSheetClose() {
  return <OvCloseIcon size={18} />;
}

/**
 * The KHQR's mother-of-pearl frame: a nacre ring around the ivory card that
 * holds the code, with a pearl at each corner. Everything sits outside the card;
 * the code and its quiet zone are never covered, so it scans as the host made it.
 */
export function OvGiftQrFrame() {
  return (
    <span aria-hidden className="pointer-events-none absolute -inset-[14px] z-10">
      <span
        className="absolute inset-0 rounded-[24px]"
        style={{
          padding: 7,
          background: "conic-gradient(from 200deg, #f7efe6, #e2f1ee, #f2e0dc, #fbf7ee, #d9eee8, #efe2cc, #f7efe6)",
          boxShadow: `0 0 0 1px ${OV.champagne}, inset 0 0 0 1px rgba(255,255,255,0.8), 0 14px 30px -12px rgba(18,63,75,0.35)`,
          WebkitMask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
        }}
      />
      {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "right-0 bottom-0"].map((at) => (
        <span key={at} className={`absolute ${at} size-3.5 -translate-x-[1px] rounded-full`} style={{ background: "radial-gradient(circle at 36% 30%, #fff, #efe8de 55%, #c9c0b2)", boxShadow: "0 1px 2px rgba(18,63,75,0.25)" }} />
      ))}
    </span>
  );
}
