/** Sapphire Night's artwork (public/templates/sapphire-night/, sources in ./README.md) and small measuring helpers. */

const DIR = "/templates/sapphire-night";

export const ART = {
  doors: `${DIR}/kbach-doors.webp`,
  crest: `${DIR}/crest.webp`,
  jewel: `${DIR}/jewel.webp`,
  setting: `${DIR}/setting.webp`,
  settingLit: `${DIR}/setting-lit.webp`,
  dial: `${DIR}/dial.webp`,
  crystal: [`${DIR}/crystal-1.webp`, `${DIR}/crystal-2.webp`],
  lily: { wide: `${DIR}/lily-wide.webp`, stem: `${DIR}/lily-stem.webp`, open: `${DIR}/lily-open.webp`, pad: `${DIR}/lily-pad.webp` },
  envelope: { front: `${DIR}/env-front.webp`, open: `${DIR}/flap-open.webp`, shut: `${DIR}/flap-shut.webp` },
  box: { tray: `${DIR}/box-tray.webp`, lid: `${DIR}/box-lid.webp`, hinge: `${DIR}/box-hinge.webp` },
  heart: { left: `${DIR}/heart-left.webp`, right: `${DIR}/heart-right.webp`, set: `${DIR}/heart-set.webp` },
  thumb: { palace: `${DIR}/thumb-palace.webp`, rim: `${DIR}/thumb-rim.webp`, jewel: `${DIR}/thumb-jewel.webp`, lily: `${DIR}/thumb-lily.webp` },
} as const;

/**
 * Font size for names: `size`, made smaller only when the longest word of `text` would not
 * fit across `room` (a CSS width), and never under `floor` px, where the word wraps instead.
 * `em` is the face's average width for one character.
 */
export function fitWord(size: string, text: string, room: string, floor: number, em: number) {
  const longest = Math.max(1, ...text.split(/\s+/).map((w) => w.length));
  return `max(${floor}px, min(${size}, calc((${room}) / ${(longest * em).toFixed(2)})))`;
}

export type Names = { groomKm: string; brideKm: string; groomEn: string; brideEn: string };

/** Last word of a name ("Sok Dara" → "Dara"). */
const given = (s: string) => s.trim().split(/\s+/).at(-1) ?? "";

/** The couple as the first scene and the closing name them; a language the host left empty borrows the other. */
export function coupleNames(inv: Names): Names {
  return {
    groomKm: given(inv.groomKm) || given(inv.groomEn),
    brideKm: given(inv.brideKm) || given(inv.brideEn),
    groomEn: given(inv.groomEn) || given(inv.groomKm),
    brideEn: given(inv.brideEn) || given(inv.brideKm),
  };
}

/** The classes a name needs where English is set, if the host wrote it only in Khmer: Khmer is never slanted, and stands taller. */
export const upright = (name: string) => (/[\u1780-\u17FF]/.test(name) ? "font-moul text-[0.7em] leading-[1.9] not-italic" : undefined);

/** The first letter of a name, for the couple's monogram. In Khmer that is the bare letter, without its vowel or its foot. */
export const initial = (name: string) => (Array.from(name)[0] ?? "").toUpperCase();
