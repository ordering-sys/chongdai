"use client";

import type { ReactNode } from "react";
import { PhotographsProvider as Provider, type Shot, type ViewerLook } from "@/modules/designs/shared/Photographs";
import { ChevronIcon, CloseIcon, MissingIcon, ZoomIcon } from "./icons";

export { Photo, useNumerals, usePhotographs } from "@/modules/designs/shared/Photographs";

/** The shared full-screen viewer in Balloon Sky's night blue and ivory. */
const LOOK: ViewerLook = {
  dialog: "bs-viewer bg-[#102A42] text-[#FFF9EC] backdrop:bg-[#102A42]/90",
  knob: "bs-knob",
  ring: "focus-visible:outline-[#FFF9EC]",
  missing: "bs-missing",
  Chevron: ChevronIcon,
  Close: CloseIcon,
  Zoom: ZoomIcon,
  Missing: MissingIcon,
};

export const PhotographsProvider = ({ shots, children }: { shots: Shot[]; children: ReactNode }) => (
  <Provider shots={shots} look={LOOK}>
    {children}
  </Provider>
);
