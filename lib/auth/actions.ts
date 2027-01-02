"use server";

import { getSupabaseServerClient } from "@/lib/supabase/server";
import { logHostSignIn } from "./activity";
import { alertTeamOfSignup } from "./signup-alert";

/**
 * Call after an email code is accepted: that check runs in the browser, so the server doesn't see it.
 * The user comes from the session cookie, never from the caller. Google sign-ins are reported by their callback routes.
 */
export async function reportEmailSignIn(): Promise<void> {
  const supabase = await getSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return;
  alertTeamOfSignup(data.user);
  logHostSignIn(data.user, "email");
}
