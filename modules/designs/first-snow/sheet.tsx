/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { Mailbox } from "./Know";
import { ART } from "./palette";
import "./scene.css";
import "./Sheet.css";

/** Pine at the upper corner of the reply and gift sheets, behind their words. */
export function FirstSnowSheetDecor() {
  return <span aria-hidden className="fs-sheet-bough"><img src={ART.bough} width={760} height={570} alt="" loading="lazy" /></span>;
}

export const FirstSnowCloseIcon = () => <CloseIcon size={20} />;

/** A reply that has been taken: the letter goes into the mailbox and its flag goes up. */
export const FirstSnowThanks = () => <Mailbox posted />;
