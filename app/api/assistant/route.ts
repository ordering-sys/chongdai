import type { NextRequest } from "next/server";
import { parseTurns } from "@/modules/assistant/lib/chat";
import { isAssistantOn, logFailure, streamAnswer } from "@/modules/assistant/server/answer";
import { takeTurn } from "@/modules/assistant/server/limits";

export const maxDuration = 60;

const fail = (error: string, status: number) => Response.json({ error }, { status, headers: { "cache-control": "no-store" } });

/**
 * POST /api/assistant: one answer from the AI sales chat on the landing page, streamed as plain text.
 * Body: { "messages": [{ "role": "user" | "assistant", "content": "…" }] }, ending with a question.
 * Nothing in the conversation is stored or logged by us. On any error the widget gives a ready-made answer.
 */
export async function POST(request: NextRequest) {
  if (!isAssistantOn()) return fail("off", 503);
  // Browsers always send this; it keeps other websites from using our chat.
  if (request.headers.get("sec-fetch-site") !== "same-origin") return fail("forbidden", 403);

  // 12 turns of Khmer at 3 bytes a letter fit well inside this.
  const raw = await request.text().catch(() => "");
  if (raw.length > 60_000) return fail("invalid", 413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("invalid", 400);
  }
  const turns = parseTurns((body as { messages?: unknown } | null)?.messages);
  if (!turns) return fail("invalid", 400);

  const turn = await takeTurn(request.headers);
  if (turn !== "ok") return fail(turn, turn === "limit" ? 429 : 503);

  try {
    return new Response(await streamAnswer(turns, request.signal), {
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  } catch (e) {
    if (!request.signal.aborted) logFailure(e);
    return fail("unavailable", 502);
  }
}
