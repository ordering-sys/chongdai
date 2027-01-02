/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./Sheet.css";

/** The daisy under its satin knot, beside the title of the reply and gift sheets. */
export function BalloonSkySheetDecor() {
  return (
    <span aria-hidden className="bs-sheet-flower">
      <img src={ART.daisy} alt="" loading="lazy" />
      <img src={ART.knot} alt="" loading="lazy" />
    </span>
  );
}

export const BalloonSkyCloseIcon = () => <CloseIcon size={20} />;

/** A reply that has been taken: three balloons go up on their strings and stay (Sheet.css). */
export function BalloonSkyThanks() {
  return (
    <span aria-hidden className="bs-thanks">
      <img src={ART["b-lemon"]} alt="" />
      <img src={ART["b-blue"]} alt="" />
      <img src={ART["b-pink"]} alt="" />
    </span>
  );
}
