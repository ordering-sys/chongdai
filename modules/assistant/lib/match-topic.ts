import type { TopicId } from "../content";

/**
 * Words that point to each answer, Khmer and English together. On a tie the earlier topic wins,
 * so narrow topics come before broad ones ("how much to upgrade" is about upgrading).
 * English words match from the start of a word ("refund" finds "refunded"); Khmer has no spaces, so it matches anywhere.
 */
const KEYWORDS: [TopicId, string[]][] = [
  ["refund", ["refund", "money back", "cancel", "សងប្រាក់", "ប្រាក់វិញ", "លុយវិញ", "បោះបង់"]],
  ["upgrade", ["upgrade", "switch to premium", "ដំឡើងទៅ", "ដំឡើងកញ្ចប់", "ប្ដូរកញ្ចប់", "ប្តូរកញ្ចប់"]],
  ["ledger", ["ledger", "gift book", "gift list", "envelope", "បញ្ជីចំណងដៃ", "សៀវភៅចំណងដៃ", "ស្រោមសំបុត្រ"]],
  ["gifts", ["gift", "ចំណងដៃ", "អំណោយ"]],
  ["personal", ["personal", "own link", "guest name", "each guest", "តំណផ្ទាល់ខ្លួន", "ឈ្មោះភ្ញៀវ", "ភ្ញៀវម្នាក់ៗ"]],
  ["edit", ["edit", "change", "fix", "mistake", "typo", "correct", "កែប្រែ", "កែសម្រួល", "ខុសឈ្មោះ"]],
  ["duration", ["how long", "expire", "stay up", "months", "delete", "រយៈពេល", "ផុតកំណត់", "ប៉ុន្មានខែ", "លុប"]],
  ["rsvp", ["rsvp", "reply", "replies", "how many guests", "attend", "ឆ្លើយតប", "ប៉ុន្មាននាក់", "ចូលរួម"]],
  ["app", ["app", "apps", "install", "download", "ដំឡើងកម្មវិធី", "កម្មវិធីទូរសព្ទ", "ដោនឡូត"]],
  ["media", ["photo", "picture", "image", "music", "song", "រូបថត", "រូបភាព", "ចម្រៀង", "តន្ត្រី", "ភ្លេង"]],
  ["language", ["khmer", "english", "language", "ភាសា", "អង់គ្លេស"]],
  ["signin", ["sign in", "signin", "sign up", "log in", "login", "account", "password", "code", "ចូលគណនី", "គណនី", "ពាក្យសម្ងាត់", "លេខកូដ"]],
  ["plans", ["difference", "compare", "basic", "premium", "plan", "plans", "ខុសគ្នា", "ប្រៀបធៀប", "កញ្ចប់"]],
  ["price", ["price", "pricing", "cost", "how much", "free", "cheap", "តម្លៃ", "ថ្លៃ", "អស់ប៉ុន្មាន", "លុយប៉ុន្មាន"]],
  ["pay", ["pay", "khqr", "aba", "acleda", "wing", "bakong", "បង់ប្រាក់", "បង់លុយ", "ទូទាត់", "ស្កេន"]],
  ["contact", ["contact", "email", "support", "phone", "human", "admin", "ទាក់ទង", "អ៊ីមែល", "លេខទូរស័ព្ទ", "លេខទូរសព្ទ"]],
  ["designs", ["design", "template", "preview", "sample", "style", "theme", "គំរូ", "ម៉ូដ", "មើលជាមុន"]],
  ["start", ["start", "create", "make", "build", "how does it work", "បង្កើត", "ចាប់ផ្ដើម", "ចាប់ផ្តើម", "ធ្វើធៀប", "របៀប"]],
  ["what", ["what is a digital", "digital wedding", "digital invitation", "ធៀបការឌីជីថល", "ធៀបឌីជីថល"]],
  ["thanks", ["thank", "thanks", "អរគុណ"]],
  ["hello", ["hello", "hi", "hey", "សួស្ដី", "សួស្តី", "ជំរាបសួរ", "ជម្រាបសួរ"]],
];

/** Short words that must match whole: "app" is not "appointment", "hi" is not "his". */
const WHOLE = new Set(["app", "hi", "hey", "aba", "wing", "fix", "code", "plan", "theme"]);

/** Lower case, without the invisible spaces some Khmer keyboards add, and with single spaces. */
const clean = (text: string) => text.normalize("NFC").toLowerCase().replace(/[\u200b-\u200d\ufeff]/g, "").replace(/\s+/g, " ").trim();

function has(text: string, keyword: string) {
  const word = clean(keyword);
  if (!/^[a-z ]+$/.test(word)) return text.includes(word);
  return new RegExp(`\\b${word}${WHOLE.has(word) ? "\\b" : ""}`).test(text);
}

/** The answer that fits a typed question best, or null when nothing does. */
export function matchTopic(question: string): TopicId | null {
  const text = clean(question);
  let best: TopicId | null = null;
  let top = 0;
  for (const [id, words] of KEYWORDS) {
    const score = words.filter((w) => has(text, w)).length;
    if (score > top) [best, top] = [id, score];
  }
  return best;
}
