import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { invitationTag } from "@/lib/data/server";
import { PLANS_TAG } from "@/modules/plans/server";

const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{1,62}[a-z0-9])$/;

/**
 * POST /api/admin/revalidate — called by the admin console (admin-chongdai) after a change
 * guests should see at once (mark paid, unpublish, republish).
 * Body: { "slugs": ["dara-sophea", ...] } (0 to 50) and/or { "plans": true } after a plan price change.
 * Auth: `Authorization: Bearer $ADMIN_REVALIDATE_SECRET`, the same value set in both apps.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.ADMIN_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const plans = (body as { plans?: unknown })?.plans === true;
  const slugs = (body as { slugs?: unknown })?.slugs ?? [];
  if (!Array.isArray(slugs) || (slugs.length === 0 && !plans) || slugs.length > 50 || !slugs.every((s) => typeof s === "string" && SLUG_RE.test(s))) {
    return NextResponse.json({ error: "invalid_slugs" }, { status: 400 });
  }

  for (const slug of new Set(slugs as string[])) revalidateTag(invitationTag(slug), { expire: 0 });
  if (plans) revalidateTag(PLANS_TAG, { expire: 0 });
  return NextResponse.json({ revalidated: slugs.length, plans });
}
