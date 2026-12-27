import { Inter, Kantumruy_Pro, Moul, Noto_Serif_Khmer, Playfair_Display } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-face",
  display: "swap",
});

export const kantumruy = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kantumruy-face",
  display: "swap",
});

// Decorative Khmer titles only.
export const moul = Moul({
  subsets: ["khmer"],
  weight: "400",
  variable: "--font-moul-face",
  display: "swap",
});

// Khmer section headings on the landing page. Not preloaded: no other page uses it.
export const notoSerifKhmer = Noto_Serif_Khmer({
  subsets: ["khmer"],
  weight: "700",
  variable: "--font-noto-serif-khmer-face",
  display: "swap",
  preload: false,
});

// English invitation titles.
export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair-face",
  display: "swap",
});

export const fontVariables = [inter, kantumruy, moul, notoSerifKhmer, playfair]
  .map((f) => f.variable)
  .join(" ");
