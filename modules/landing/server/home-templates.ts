import { cacheLife, cacheTag } from "next/cache";
import { assertServer } from "@/lib/supabase/env";
import { getSupabasePublicServerClient } from "@/lib/supabase/server";
import type { HomeTemplate } from "@/modules/landing/lib/home-designs";

assertServer("modules/landing/server/home-templates");

/** Tag dropped by POST /api/admin/revalidate when staff change the home page's templates. */
export const HOME_TEMPLATES_TAG = "home-templates";

/**
 * The templates staff put on the home page (public.templates.home_place), in order.
 * Null when they can't be read, so the page falls back to its own list. Cached for
 * hours; the admin console expires it on change.
 */
export async function getHomeTemplates(): Promise<HomeTemplate[] | null> {
  "use cache";
  cacheTag(HOME_TEMPLATES_TAG);
  const { data, error } = await getSupabasePublicServerClient()
    .from("templates")
    .select("id, home_place")
    .eq("active", true)
    .neq("home_place", "hidden")
    .order("position");
  if (error || !data) {
    // Try again soon: this is an outage, or the migration isn't applied yet.
    cacheLife("minutes");
    return null;
  }
  cacheLife("hours");
  return data.map((r) => ({ id: r.id, first: r.home_place === "first" }));
}
