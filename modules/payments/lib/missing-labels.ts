import type { MissingDetail } from "./invitation-checks";

/**
 * A short prompt for each missing detail, shown as a chip in the editor and on the pay page (`MissingDetails`).
 */
type Labels = Record<MissingDetail, string>;

const en: Labels = {
  names: "Add both names",
  name: "Add the name",
  date: "Add the event date",
  time: "Add the start time",
  venue: "Add the venue name",
  address: "Add the address",
  schedule: "Add program events",
  photos: "Add a photo",
  music: "Choose a song",
  giftNote: "Write the gift note in both languages",
};

const km: Labels = {
  names: "បំពេញឈ្មោះទាំងពីរ",
  name: "បំពេញឈ្មោះ",
  date: "បំពេញកាលបរិច្ឆេទកម្មវិធី",
  time: "បំពេញម៉ោងចាប់ផ្ដើម",
  venue: "បំពេញឈ្មោះទីកន្លែង",
  address: "បំពេញអាសយដ្ឋាន",
  schedule: "បន្ថែមកម្មវិធី",
  photos: "បន្ថែមរូបថត",
  music: "ជ្រើសរើសបទចម្រៀង",
  giftNote: "បំពេញសារចំណងដៃជាភាសាទាំងពីរ",
};

export const missingLabels = { en, km };
