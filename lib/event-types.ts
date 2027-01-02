/**
 * Every kind of event an invitation can be for, with all its wording in Khmer
 * and English. This is the one place to add a new type (housewarming, birthday,
 * monk blessing…): add an entry here, a migration if the database checks the
 * type, and the type to the `eventTypes` of each design that suits it.
 */
export const EVENT_TYPES = {
  wedding: {
    /** Short label: picker filters, dashboard. */
    km: "អាពាហ៍ពិពាហ៍",
    en: "Wedding",
    /** Formal Khmer title at the top of an invitation. */
    headingKm: "សិរីមង្គលអាពាហ៍ពិពាហ៍",
    /** English title under it, and on the link preview image. */
    headingEn: "Wedding Invitation",
    /** The ceremony, inside a sentence ("…ចូលរួមពិធីមង្គលការ…", "…to the wedding of…"). */
    ceremonyKm: "ពិធីមង្គលការ",
    ceremonyEn: "wedding",
    /** The formal invitation sentence on the card. */
    inviteKm:
      "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមពិធីអាពាហ៍ពិពាហ៍ កូនប្រុស និងកូនស្រី របស់យើងខ្ញុំ",
    inviteEn: "Together with their families, we joyfully invite you to the wedding of",
  },
  engagement: {
    km: "ភ្ជាប់ពាក្យ",
    en: "Engagement",
    headingKm: "ពិធីភ្ជាប់ពាក្យ",
    headingEn: "Engagement Invitation",
    ceremonyKm: "ពិធីភ្ជាប់ពាក្យ",
    ceremonyEn: "engagement",
    inviteKm:
      "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមពិធីភ្ជាប់ពាក្យ កូនប្រុស និងកូនស្រី របស់យើងខ្ញុំ",
    inviteEn: "Together with their families, we joyfully invite you to the engagement of",
  },
  housewarming: {
    km: "ឡើងផ្ទះថ្មី",
    en: "Housewarming",
    headingKm: "ពិធីឡើងគេហដ្ឋានថ្មី",
    headingEn: "Housewarming Invitation",
    ceremonyKm: "ពិធីឡើងគេហដ្ឋានថ្មី",
    ceremonyEn: "housewarming",
    inviteKm: "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញលោកអ្នកចូលរួមពិធីឡើងគេហដ្ឋានថ្មីរបស់យើងខ្ញុំ",
    inviteEn: "Please join us as we celebrate our new home.",
  },
  birthday: {
    km: "ខួបកំណើត",
    en: "Birthday",
    headingKm: "ពិធីអបអរសាទរខួបកំណើត",
    headingEn: "Birthday Invitation",
    ceremonyKm: "ពិធីខួបកំណើត",
    ceremonyEn: "birthday celebration",
    inviteKm: "យើងខ្ញុំសូមគោរពអញ្ជើញលោកអ្នកចូលរួមអបអរសាទរខួបកំណើតរបស់",
    inviteEn: "Please join us to celebrate the birthday of",
  },
  wedding_anniversary: {
    km: "ខួបអាពាហ៍ពិពាហ៍",
    en: "Wedding Anniversary",
    headingKm: "ពិធីអបអរសាទរខួបអាពាហ៍ពិពាហ៍",
    headingEn: "Wedding Anniversary Invitation",
    ceremonyKm: "ពិធីខួបអាពាហ៍ពិពាហ៍",
    ceremonyEn: "wedding anniversary celebration",
    inviteKm: "យើងខ្ញុំសូមគោរពអញ្ជើញលោកអ្នកចូលរួមអបអរសាទរខួបអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ",
    inviteEn: "Please join us as we celebrate our wedding anniversary.",
  },
  relationship_anniversary: {
    km: "ខួបស្នេហា",
    en: "Relationship Anniversary",
    headingKm: "ពិធីអបអរសាទរខួបស្នេហា",
    headingEn: "Relationship Anniversary Invitation",
    ceremonyKm: "ពិធីខួបស្នេហា",
    ceremonyEn: "anniversary celebration",
    inviteKm: "យើងខ្ញុំសូមអញ្ជើញលោកអ្នកមកចូលរួមអបអរសាទរខួបស្នេហារបស់យើងខ្ញុំ",
    inviteEn: "Join us as we celebrate another year together.",
  },
  grand_opening: {
    km: "ពិធីសម្ពោធ",
    en: "Grand Opening",
    headingKm: "ពិធីសម្ពោធដាក់ឱ្យដំណើរការជាផ្លូវការ",
    headingEn: "Grand Opening Invitation",
    ceremonyKm: "ពិធីសម្ពោធ",
    ceremonyEn: "grand opening",
    inviteKm: "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញលោកអ្នកចូលរួមពិធីសម្ពោធដាក់ឱ្យដំណើរការជាផ្លូវការនូវ",
    inviteEn: "We are delighted to invite you to the grand opening of",
  },
  business_anniversary: {
    km: "ខួបអាជីវកម្ម",
    en: "Business Anniversary",
    headingKm: "ពិធីអបអរសាទរខួបនៃការបង្កើតអាជីវកម្ម",
    headingEn: "Business Anniversary Invitation",
    ceremonyKm: "ពិធីខួបនៃការបង្កើតអាជីវកម្ម",
    ceremonyEn: "business anniversary celebration",
    inviteKm: "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញលោកអ្នកចូលរួមអបអរសាទរខួបនៃការបង្កើតអាជីវកម្មរបស់យើងខ្ញុំ",
    inviteEn: "Please join us as we celebrate another year in business.",
  },
  other: {
    km: "ពិធីផ្សេងៗ",
    en: "Other Events",
    headingKm: "លិខិតអញ្ជើញ",
    headingEn: "Invitation",
    ceremonyKm: "កម្មវិធី",
    ceremonyEn: "event",
    inviteKm: "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញលោកអ្នកចូលរួមក្នុងកម្មវិធី",
    inviteEn: "You are cordially invited to",
  },
} as const;

/** Enable categories in the picker only when their templates and forms are ready. */
export const EVENT_TYPE_IDS = ["wedding", "engagement", "birthday"] as const satisfies readonly (keyof typeof EVENT_TYPES)[];
export type EventType = (typeof EVENT_TYPE_IDS)[number];
export type EventTypeInfo = (typeof EVENT_TYPES)[keyof typeof EVENT_TYPES];

/**
 * Which form an event type uses, in the editor and everywhere names are shown: two names (`couple`,
 * unless listed here) or one name with who invites and an age (`birthday`, modules/event-forms/birthday).
 */
export type EventForm = "couple" | "birthday";
const EVENT_FORMS: Partial<Record<keyof typeof EVENT_TYPES, EventForm>> = { birthday: "birthday" };
export const eventForm = (type: keyof typeof EVENT_TYPES): EventForm => EVENT_FORMS[type] ?? "couple";

/** Who the birthday person is to the people inviting ("" = not said). */
export const BIRTHDAY_RELATIONS = ["", "son", "daughter", "father", "mother", "grandfather", "grandmother"] as const;
export type BirthdayRelation = (typeof BIRTHDAY_RELATIONS)[number];

/** The wording for one event type. */
export const eventType = (type: keyof typeof EVENT_TYPES): EventTypeInfo => EVENT_TYPES[type];
