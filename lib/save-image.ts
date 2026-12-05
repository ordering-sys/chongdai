/**
 * Saves an image (a KHQR code) so it can be scanned from a banking app's "scan from gallery".
 * `<a download>` is ignored for other origins and by many in-app browsers (Telegram, Facebook),
 * so fetch the image and save it from a blob: the phone's share sheet where it takes files
 * (iOS, Android), a download elsewhere. If that fails, open the image in a new tab so the
 * current page stays open. Client only.
 */
export async function saveImage(url: string, baseName: string): Promise<void> {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(String(res.status));
    const blob = await res.blob();
    const ext = blob.type.split("/")[1]?.replace("jpeg", "jpg") || "png";
    const file = new File([blob], `${baseName}.${ext}`, { type: blob.type || "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        return;
      } catch (err) {
        // Closed the share sheet: nothing more to do.
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    const href = URL.createObjectURL(file);
    Object.assign(document.createElement("a"), { href, download: file.name }).click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  } catch {
    window.open(url, "_blank", "noopener");
  }
}
