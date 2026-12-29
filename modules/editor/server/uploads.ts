/**
 * Checks a file a host has just uploaded and, only if it is real, puts it on the invitation.
 * SERVER ONLY, service role (bypasses RLS), so ownership is checked here first.
 *
 * Browsers upload straight to Storage under a "new-" name (files can be larger than a request to
 * our server may be). The file is moved to a name hosts cannot write to BEFORE it is read, so it
 * cannot be swapped for another one after the check. The database refuses files attached any
 * other way: supabase/migrations/20261229120000_checked_uploads.sql.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { isNewObjectPath, parseRef, toRef, type Bucket } from "@/lib/data/storage-refs";
import type { UploadError } from "@/lib/data/types";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Database } from "@/lib/supabase/database.types";
import { assertServer } from "@/lib/supabase/env";
import { audioKind, HEAD_BYTES, imageKind } from "../lib/file-kind";

assertServer("modules/editor/server/uploads");

export type UploadInput = { bucket: Bucket; invitationId: string; path: string; position?: number; name?: string };
export type AttachResult = { ok: true; path: string; photo?: { id: string; position: number } } | { ok: false; error: UploadError };

const MAX_POSITION = 19; // photos.position check

const fail = (error: UploadError): AttachResult => ({ ok: false, error });

/** `host` is the signed-in host's own client, so RLS decides which invitation they can reach. */
export async function attachUpload(host: SupabaseClient<Database>, userId: string, input: UploadInput): Promise<AttachResult> {
  const { bucket, invitationId, path } = input;
  const { data: inv } = await host.from("invitations").select("id, user_id, purged_at").eq("id", invitationId).maybeSingle();
  if (!inv || inv.user_id !== userId || inv.purged_at) return fail("missing");
  const folder = `${userId}/${inv.id}/`;
  if (!isNewObjectPath(path) || !path.startsWith(folder)) return fail("missing");

  const files = getSupabaseAdminClient().storage.from(bucket);
  const discard = async (target: string) => {
    const { error } = await files.remove([target]);
    if (error) console.error("[uploads] file not removed:", error.message);
  };

  const finalPath = `${folder}${crypto.randomUUID()}.${path.split(".").pop()}`;
  const { error: moveError } = await files.move(path, finalPath);
  if (moveError) {
    console.error("[uploads] move failed:", moveError.message);
    await discard(path);
    return fail("server");
  }

  try {
    const { data: signed, error } = await files.createSignedUrl(finalPath, 60);
    if (error || !signed) throw new Error(error?.message ?? "not signed");
    const head = await readHead(signed.signedUrl);
    if (!(bucket === "music" ? audioKind(head) : imageKind(head))) {
      await discard(finalPath);
      return fail("fake");
    }
    const result = await attach(bucket, inv.id, finalPath, input);
    if (!result.ok) await discard(finalPath);
    return result;
  } catch (e) {
    console.error("[uploads] check failed:", e instanceof Error ? e.message : e);
    await discard(finalPath);
    return fail("server");
  }
}

/** The first HEAD_BYTES of a file; stops there even if the whole file is sent. */
async function readHead(url: string): Promise<Uint8Array> {
  const res = await fetch(url, {
    headers: { range: `bytes=0-${HEAD_BYTES - 1}` },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (res.status === 416) return new Uint8Array(); // empty file
  if (!res.ok) throw new Error(`read failed: ${res.status}`);
  const head = new Uint8Array(HEAD_BYTES);
  let size = 0;
  const reader = res.body?.getReader();
  while (reader && size < HEAD_BYTES) {
    const { done, value } = await reader.read();
    if (done) break;
    const part = value.subarray(0, HEAD_BYTES - size);
    head.set(part, size);
    size += part.length;
  }
  await reader?.cancel().catch(() => {});
  return head.subarray(0, size);
}

/** Save the checked file on the invitation. The guard triggers still apply the plan's limits. */
async function attach(bucket: Bucket, invitationId: string, path: string, input: UploadInput): Promise<AttachResult> {
  const admin = getSupabaseAdminClient();

  if (bucket === "photos") {
    let position = input.position;
    if (position === undefined) {
      const { count } = await admin.from("photos").select("id", { count: "exact", head: true }).eq("invitation_id", invitationId);
      position = count ?? 0;
    }
    const { data, error } = await admin
      .from("photos")
      .insert({ invitation_id: invitationId, storage_path: path, position: Math.min(position, MAX_POSITION) })
      .select("id, position")
      .single();
    if (error || !data) return fail(refusal(error?.message));
    return { ok: true, path, photo: { id: data.id, position: data.position } };
  }

  const column = bucket === "music" ? "custom_music_ref" : "gift_qr_url";
  const ref = toRef(bucket, path);
  const { data: before } = await admin.from("invitations").select("custom_music_ref, gift_qr_url").eq("id", invitationId).maybeSingle();
  const { data: saved, error } = await admin
    .from("invitations")
    .update(
      bucket === "music"
        ? { custom_music_ref: ref, custom_music_name: (input.name ?? "").slice(0, 200), music_url: ref }
        : { gift_qr_url: ref },
    )
    .eq("id", invitationId)
    .select("id")
    .maybeSingle();
  if (error || !saved) return fail(error ? refusal(error.message) : "missing");

  const old = parseRef(before?.[column]);
  if (old && old.path !== path) await admin.storage.from(old.bucket).remove([old.path]);
  return { ok: true, path };
}

/** The guard triggers' messages, as the errors the editor shows. */
function refusal(message = ""): UploadError {
  if (message.includes("photo_limit_reached")) return "limit";
  if (message.includes("custom_music_requires_premium")) return "premium";
  if (message.includes("invitation_not_found")) return "missing";
  console.error("[uploads] not saved:", message || "no message");
  return "server";
}
