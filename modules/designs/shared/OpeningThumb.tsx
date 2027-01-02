"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import type { Template } from "@/lib/mock-data";
import type { ThumbSize } from "../types";
import { TemplateThumb } from "./TemplateThumb";

/**
 * Templates with a picture of their opening in both languages: `public/templates/openings/<id>-<km|en>.webp`.
 * An `-engagement` twin has its own pictures and needs no entry here.
 */
const PICTURES = new Set([
  "royal", "lotus", "angkor", "jade", "pavilion", "gilded", "sapphire", "ocean", "heritage", "orchid", "parisian", "moonlit",
  "crystal", "autumn", "celestial", "silk-stone", "lavender", "pearl", "emerald", "scarlet", "harvest", "neang-neak", "kite", "first-snow", "peacock-dance", "water-moon", "shadow-theatre", "butterfly-waltz", "love-express", "deco-soiree", "birthday-balloon-sky",
]);

/**
 * A template shown by the first screen its guests see: its closed doors, gate or envelope.
 * It is a picture of the real opening, because many openings are too heavy to run side by side.
 * Templates without one (Basic opens on a plain cover) show their card artwork.
 */
export function OpeningThumb({
  template, size, sizes = "(min-width: 1280px) 220px, (min-width: 1024px) 170px, 130px", className,
}: { template: Template; size: ThumbSize; /** How wide the picture shows, for `next/image`. */ sizes?: string; className?: string }) {
  const { lang } = useLanguage();
  if (!PICTURES.has(template.id.replace(/-engagement$/, ""))) return <TemplateThumb template={template} size={size} className={className} />;
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg", className)} style={{ background: template.theme.bg }}>
      <Image
        src={`/templates/openings/${template.id}-${lang}.webp`}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}
