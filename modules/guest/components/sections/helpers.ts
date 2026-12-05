import type { EventType, Invitation, Photo } from "@/lib/mock-data";

/** The formal invitation sentence, per event type, in both languages. */
const INVITE_TEXT: Record<EventType, { km: string; en: string }> = {
  wedding: {
    km: "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមពិធីអាពាហ៍ពិពាហ៍ កូនប្រុស និងកូនស្រី របស់យើងខ្ញុំ",
    en: "Together with their families, we joyfully invite you to the wedding of",
  },
  engagement: {
    km: "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមពិធីភ្ជាប់ពាក្យ កូនប្រុស និងកូនស្រី របស់យើងខ្ញុំ",
    en: "Together with their families, we joyfully invite you to the engagement of",
  },
};

export const inviteText = (eventType: EventType) => INVITE_TEXT[eventType];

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
