import { NextResponse, type NextRequest } from "next/server";
import type { UploadError } from "@/lib/data/types";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { attachUpload } from "@/modules/editor/server/uploads";

const BUCKETS = ["photos", "music", "gift-qr"] as const;
const STATUS: Partial<Record<UploadError, number>> = { missing: 404, server: 500 };

/**
 * POST /api/uploads  { bucket, invitationId, path, position?, name? }
 *
 * Called by the editor right after a file reached Storage: reads the start of the file, then puts
 * a real photo or song on the invitation and deletes a fake one. Errors are UploadError codes.
 */
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const bucket = BUCKETS.find((b) => b === body?.bucket);
  const { invitationId, path, position, name } = body ?? {};
  if (!bucket || typeof invitationId !== "string" || typeof path !== "string") return error(400, "server");

  const supabase = await getSupabaseServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return error(401, "auth");

  const result = await attachUpload(supabase, auth.user.id, {
    bucket,
    invitationId,
    path,
    position: Number.isInteger(position) && (position as number) >= 0 ? (position as number) : undefined,
    name: typeof name === "string" ? name : undefined,
  });
  if (!result.ok) return error(STATUS[result.error] ?? 422, result.error);
  return NextResponse.json({ path: result.path, photo: result.photo }, { status: 201, headers: { "cache-control": "no-store" } });
}

function error(status: number, code: UploadError) {
  return NextResponse.json({ error: code }, { status, headers: { "cache-control": "no-store" } });
}
