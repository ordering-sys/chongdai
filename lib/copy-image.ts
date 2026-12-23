/**
 * Copies an image (a KHQR code) to the clipboard, to paste into a chat or a banking app.
 * Client only.
 */

/** Many in-app browsers (Telegram, Messenger) and plain-http pages can't copy images: hide the button there. */
export const canCopyImage = () => typeof ClipboardItem !== "undefined" && typeof navigator.clipboard?.write === "function";

/** True once the image is on the clipboard. Call it straight from the tap: browsers refuse a later copy. */
export async function copyImage(url: string): Promise<boolean> {
  try {
    // The picture is handed over as a promise: Safari counts the copy as part of the tap only that way.
    await navigator.clipboard.write([new ClipboardItem({ "image/png": toPng(url) })]);
    return true;
  } catch {
    return false;
  }
}

/** Clipboards take PNG only; other formats are redrawn on white. */
async function toPng(url: string): Promise<Blob> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  const blob = await res.blob();
  if (blob.type === "image/png") return blob;
  const src = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("unreadable image"));
      el.src = src;
    });
    // A vector has no pixels of its own: draw it large enough to scan.
    const scale = blob.type.startsWith("image/svg") ? 3 : 1;
    const canvas = Object.assign(document.createElement("canvas"), { width: img.naturalWidth * scale, height: img.naturalHeight * scale });
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("empty image"))), "image/png"));
  } finally {
    URL.revokeObjectURL(src);
  }
}
