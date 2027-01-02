import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { oneName } from "@/lib/event-names";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate } from "@/lib/khmer";
import { getTemplate, templates } from "@/lib/mock-data";
import { guestNameKm } from "../lib/greeting";
import { findInvitedGuest, findPublished } from "./published";

export const LINK_PREVIEW_SIZE = { width: 1200, height: 630 };

const FONT_DIR = join(process.cwd(), "assets/fonts");
const KHMER_FONT = join(FONT_DIR, "KantumruyPro-Regular.ttf");
const ART_DIR = join(process.cwd(), "assets/link-previews");
const [sans, playfair] = await Promise.all([readFile(KHMER_FONT), readFile(join(FONT_DIR, "PlayfairDisplay-Italic.ttf"))]);

const TEXT_WIDTH = 720;
const KHMER = /[\u1780-\u17ff]/;

/** The design's own artwork, made by scripts/link-preview-art.mjs. Null for a design without it (plain colour instead). */
async function artworkFor(templateId: string): Promise<string | null> {
  const file = await readFile(join(ART_DIR, `${templateId.replace(/-engagement$/, "")}.jpg`)).catch(() => null);
  return file && `data:image/jpeg;base64,${file.toString("base64")}`;
}

/**
 * Khmer as a picture: next/og can't join Khmer letters (subscripts and vowels come out broken), sharp can.
 * Null if it fails, and the preview is then made without that line.
 */
async function khmerLine(text: string, size: number, color: string) {
  try {
    const escaped = text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const { data, info } = await sharp({
      text: { text: `<span foreground="${color}">${escaped}</span>`, font: `Kantumruy Pro ${size}`, fontfile: KHMER_FONT, dpi: 72, rgba: true },
    })
      .png()
      .toBuffer({ resolveWithObject: true });
    const scale = Math.min(1, TEXT_WIDTH / info.width);
    return { src: `data:image/png;base64,${data.toString("base64")}`, width: Math.round(info.width * scale), height: Math.round(info.height * scale) };
  } catch (e) {
    console.error("[link-preview] Khmer text", e);
    return null;
  }
}

/**
 * The picture chat apps show under an invitation's link: the couple's names, date and venue on a card, over the
 * artwork of their design. On a personal link (`code`) it also greets the guest by name. A JPEG, because WhatsApp leaves out big pictures (a PNG of this is over 1 MB).
 */
export async function linkPreviewImage(slug: string, code?: string): Promise<Response> {
  const found = await findPublished(slug);
  const inv = found?.invitation;
  // An unknown code gets the general picture, like its page.
  const guest = code && found && !found.ended ? await findInvitedGuest(slug, code, found.demo) : undefined;
  const template = (inv && getTemplate(inv.templateId)) ?? templates[0];
  const { bg, fg, accent } = template.theme;
  const pair = (a: string, b: string) => [a, b].map((s) => s.trim()).filter(Boolean).join(" & ");
  const short = (s: string) => s.trim().split(" ").at(-1) ?? "";

  const one = inv && oneName(inv);
  const namesKm = one ? one.km : inv ? pair(inv.groomKm, inv.brideKm) : "";
  const namesEn = one ? one.en : inv ? pair(short(inv.groomEn), short(inv.brideEn)) : "Chongdai";
  const venue = inv && "venueNameEn" in inv ? inv.venueNameEn.trim() || inv.venueNameKm.trim() : "";
  const [artwork, khmerNames, khmerVenue, welcome, guestName] = await Promise.all([
    inv ? artworkFor(template.id) : null,
    namesKm ? khmerLine(namesKm, 42, fg) : null,
    KHMER.test(venue) ? khmerLine(venue, 28, fg) : null,
    guest ? khmerLine("សូមគោរពអញ្ជើញ", 26, accent) : null,
    guest ? khmerLine(guestNameKm(guest), 40, fg) : null,
  ]);

  // The guest's two lines need room, so the couple's names are a little smaller there.
  const namesSize = (namesEn.length > 24 ? 56 : namesEn.length > 17 ? 72 : 92) * (guestName ? 0.8 : 1);

  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", background: bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a web page */}
        {artwork && <img src={artwork} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} />}
        <div style={{ display: "flex", width: 816, height: 490, padding: 14, background: bg, borderRadius: 30, boxShadow: "0 18px 50px rgba(0,0,0,0.35)" }}>
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: `2px solid ${accent}`,
              borderRadius: 20,
              color: fg,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: "Sans", fontSize: 24, letterSpacing: 5, color: accent }}>
              {eventType(template.eventType).headingEn.toUpperCase()}
            </div>
            {namesEn && (
              <div style={{ fontFamily: "Playfair", fontStyle: "italic", fontSize: namesSize, lineHeight: 1.2, marginTop: 10, maxWidth: TEXT_WIDTH }}>
                {namesEn}
              </div>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a web page */}
            {khmerNames && <img src={khmerNames.src} alt="" width={khmerNames.width} height={khmerNames.height} style={{ marginTop: 14 }} />}
            {inv && (
              // A real box, not a fragment: next/og lays a fragment's children out in a row.
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 110, height: 2, background: accent, margin: guestName ? "18px 0 14px" : "26px 0 20px" }} />
                <div style={{ fontFamily: "Sans", fontSize: 32 }}>{formatEnglishDate(inv.eventDate)}</div>
                {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a web page */}
                {khmerVenue && <img src={khmerVenue.src} alt="" width={khmerVenue.width} height={khmerVenue.height} style={{ marginTop: 12 }} />}
                {venue && !KHMER.test(venue) && (
                  <div style={{ fontFamily: "Sans", fontSize: 26, opacity: 0.85, marginTop: 8, maxWidth: TEXT_WIDTH }}>{venue.length > 90 ? `${venue.slice(0, 88)}…` : venue}</div>
                )}
              </div>
            )}
            {guestName && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 22 }}>
                {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a web page */}
                {welcome && <img src={welcome.src} alt="" width={welcome.width} height={welcome.height} />}
                {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a web page */}
                <img src={guestName.src} alt="" width={guestName.width} height={guestName.height} style={{ marginTop: 8 }} />
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    {
      ...LINK_PREVIEW_SIZE,
      fonts: [
        { name: "Sans", data: sans, weight: 400, style: "normal" },
        { name: "Playfair", data: playfair, weight: 400, style: "italic" },
      ],
    },
  );
  const jpeg = await sharp(await png.arrayBuffer()).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}
