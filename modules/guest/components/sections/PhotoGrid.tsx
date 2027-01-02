/* eslint-disable @next/next/no-img-element -- sample photos are SVGs; real ones come from Supabase Storage */
import { cn } from "@/lib/cn";
import { oneName } from "@/lib/event-names";
import { toKhmerNumerals } from "@/lib/khmer";
import type { Invitation, Photo } from "@/lib/mock-data";
import { GuestStagger, GuestStaggerItem } from "../reveal";
import { galleryPhotos, shortName } from "./helpers";

/** Bilingual alt text for photo `i` of `total`. */
export function photoAlt(inv: Invitation, i: number, total: number) {
  const one = oneName(inv);
  const km = one ? one.km : `${inv.groomKm} និង ${inv.brideKm}`;
  const en = one ? one.en : `${shortName(inv.groomEn)} & ${shortName(inv.brideEn)}`;
  return `រូបថត ${km} ទី${toKhmerNumerals(i + 1)} នៃ ${toKhmerNumerals(total)} · Photo ${i + 1} of ${total} of ${en}`;
}

/** Gallery: the cover large, the rest in a 3-column grid. Renders nothing without photos. */
export function PhotoGrid({ invitation: inv, photos }: { invitation: Invitation; photos: Photo[] }) {
  const gallery = galleryPhotos(inv, photos);
  if (gallery.length === 0) return null;
  return (
    <GuestStagger as="ul" stagger={0.08} className="grid grid-cols-3 gap-2 px-4">
      {gallery.map((p, i) => (
        <GuestStaggerItem as="li" variant="popIn" key={p.id} className={cn(i === 0 && "col-span-2 row-span-2")}>
          <img
            src={p.url}
            alt={photoAlt(inv, i, gallery.length)}
            loading="lazy"
            className="size-full min-h-full rounded-xl object-cover shadow-card ring-1 ring-black/5"
            style={{ aspectRatio: i === 0 ? undefined : "3 / 4" }}
          />
        </GuestStaggerItem>
      ))}
    </GuestStagger>
  );
}
