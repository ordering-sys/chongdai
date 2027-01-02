/**
 * Company details shown in the footer and the legal pages.
 * TODO: replace the placeholders before launch (Google's consent-screen review
 * checks that the privacy policy names the app's owner and a contact).
 */
export const COMPANY = {
  name: "[COMPANY NAME] Co., Ltd.",
  cityEn: "Phnom Penh",
  cityKm: "ភ្នំពេញ",
  email: "support@chongdai.online",
  phone: "[PHONE]",
  /** Full links, e.g. "https://t.me/…" and "https://www.facebook.com/…". Used by "Contact admin" and the footer. */
  telegram: "https://t.me/VathanakSol",
  facebook: "[FACEBOOK LINK]",
} as const;

/** Date the privacy policy and terms were last changed (YYYY-MM-DD). Update it with every edit. */
export const LEGAL_UPDATED = "2027-01-02";

/** True while a COMPANY value is still a "[PLACEHOLDER]": hide it rather than show or link it. */
export const isPlaceholder = (value: string) => value.includes("[");
