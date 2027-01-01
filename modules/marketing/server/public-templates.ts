import { cacheLife, cacheTag } from "next/cache";
import { assertServer } from "@/lib/supabase/env";
import { getSupabasePublicServerClient } from "@/lib/supabase/server";
import { HOME_TEMPLATES_TAG } from "@/modules/landing/server/home-templates";

assertServer("modules/marketing/server/public-templates");

/**
 * Ids of the templates hosts can pick now, in the staff's order. Null when they can't be read, and the
 * pages then show every design. The admin console expires it with the home page's list.
 */
export async function getPublicTemplateIds(): Promise<string[] | null> {
  "use cache";
  cacheTag(HOME_TEMPLATES_TAG);
  const { data, error } = await getSupabasePublicServerClient().from("templates").select("id").eq("active", true).order("position");
  if (error || !data?.length) {
    cacheLife("minutes");
    return null;
  }
  cacheLife("hours");
  return data.map((r) => r.id);
}
