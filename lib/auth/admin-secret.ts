import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Server only: gate for the routes the admin console (admin-chongdai) calls.
 * Expects `Authorization: Bearer $ADMIN_REVALIDATE_SECRET`, the same value set in both apps.
 * Returns the error response to send, or null when the caller is allowed.
 */
export function rejectUnlessAdminConsole(request: NextRequest): NextResponse | null {
  const secret = process.env.ADMIN_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return null;
}
