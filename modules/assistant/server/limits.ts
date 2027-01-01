import { createHmac } from "node:crypto";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { assertServer } from "@/lib/supabase/env";

assertServer("modules/assistant/server/limits");

/** AI answers one visitor (IP address) can get in an hour. Families and offices share an address, so not too low. */
const PER_VISITOR_HOUR = 30;
/** AI answers for the whole site in a day, unless ASSISTANT_DAILY_LIMIT says otherwise. This caps the bill. */
const PER_SITE_DAY = 300;

function siteLimit() {
  const raw = process.env.ASSISTANT_DAILY_LIMIT?.trim();
  return raw && /^\d{1,6}$/.test(raw) ? Number(raw) : PER_SITE_DAY;
}

/** A keyed hash, so the database never holds an IP address. The host (Vercel) sets these headers itself. */
function visitorKey(headers: Headers) {
  const ip = headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return createHmac("sha256", process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").update(`assistant:${ip}`).digest("hex").slice(0, 32);
}

/** Counts one AI answer. "off" when it can't be counted: then no answer is bought either. */
export async function takeTurn(headers: Headers): Promise<"ok" | "limit" | "off"> {
  try {
    const { data, error } = await getSupabaseAdminClient().rpc("take_assistant_turn", {
      p_visitor: visitorKey(headers),
      p_visitor_limit: PER_VISITOR_HOUR,
      p_site_limit: siteLimit(),
    });
    if (error) throw new Error(error.message);
    if (data === "site") console.warn("[assistant] daily limit reached");
    return data === "ok" ? "ok" : "limit";
  } catch (e) {
    console.error("[assistant] can't count turns (is 20270101100000_assistant_limits.sql applied?)", e instanceof Error ? e.message : e);
    return "off";
  }
}
