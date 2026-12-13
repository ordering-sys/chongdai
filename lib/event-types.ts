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
} as const;

export type EventType = keyof typeof EVENT_TYPES;
export type EventTypeInfo = (typeof EVENT_TYPES)[EventType];

/** Every event type, in the order filters show them. */
export const EVENT_TYPE_IDS = Object.keys(EVENT_TYPES) as EventType[];

/** The wording for one event type. */
export const eventType = (type: EventType): EventTypeInfo => EVENT_TYPES[type];
