import { eventType as eventTypeInfo, type EventType } from "@/lib/event-types";
import type { Invitation, Photo } from "@/lib/mock-data";

/** The formal invitation sentence, per event type, in both languages (from lib/event-types.ts). */
export const inviteText = (type: EventType) => {
  const t = eventTypeInfo(type);
  return { km: t.inviteKm, en: t.inviteEn };
};

/** Last word of an English name ("Sok Dara" → "Dara"), as used in "Dara & Sophea". */
export const shortName = (full: string) => full.split(" ").at(-1) || full;

/** The cover photo, if any: the chosen cover, else the first photo. */
export function coverPhoto(inv: Invitation, photos: Photo[]) {
  return photos.find((p) => p.id === inv.coverPhotoId) ?? photos[0];
}

/** Photos in gallery order: the cover leads, the rest follow. */
export function galleryPhotos(inv: Invitation, photos: Photo[]) {
  const cover = coverPhoto(inv, photos);
  return cover ? [cover, ...photos.filter((p) => p.id !== cover.id)] : photos;
}

/** True when the host has placed a map pin. */
export const hasMapPin = (inv: Invitation) => !(inv.lat === 0 && inv.lng === 0);
