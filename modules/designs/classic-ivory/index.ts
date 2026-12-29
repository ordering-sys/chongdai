import type { DesignManifest } from "../types";
import { IvoryBar, IvoryMusicIcon } from "./Bar";
import { IvoryCoverCard, IvoryCoverContent, IvoryCoverFrame } from "./Cover";
import { IvoryCloseIcon, IvorySheetDecor } from "./sheet";
import { classicIvoryThumb } from "./Thumb";

export const classicIvory: DesignManifest = {
  id: "classic-ivory",
  nameEn: "Classic Ivory",
  eventTypes: ["wedding"],
  thumb: classicIvoryThumb,
  plainCover: { Frame: IvoryCoverFrame, Content: IvoryCoverContent },
  CoverCard: IvoryCoverCard,
  chrome: { tone: "light", Bar: IvoryBar, MusicIcon: IvoryMusicIcon, outline: "transparent", sheet: { Decor: IvorySheetDecor, CloseIcon: IvoryCloseIcon, copyQr: true } },
};
