import "./night.css";

/**
 * The night the Gilded card is set in, a mix of Sapphire Night's mood and Blush
 * Pavilion's softness, drawn for this design (gradients only, no images): deep
 * navy, a moon glow above the card, a blush glow at the horizon and stars that
 * twinkle. Decorative only.
 */
export const NIGHT = "#1F2A44";
export const NIGHT_DEEP = "#121A2E";
export const BLUSH = "#E9B7BC";
/** Gold for text on the ivory card: the bright gold (#B08D3C) is ~2.9:1 there, too pale to read; this is ~4.7:1. Rules and ornaments keep the bright gold. */
export const GOLD_INK = "#8A6A24";

/**
 * The night around the invitation on wide screens: deep navy, a moon glow, a
 * soft gold halo behind the column, a blush horizon, stars and film grain, a
 * vignette. Nothing else: the invitation itself is the only thing on the screen.
 */
export function GildedBackdrop() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: [
          "radial-gradient(ellipse 30% 70% at 50% 45%, rgba(246,223,164,0.10), transparent 70%)",
          "radial-gradient(ellipse 60% 30% at 50% 0%, rgba(246,223,164,0.16), transparent 70%)",
          `radial-gradient(ellipse 90% 30% at 50% 100%, ${BLUSH}38, transparent 70%)`,
          `linear-gradient(180deg, ${NIGHT_DEEP}, ${NIGHT} 50%, #2A3350)`,
        ].join(", "),
      }}
    >
      <span className="gc-stars absolute inset-0" />
      <span className="gc-stars gc-stars-b absolute inset-0" />
      <span className="gc-grain absolute inset-0" />
      <span className="absolute inset-0" style={{ background: "radial-gradient(ellipse 75% 85% at 50% 50%, transparent 55%, rgba(5,8,18,0.6))" }} />
    </div>
  );
}

export function GildedNight() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        background: [
          "radial-gradient(ellipse 70% 28% at 50% 0%, rgba(246,223,164,0.28), transparent 70%)",
          `radial-gradient(ellipse 90% 30% at 50% 100%, ${BLUSH}40, transparent 70%)`,
          `linear-gradient(180deg, ${NIGHT_DEEP}, ${NIGHT} 40%, #2A3350 75%, #3A3550)`,
        ].join(", "),
      }}
    >
      <span className="gc-stars absolute inset-0" />
      <span className="gc-stars gc-stars-b absolute inset-0" />
      {/* A faint film grain that flickers, as on a projected film. */}
      <span className="gc-grain absolute inset-0" />
    </span>
  );
}
