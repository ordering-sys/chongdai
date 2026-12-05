/** Reading coordinates from what a host pastes: a Google Maps link or "lat, lng". */

export type LatLng = { lat: number; lng: number };

const valid = (lat: number, lng: number): LatLng | null =>
  Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && !(lat === 0 && lng === 0)
    ? { lat: +lat.toFixed(6), lng: +lng.toFixed(6) }
    : null;

const NUM = "(-?\\d{1,3}(?:\\.\\d+)?)";

/** Coordinates found in a full Google Maps URL or plain text, or null. */
export function parseCoordinates(input: string): LatLng | null {
  let text = input.trim();
  try {
    text = decodeURIComponent(text);
  } catch {
    /* keep as is */
  }
  // Order matters: the place's own pin (!3d…!4d…) beats the camera position (@…).
  const patterns = [
    new RegExp(`!3d${NUM}!4d${NUM}`),
    new RegExp(`[?&](?:q|query|destination|ll|center|daddr)=(?:loc:)?${NUM},\\s*${NUM}`),
    new RegExp(`@${NUM},${NUM}`),
    new RegExp(`/search/${NUM},\\s*\\+?${NUM}`),
    new RegExp(`^${NUM}\\s*,\\s*${NUM}$`),
  ];
  for (const re of patterns) {
    const m = text.match(re);
    if (m) {
      const hit = valid(Number(m[1]), Number(m[2]));
      if (hit) return hit;
    }
  }
  return null;
}

/** Google short-share hosts we may open on the server to find the full link. */
export const SHORT_LINK_HOSTS = ["maps.app.goo.gl", "goo.gl", "g.co"];
export const GOOGLE_MAPS_HOST = /^(?:www\.|maps\.)?google\.[a-z.]{2,6}$/;

export function isShortMapsLink(input: string): boolean {
  try {
    const u = new URL(input.trim());
    return u.protocol === "https:" && SHORT_LINK_HOSTS.includes(u.hostname);
  } catch {
    return false;
  }
}
