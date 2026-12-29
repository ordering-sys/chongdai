import type { DesignManifest } from "../types";
import { JasmineBar } from "./Bar";
import { JasmineCoverCard, JasmineCoverContent, JasmineCoverFrame } from "./Cover";
import { JasmineCloseIcon, JasmineSheetDecor } from "./sheet";
import { modernMinimalThumb } from "./Thumb";

export const modernMinimal: DesignManifest = {
  id: "modern-minimal",
  nameEn: "Modern Minimal",
  eventTypes: ["wedding"],
  thumb: modernMinimalThumb,
  plainCover: { Frame: JasmineCoverFrame, Content: JasmineCoverContent },
  CoverCard: JasmineCoverCard,
  chrome: { tone: "light", Bar: JasmineBar, sheet: { Decor: JasmineSheetDecor, CloseIcon: JasmineCloseIcon } },
};
