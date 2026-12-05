import { GOOGLE_MAPS_HOST, SHORT_LINK_HOSTS, isShortMapsLink, parseCoordinates } from "@/lib/maps-link";

/**
 * Opens a Google Maps short link (maps.app.goo.gl/…) and returns the coordinates
 * it points to. Only Google hosts are followed, a few hops at most.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { url?: unknown } | null;
  const start = typeof body?.url === "string" ? body.url.trim() : "";
  if (!isShortMapsLink(start)) return Response.json({ error: "unsupported" }, { status: 400 });

  let url = start;
  for (let hop = 0; hop < 5; hop++) {
    let res: Response;
    try {
      res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(5000), headers: { "user-agent": "Mozilla/5.0" } });
    } catch {
      return Response.json({ error: "unreachable" }, { status: 502 });
    }
    const next = res.headers.get("location");
    if (!next) {
      // Some links land on a page that holds the coordinates in its markup.
      const hit = parseCoordinates(url) ?? (res.ok ? parseCoordinates((await res.text()).slice(0, 200_000)) : null);
      return hit ? Response.json(hit) : Response.json({ error: "no-coordinates" }, { status: 422 });
    }
    const target = new URL(next, url);
    const hit = parseCoordinates(target.href);
    if (hit) return Response.json(hit);
    const host = target.hostname;
    if (target.protocol !== "https:" || !(SHORT_LINK_HOSTS.includes(host) || GOOGLE_MAPS_HOST.test(host))) {
      return Response.json({ error: "unsupported" }, { status: 400 });
    }
    url = target.href;
  }
  return Response.json({ error: "no-coordinates" }, { status: 422 });
}
