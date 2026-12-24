import type { Template } from "@/lib/mock-data";

/**
 * A design made for both event types has one template per type (Ocean Vows is `ocean`
 * and `ocean-engagement`), so the two share a layout and a name. Templates that only
 * share a layout (Golden Lotus and Silk Rose) are different designs to a host.
 */
export const isSameDesign = (a: Template, b: Template) => a.theme.layout === b.theme.layout && a.nameEn === b.nameEn;

/** Each design once, keeping its first template: for showcase lists that mix event types. */
export const oneDesignEach = (list: readonly Template[]) =>
  list.filter((tpl, i) => list.findIndex((other) => isSameDesign(other, tpl)) === i);
