import { after } from "next/server";
import type { User } from "@supabase/supabase-js";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { assertServer } from "@/lib/supabase/env";

assertServer("lib/auth/activity");

/** The email check can be reported more than once for one sign-in; repeats within this time are one. */
const REPEAT_MS = 5 * 60 * 1000;

/**
 * Records a completed sign-in for the admin console's Audit page. Call it from every way to sign in.
 * Everything else a host does is logged by database triggers (supabase/migrations/20270102140000_activity_log.sql).
 * It runs after the response and never throws, so it can't slow down or break signing in.
 */
export function logHostSignIn(user: User, method: "email" | "google"): void {
  after(async () => {
    try {
      const log = () => getSupabaseAdminClient().from("activity_log");
      const { data: recent, error: readError } = await log()
        .select("id")
        .eq("user_id", user.id)
        .eq("action", "signed_in")
        .gt("created_at", new Date(Date.now() - REPEAT_MS).toISOString())
        .limit(1);
      if (readError) throw new Error(readError.message);
      if (recent.length > 0) return;
      const { error } = await log().insert({
        actor: "host",
        user_id: user.id,
        action: "signed_in",
        target_type: "account",
        target_id: user.id,
        details: { method },
      });
      if (error) throw new Error(error.message);
    } catch (e) {
      console.error("[activity] sign-in not logged", user.id, e);
    }
  });
}
