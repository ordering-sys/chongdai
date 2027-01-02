import type { DesignManifest } from "../types";
import { BalloonSkyBackdrop } from "./Backdrop";
import { BalloonSkyBar } from "./Bar";
import { BalloonSkyCoverCard } from "./Cover";
import { balloonSkyDoors } from "./Doors";
import { MusicIcon } from "./icons";
import { BalloonSkyCloseIcon, BalloonSkySheetDecor, BalloonSkyThanks } from "./sheet";
import { balloonSkyThumb } from "./Thumb";

export const birthdayBalloonSky: DesignManifest = {
  id: "birthday-balloon-sky",
  nameEn: "Balloon Sky",
  eventTypes: ["birthday"],
  thumb: balloonSkyThumb,
  // Two bunches of balloons tied to the basket's rail: the strings run out until their beads catch (Doors.tsx).
  doors: balloonSkyDoors,
  CoverCard: BalloonSkyCoverCard,
  chrome: {
    tone: "light",
    Bar: BalloonSkyBar,
    MusicIcon,
    Backdrop: BalloonSkyBackdrop,
    outline: "#8CC9EC",
    sheet: { Decor: BalloonSkySheetDecor, CloseIcon: BalloonSkyCloseIcon, Thanks: BalloonSkyThanks, copyQr: true },
  },
  // `scroll` is left to the app: its own Lenis on the wheel, the natural scroll of a finger.
};
