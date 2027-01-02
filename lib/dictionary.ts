import { EVENT_TYPES } from "./event-types";
export type Lang = "km" | "en";

/**
 * Host-app UI strings. Add a key to `en` first; the `km` object must match
 * its shape, so a missing translation is a type error.
 */
const en = {
  brand: { name: "Chongdai", nameKm: "ចងដៃ" },
  common: {
    signIn: "Sign in",
    close: "Close",
    back: "Back",
    continue: "Continue",
    save: "Save",
    copy: "Copy",
    copied: "Copied",
    languageToggle: "Language",
    darkMode: "Dark mode",
  },
  picker: {
    chooseDate: "Choose a date", chooseTime: "Choose a time", today: "Today", clear: "Clear", done: "Done",
    prevMonth: "Previous month", nextMonth: "Next month", prevYear: "Previous year", nextYear: "Next year",
    hour: "Hour", minute: "Minute", period: "AM / PM", am: "AM", pm: "PM",
  },
  status: { draft: "Draft", live: "Live", paid: "Paid" },
  tier: { basic: "Basic", premium: "Premium" },
  eventType: { wedding: EVENT_TYPES.wedding.en as string, engagement: EVENT_TYPES.engagement.en as string, birthday: EVENT_TYPES.birthday.en as string },
  rsvp: { attending: "Attending", notAttending: "Not attending", people: "people" },
};

export type Dictionary = typeof en;

const km: Dictionary = {
  brand: { name: "Chongdai", nameKm: "ចងដៃ" },
  common: {
    signIn: "ចូលគណនី",
    close: "បិទ",
    back: "ត្រឡប់ក្រោយ",
    continue: "បន្ត",
    save: "រក្សាទុក",
    copy: "ចម្លង",
    copied: "បានចម្លង",
    languageToggle: "ភាសា",
    darkMode: "ទម្រង់ងងឹត",
  },
  picker: {
    chooseDate: "ជ្រើសរើសថ្ងៃ", chooseTime: "ជ្រើសរើសម៉ោង", today: "ថ្ងៃនេះ", clear: "សម្អាត", done: "រួចរាល់",
    prevMonth: "ខែមុន", nextMonth: "ខែបន្ទាប់", prevYear: "ឆ្នាំមុន", nextYear: "ឆ្នាំបន្ទាប់",
    hour: "ម៉ោង", minute: "នាទី", period: "ពេល", am: "ព្រឹក", pm: "ល្ងាច",
  },
  status: { draft: "ព្រាង", live: "ផ្សាយហើយ", paid: "បានបង់" },
  tier: { basic: "មូលដ្ឋាន", premium: "ពិសេស" },
  eventType: { wedding: EVENT_TYPES.wedding.km, engagement: EVENT_TYPES.engagement.km, birthday: EVENT_TYPES.birthday.km },
  rsvp: { attending: "ចូលរួម", notAttending: "មិនចូលរួម", people: "នាក់" },
};

export const dictionaries: Record<Lang, Dictionary> = { km, en };
