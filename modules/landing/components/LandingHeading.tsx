"use client";

import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";

const SIZES = {
  hero: {
    km: "text-[25px] sm:text-[33px] lg:text-[39px]",
    en: "text-[36px] sm:text-[48px] lg:text-[68px]",
  },
  closing: {
    km: "text-[23px] lg:text-[36px]",
    en: "text-[34px] lg:text-[58px]",
  },
  section: {
    km: "text-[25px] lg:text-[42px]",
    en: "text-[32px] lg:text-[54px]",
  },
} as const;

/**
 * Landing page title. English is Playfair. Khmer is Moul for the hero and the closing banner, and
 * Noto Serif Khmer for the other sections, which is easier to read. Khmer is set smaller and with
 * a tall line height, because its stacked vowels and subscripts clip.
 */
export function LandingHeading({
  as: Tag = "h2", size = "section", className, children,
}: { as?: "h1" | "h2"; size?: keyof typeof SIZES; className?: string; children: React.ReactNode }) {
  const { lang } = useLanguage();
  return (
    <Tag
      className={cn(
        "text-balance lining-nums",
        lang === "en" ? "font-serif leading-[1.12] font-bold tracking-[-0.015em]"
          : size === "section" ? "font-khmer-serif leading-[1.65] font-bold"
            : "font-moul leading-[1.85] font-normal",
        SIZES[size][lang],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
