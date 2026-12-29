/**
 * Tells what a file really is from its first bytes. The name and the type sent by the browser
 * can say anything, so a renamed program would pass as a photo without this.
 */
export type ImageKind = "jpg" | "png" | "webp";
export type AudioKind = "mp3" | "m4a" | "aac" | "ogg" | "wav";

/** How much of the file the checks below need. */
export const HEAD_BYTES = 16 * 1024;

const text = (b: Uint8Array, at: number, length: number) => String.fromCharCode(...b.subarray(at, at + length));
const starts = (b: Uint8Array, bytes: number[]) => b.length >= bytes.length && bytes.every((v, i) => b[i] === v);

export function imageKind(b: Uint8Array): ImageKind | null {
  if (starts(b, [0xff, 0xd8, 0xff])) return "jpg";
  if (starts(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]) && text(b, 12, 4) === "IHDR") return "png";
  if (text(b, 0, 4) === "RIFF" && text(b, 8, 4) === "WEBP" && /^VP8[ LX]$/.test(text(b, 12, 4))) return "webp";
  return null;
}

// kbit/s by bitrate index; 0 = not allowed. MPEG 1 and MPEG 2/2.5, layer III (the "3" in MP3).
const MP3_V1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0];
const MP3_V2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
const MP3_RATES = [44100, 48000, 32000];

/** Length of the MP3 frame at `at`, or 0 when there is none. */
function mp3Frame(b: Uint8Array, at: number): number {
  if (at + 4 > b.length || b[at] !== 0xff || (b[at + 1] & 0xe0) !== 0xe0) return 0;
  const version = (b[at + 1] >> 3) & 3; // 3 = MPEG 1, 2 = MPEG 2, 0 = MPEG 2.5
  const layer = (b[at + 1] >> 1) & 3; // 1 = layer III
  if (version === 1 || layer !== 1) return 0;
  const kbps = (version === 3 ? MP3_V1 : MP3_V2)[b[at + 2] >> 4];
  const rate = MP3_RATES[(b[at + 2] >> 2) & 3] / (version === 3 ? 1 : version === 2 ? 2 : 4);
  if (!kbps || !rate) return 0;
  return Math.floor(((version === 3 ? 144_000 : 72_000) * kbps) / rate) + ((b[at + 2] >> 1) & 1);
}

/** Length of the raw AAC (ADTS) frame at `at`, or 0 when there is none. */
function aacFrame(b: Uint8Array, at: number): number {
  if (at + 7 > b.length || b[at] !== 0xff || (b[at + 1] & 0xf6) !== 0xf0) return 0;
  const length = ((b[at + 3] & 3) << 11) | (b[at + 4] << 3) | (b[at + 5] >> 5);
  return length >= 7 ? length : 0;
}

export function audioKind(b: Uint8Array): AudioKind | null {
  // MP3 with a title tag: version 2 to 4, and four size bytes that are always below 0x80.
  if (text(b, 0, 3) === "ID3" && b.length >= 10 && b[3] >= 2 && b[3] <= 4 && b.subarray(6, 10).every((v) => v < 0x80)) return "mp3";
  // Songs and MP4 share one container; HEIC and AVIF photos use it too, so the brand is checked.
  if (text(b, 4, 4) === "ftyp") return /^(M4[ABPV] |F4A |mp4[12]|iso[m2-9]|dash|avc1|MSNV|3gp.|qt {2})$/.test(text(b, 8, 4)) ? "m4a" : null;
  if (text(b, 0, 4) === "OggS") return "ogg";
  if (text(b, 0, 4) === "RIFF" && text(b, 8, 4) === "WAVE") return "wav";

  // No tag: the first two bytes alone are too weak a sign, so a second frame must follow the first.
  let at = 0;
  while (at < b.length && b[at] === 0) at++; // some encoders pad the start with zeros
  const mp3 = mp3Frame(b, at);
  if (mp3 && mp3Frame(b, at + mp3)) return "mp3";
  const aac = aacFrame(b, at);
  if (aac && aacFrame(b, at + aac)) return "aac";
  return null;
}
