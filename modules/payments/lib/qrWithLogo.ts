import QRCode from "qrcode";

const LOGO_SRC = "/brand/app-icon-maroon.svg";
const SIZE = 600;
/** Logo width as a share of the code. Error correction "H" survives ~30% loss; 22% leaves a safe margin. */
const LOGO_RATIO = 0.22;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * KHQR code as a PNG data URL with the Chongdai mark in the centre. The logo is baked into the
 * image so "Save QR image" keeps it. Falls back to the plain code if the logo can't be drawn.
 */
export async function qrWithLogo(payload: string): Promise<string> {
  const canvas = document.createElement("canvas");
  await QRCode.toCanvas(canvas, payload, { width: SIZE, margin: 1, errorCorrectionLevel: "H" });
  try {
    const logo = await loadImage(LOGO_SRC);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no canvas");
    const box = Math.round(canvas.width * LOGO_RATIO);
    const pad = Math.round(box * 0.12);
    const x = (canvas.width - box) / 2;
    const y = (canvas.height - box) / 2;
    // White rounded plate keeps a quiet zone between the modules and the logo.
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(x - pad, y - pad, box + pad * 2, box + pad * 2, (box + pad * 2) * 0.24);
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, box, box, box * 0.22);
    ctx.clip();
    ctx.drawImage(logo, x, y, box, box);
    ctx.restore();
  } catch {
    // Plain code is still valid and scannable.
  }
  return canvas.toDataURL("image/png");
}
