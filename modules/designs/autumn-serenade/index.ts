import type { DesignManifest } from "../types";
import { AutumnSerenadeBackdrop } from "./Backdrop";
import { AutumnSerenadeBar, AutumnSerenadeMusicIcon } from "./Bar";
import { AutumnSerenadeCoverCard, AutumnSerenadeNoFrame, AutumnSerenadePlainCover } from "./cover";
import { autumnSerenadeDoors } from "./Doors";
import { AsGiftQrFrame, AsSheetClose, AsSheetDecor } from "./sheet";
import { autumnSerenadeThumb } from "./Thumb";

export const autumnSerenade: DesignManifest = {
  id: "autumn-serenade",
  nameEn: "Autumn Serenade",
  eventTypes: ["wedding", "engagement"],
  thumb: autumnSerenadeThumb,
  // The First Breeze: clear doors over a portrait whose glass is covered with maple leaves, part of the page (opening.css).
  doors: autumnSerenadeDoors,
  CoverCard: AutumnSerenadeCoverCard,
  plainCover: { Frame: AutumnSerenadeNoFrame, Content: AutumnSerenadePlainCover },
  // Walnut bar with a brass rule, ivory keys for the music, guest-book sheets (Sheet.css), the music room round the column.
  chrome: {
    tone: "light",
    Bar: AutumnSerenadeBar,
    MusicIcon: AutumnSerenadeMusicIcon,
    Backdrop: AutumnSerenadeBackdrop,
    outline: "#43291F",
    GiftQrFrame: AsGiftQrFrame,
    sheet: { Decor: AsSheetDecor, CloseIcon: AsSheetClose, copyQr: true },
  },
  // The app's own Lenis, a legato glide on the wheel; fingers keep their natural scroll.
  scroll: { lerp: 0.085, wheelMultiplier: 0.9 },
};
