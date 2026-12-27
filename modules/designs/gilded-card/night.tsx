import "./night.css";

/** The midnight navy the card is set in, and the inks used on it. */
export const NIGHT = "#1F2A44";
export const NIGHT_DEEP = "#121A2E";
export const BLUSH = "#E9B7BC";
/** Gold for text on the ivory card: the bright gold (#B08D3C) is ~2.9:1 there, too pale to read; this is ~4.7:1. Rules and ornaments keep the bright gold. */
export const GOLD_INK = "#8A6A24";

/** The navy cloth round the column while the doors are up (the page then takes the whole window, ./scene.css), and behind the bar. */
export function GildedBackdrop() {
  return (
    <div
      className="absolute inset-0"
      style={{ background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(246,223,164,0.14), transparent 70%), radial-gradient(ellipse 80% 85% at 50% 50%, transparent 55%, rgba(5,8,18,0.55)), ${NIGHT} url(/templates/gilded-card/cloth.webp) 0 0 / 420px` }}
    />
  );
}
