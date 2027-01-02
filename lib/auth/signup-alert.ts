import { after } from "next/server";
import type { User } from "@supabase/supabase-js";
import { COMPANY } from "@/lib/company";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { assertServer } from "@/lib/supabase/env";
import { signupAlertEmail } from "./signup-alert-email";

assertServer("lib/auth/signup-alert");

const RESEND_URL = "https://api.resend.com/emails";

/**
 * Emails the team (COMPANY.email) once when a host finishes registering. Call it after every successful
 * sign-in with the verified user: profiles.signup_alerted_at tells a new account from a returning one.
 * It runs after the response and never throws, so it can't slow down or break signing in.
 *
 * Supabase creates the account when a code is requested, so a new row alone doesn't mean a real person
 * registered; a completed sign-in does.
 */
export function alertTeamOfSignup(user: User): void {
  after(async () => {
    try {
      await sendOnce(user);
    } catch (e) {
      console.error("[signup-alert]", user.id, e);
    }
  });
}

async function sendOnce(user: User) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.SIGNUP_ALERT_FROM;
  if (!apiKey || !from) return; // Alerts are off.

  // Claim the alert first: only one request can turn null into a time.
  const profiles = () => getSupabaseAdminClient().from("profiles");
  const { data: claimed, error } = await profiles()
    .update({ signup_alerted_at: new Date().toISOString() })
    .eq("id", user.id)
    .is("signup_alerted_at", null)
    .select("id");
  if (error) throw new Error(error.message);
  if (claimed.length === 0) return;

  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        // If a try times out after Resend accepted it, the next one doesn't send a second email.
        "Idempotency-Key": `signup-alert/${user.id}`,
      },
      body: JSON.stringify({ from, to: [COMPANY.email], ...signupAlertEmail(user) }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
  } catch (e) {
    // Give the claim back, so the host's next sign-in tries again.
    const { error: releaseError } = await profiles().update({ signup_alerted_at: null }).eq("id", user.id);
    if (releaseError) console.error("[signup-alert] claim not released", user.id, releaseError.message);
    throw e;
  }
}
