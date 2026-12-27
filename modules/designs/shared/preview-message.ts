import type { Lang } from "@/lib/dictionary";
import type { Invitation, Photo } from "@/lib/mock-data";

/** The part of the invitation a preview scrolls to: a `data-preview-section`, the end, or the top. */
export type PreviewTarget = "card" | "venue" | "schedule" | "gallery" | "end" | null;

/** What `DevicePreview` sends to the page in its frame (`/preview`) each time the draft changes. */
export type PreviewMessage = {
  type: "chongdai:preview";
  invitation: Invitation;
  photos: Photo[];
  url: string;
  lang: Lang;
  target: PreviewTarget;
};

/** Sent by the framed page once it can receive the draft. */
export const PREVIEW_READY = "chongdai:preview-ready";
