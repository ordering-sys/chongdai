/**
 * Cuts the background of each design's link preview (Telegram, WhatsApp, Messenger) out of the picture of its opening:
 *   node scripts/link-preview-art.mjs
 * Reads public/templates/openings/<template id>-en.webp, writes assets/link-previews/<template id>.jpg (1200×630).
 * An -engagement twin uses the same one.
 *
 * Those pictures have the sample couple's names on them. MIDDLE is how far down (0 to 1) the middle of the strip
 * is, chosen so the sample text is outside it or behind the card that modules/guest/server/link-preview.tsx draws
 * over its centre (816×490). When you add a design or retake its picture, choose its value and look at the result.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const MIDDLE = {
  angkor: 0.33, autumn: 0.47, "butterfly-waltz": 0.47, celestial: 0.38, crystal: 0.16, "deco-soiree": 0.8, emerald: 0.858,
  "first-snow": 0.42, gilded: 0.3, harvest: 0.3, heritage: 0.35, jade: 0.858, kite: 0.84, lavender: 0.54, lotus: 0.5,
  "love-express": 0.858, moonlit: 0.53, "neang-neak": 0.4, ocean: 0.42, orchid: 0.5, parisian: 0.54, pavilion: 0.8,
  "peacock-dance": 0.5, pearl: 0.32, royal: 0.488, sapphire: 0.48, scarlet: 0.74, "shadow-theatre": 0.32, "silk-stone": 0.41,
  "water-moon": 0.32, "birthday-balloon-sky": 0.73,
};

const out = new URL("../assets/link-previews/", import.meta.url);
await mkdir(out, { recursive: true });
for (const [id, middle] of Object.entries(MIDDLE)) {
  const source = sharp(decodeURIComponent(new URL(`../public/templates/openings/${id}-en.webp`, import.meta.url).pathname).replace(/^\/([A-Z]:)/i, "$1"));
  const { width, height } = await source.metadata();
  const strip = Math.round((width * 630) / 1200);
  const top = Math.max(0, Math.min(height - strip, Math.round(middle * height - strip / 2)));
  await source
    .extract({ left: 0, top, width, height: strip })
    .resize(1200, 630)
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(decodeURIComponent(new URL(`${id}.jpg`, out).pathname).replace(/^\/([A-Z]:)/i, "$1"));
}
console.log(`${Object.keys(MIDDLE).length} link preview backgrounds written to assets/link-previews`);
