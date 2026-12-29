import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { rejectUnlessAdminConsole } from "@/lib/auth/admin-secret";
import { invitationTag, publish } from "@/lib/data/server";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getPaymentAdapter, ProviderCheckError, ProviderNotConfiguredError } from "@/modules/payments/server";

/**
 * POST /api/admin/check-payment — called by the admin console (admin-chongdai) for a payment
 * that was never confirmed, e.g. the host paid and closed the pay sheet before it polled.
 * Body: { "id": "<payment id>" }. Auth: see rejectUnlessAdminConsole().
 *
 * Asks Bakong about the QR. Only a "paid" answer changes anything: it goes through the same
 * mark_payment_paid() as the status poll. Expired payments can be checked too, because money
 * may arrive just before the QR runs out.
 *
 * 200: { "result": "paid" | "not_found" | "mismatch", "alreadyPaid"?: boolean }
 * Otherwise { "error": code }. A refused or unreachable Bakong is an error, never "not_found".
 */
export async function POST(request: NextRequest) {
  const rejected = rejectUnlessAdminConsole(request);
  if (rejected) return rejected;

  const body = (await request.json().catch(() => null)) as { id?: unknown } | null;
  const id = body?.id;
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) return fail(400, "invalid_request");

  const { data: payment, error } = await getSupabaseAdminClient().from("payments").select("*").eq("id", id).maybeSingle();
  if (error) {
    console.error("[admin/check-payment] read failed", error.message);
    return fail(500, "server_error");
  }
  if (!payment) return fail(404, "payment_not_found");
  if (payment.status === "paid") return NextResponse.json({ result: "paid", alreadyPaid: true });
  if (payment.status === "refunded") return fail(409, "refunded");
  if (payment.provider !== "bakong") return fail(400, "unsupported_provider");

  const amount = payment.currency === "USD" ? payment.amount_usd_cents : payment.amount_khr;
  try {
    const adapter = getPaymentAdapter(payment.provider);
    if (!adapter.checkStatus) return fail(400, "unsupported_provider");
    const state = await adapter.checkStatus(payment.provider_ref, {
      amount,
      currency: payment.currency,
      createdAt: new Date(payment.created_at),
      strict: true,
    });
    if (state === "pending") return NextResponse.json({ result: "not_found" });
    if (state === "failed") return NextResponse.json({ result: "mismatch" });
  } catch (e) {
    console.error("[admin/check-payment] check failed", e);
    if (e instanceof ProviderCheckError) return fail(502, e.code);
    if (e instanceof ProviderNotConfiguredError) return fail(503, "provider_not_configured");
    return fail(502, "provider_unreachable");
  }

  try {
    const result = await publish(payment.provider_ref, {
      amount,
      currency: payment.currency,
      raw: { source: "admin_check", provider: payment.provider },
    });
    if (result.slug && !result.alreadyPaid) revalidateTag(invitationTag(result.slug), { expire: 0 });
    return NextResponse.json({ result: "paid", alreadyPaid: result.alreadyPaid });
  } catch (e) {
    console.error("[admin/check-payment] publish failed", e);
    return fail(500, "publish_failed");
  }
}

function fail(status: number, code: string) {
  return NextResponse.json({ error: code }, { status });
}
