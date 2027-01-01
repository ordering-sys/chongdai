import { assertServer } from "@/lib/supabase/env";
import type { ChatTurn } from "../lib/chat";
import { getSalesPrompt } from "./knowledge";

assertServer("modules/assistant/server/answer");

/** Qwen on Alibaba Cloud Model Studio, Singapore, through its OpenAI-compatible API. Both can be changed in env. */
const DEFAULT_URL = "https://dashscope-intl.aliyuncs.com/compatible-mode/v1";
const DEFAULT_MODEL = "qwen3.7-plus";
/** Plenty for a short Khmer answer. Low on purpose: it caps what one answer can cost. */
const MAX_TOKENS = 1200;
const TIMEOUT_MS = 45_000;

/** The AI is on when the server has a key. Without one, the chat keeps its ready-made answers. */
export const isAssistantOn = () => Boolean(process.env.DASHSCOPE_API_KEY);

type Chunk = { error?: unknown; choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[] };

/** The text pieces of a chat completion stream (`data: {…}` lines, ending with `data: [DONE]`). */
async function* readWords(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finished = false;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (data === "[DONE]") return;
      const chunk = JSON.parse(data) as Chunk;
      if (chunk.error) throw new Error("error during the answer");
      const choice = chunk.choices?.[0];
      if (choice?.delta?.content) yield choice.delta.content;
      if (choice?.finish_reason === "content_filter") throw new Error("answer blocked by the provider");
      if (choice?.finish_reason) finished = true;
    }
  }
  if (!finished) throw new Error("answer cut off");
}

/**
 * The AI's answer as a stream of plain text. Resolves once the first words are there, so a failure
 * before that throws and can still become an error status. A later failure breaks the stream.
 */
export async function streamAnswer(turns: ChatTurn[], signal: AbortSignal): Promise<ReadableStream<Uint8Array>> {
  const stop = new AbortController();
  const base = (process.env.ASSISTANT_API_URL?.trim() || DEFAULT_URL).replace(/\/+$/, "");
  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.DASHSCOPE_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: process.env.ASSISTANT_MODEL?.trim() || DEFAULT_MODEL,
      messages: [{ role: "system", content: await getSalesPrompt() }, ...turns],
      max_tokens: MAX_TOKENS,
      stream: true,
      // Qwen thinks before answering unless told not to: slower and dearer than a short chat needs.
      enable_thinking: false,
    }),
    cache: "no-store",
    signal: AbortSignal.any([signal, stop.signal, AbortSignal.timeout(TIMEOUT_MS)]),
  });
  if (!res.ok || !res.body) {
    // Only the short error code: the message could repeat what the visitor wrote.
    const body = (await res.json().catch(() => null)) as { error?: { code?: unknown } } | null;
    throw new Error(`provider said ${res.status} ${String(body?.error?.code ?? "").slice(0, 60)}`);
  }

  const words = readWords(res.body);
  const first = await words.next();
  if (first.done) throw new Error("empty answer");

  const encoder = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    start: (controller) => controller.enqueue(encoder.encode(first.value)),
    async pull(controller) {
      try {
        const next = await words.next();
        if (next.done) controller.close();
        else controller.enqueue(encoder.encode(next.value));
      } catch (e) {
        if (!signal.aborted) logFailure(e);
        controller.error(e);
      }
    },
    // The visitor closed the page: stop paying for words nobody reads.
    cancel: () => stop.abort(),
  });
}

/** Never logs what the visitor wrote. A JSON error can quote the text it failed on, so only its name is logged. */
export function logFailure(e: unknown) {
  console.error("[assistant] failed:", e instanceof SyntaxError ? "unreadable answer" : e instanceof Error ? e.message : "unknown error");
}
