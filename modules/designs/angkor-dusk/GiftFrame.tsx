import { AdLotus, Stone } from "./art";
import "./GuestSheets.css";

/** A shallow stone surround with a lotus at each lower corner. It stays outside the card's white margin, clear of the payment code. */
export function DuskGiftFrame() {
  return (
    <span aria-hidden className="ad-gift-frame">
      <Stone light={false} />
      <AdLotus className="absolute -bottom-5 -left-6 w-12" />
      <AdLotus className="absolute -right-6 -bottom-5 w-12 -scale-x-100" />
    </span>
  );
}
