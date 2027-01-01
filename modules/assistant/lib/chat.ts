import { isTourId, type TourId } from "@/modules/guide/lib/tours";

/** Shared by the chat widget and /api/assistant. Safe on client and server. */

export type ChatTurn = { role: "user" | "assistant"; content: string };

/** Longest question a visitor can send, in characters. */
export const MAX_QUESTION = 500;
/** Longest earlier answer sent back as context. */
export const MAX_ANSWER = 3000;
/** How much of the conversation goes with each question. */
export const MAX_TURNS = 12;

/** Buttons the AI may put under an answer, written as [[name]] in its text. */
export const CHAT_ACTIONS = ["create", "templates", "pricing", "sample", "contact"] as const;
export type ChatAction = (typeof CHAT_ACTIONS)[number];

/**
 * Splits an answer (also a half-arrived one) into its text, its buttons and the tour it starts
 * ([[show:create]]). Unknown names are dropped.
 */
export function readAnswer(raw: string): { text: string; actions: ChatAction[]; tour: TourId | null } {
  const actions: ChatAction[] = [];
  let tour: TourId | null = null;
  const text = raw
    .replace(/\[\[\s*(?:(show)\s*:\s*)?(\w+)\s*\]\]/gi, (_, show: string | undefined, name: string) => {
      if (show) {
        const id = name.toLowerCase();
        if (isTourId(id)) tour ??= id;
        return "";
      }
      const action = CHAT_ACTIONS.find((a) => a === name.toLowerCase());
      if (action && !actions.includes(action)) actions.push(action);
      return "";
    })
    // A button whose end hasn't arrived yet.
    .replace(/\[\[?[^\]]*\]?$/, "")
    .replace(/\*\*/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .trim();
  return { text, actions: actions.slice(0, 2), tour };
}

/** The last turns, starting with a question. */
export function recentTurns(turns: ChatTurn[]): ChatTurn[] {
  const recent = turns.slice(-MAX_TURNS);
  const first = recent.findIndex((t) => t.role === "user");
  return first === -1 ? [] : recent.slice(first);
}

/** Checks a request body from the browser. Null when it isn't a conversation that ends with a question. */
export function parseTurns(value: unknown): ChatTurn[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_TURNS) return null;
  const turns: ChatTurn[] = [];
  for (const item of value) {
    const { role, content } = (item ?? {}) as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim();
    if (!text || text.length > (role === "user" ? MAX_QUESTION : MAX_ANSWER)) return null;
    turns.push({ role, content: text });
  }
  return turns[0].role === "user" && turns[turns.length - 1].role === "user" ? turns : null;
}
