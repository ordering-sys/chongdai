import { frostMap, type Specimen } from "./palette";

/**
 * Frost on a pane. Each specimen is one photograph of real ice, prepared as a grey picture: its
 * upper half says how bright the ice is, its lower half when that spot melts (0 first, 255 last).
 * The same moment always gives the same picture, so frost grows back along the branches it left.
 */
type Ice = { w: number; h: number; light: Uint8Array; when: Uint8Array };
const cache = new Map<Specimen, Promise<Ice | null>>();

const load = (name: Specimen) => {
  let ice = cache.get(name);
  if (!ice) {
    ice = new Promise((done) => {
      const img = new Image();
      img.onerror = () => { cache.delete(name); done(null); };
      img.onload = async () => {
        await img.decode().catch(() => {});
        await turn();
        const w = img.naturalWidth, full = img.naturalHeight, h = full >> 1;
        const paper = document.createElement("canvas");
        paper.width = w;
        paper.height = full;
        const pen = paper.getContext("2d", { willReadFrequently: true });
        if (!pen) return done(null);
        pen.drawImage(img, 0, 0);
        const px = pen.getImageData(0, 0, w, full).data, n = w * h, light = new Uint8Array(n), when = new Uint8Array(n);
        for (let i = 0; i < n; i++) { light[i] = px[i * 4]; when[i] = px[(n + i) * 4]; }
        done({ w, h, light, when });
      };
      img.src = frostMap(name);
    });
    cache.set(name, ice);
  }
  return ice;
};

/** Reading a specimen and drawing its first ice take a moment each: one of them at a time, a few frames apart, so a scroll never stops for several panes at once. */
let queue: Promise<unknown> = Promise.resolve();
const turn = () => (queue = queue.then(() => new Promise((go) => setTimeout(go, 40))));

/** How wide the melting edge is, and the thin film of water just behind it (of 255). */
const EDGE = 22, WET = 13;

export type Frost = {
  /** Shows the pane when `at` of its ice has gone (0 all frozen, 1 all clear). */
  draw: (at: number) => void;
  /** A warm fingertip at `x`, `y` (0–1), `r` of the pane's width across. */
  touch: (x: number, y: number, r: number) => void;
  /** How much of the pane is clear (0–1). */
  clear: () => number;
};

/** Takes over `canvas`; null when the ice can't be had (the still picture under it then stays). */
export async function frost(canvas: HTMLCanvasElement, name: Specimen): Promise<Frost | null> {
  const ice = await load(name), pen = canvas.getContext("2d");
  if (!ice || !pen) return null;
  await turn();
  const { w, h, light, when } = ice, n = w * h;
  canvas.width = w;
  canvas.height = h;
  const picture = pen.createImageData(w, h), px = picture.data, body = new Uint8Array(n);
  let warm: Uint16Array | undefined, shown = -1;
  for (let i = 0; i < n; i++) {
    const l = light[i] / 255;
    px[i * 4] = 204 + 51 * l;
    px[i * 4 + 1] = 218 + 37 * l;
    px[i * 4 + 2] = 229 + 26 * l;
    body[i] = 255 * (0.56 + 0.44 * l);
  }
  const paint = (at: number) => {
    shown = at;
    // A little past both ends, so that 0 is all ice and 1 leaves nothing.
    const gone = at * (255 + EDGE + WET) - EDGE;
    for (let i = 0; i < n; i++) {
      const left = when[i] - gone - (warm ? warm[i] : 0);
      px[i * 4 + 3] = left >= EDGE ? body[i] : left > 0 ? (body[i] * left) / EDGE + 26 : left > -WET ? 26 + left * 2 : 0;
    }
    pen.putImageData(picture, 0, 0);
  };
  return {
    draw: (at) => { const v = Math.min(1, Math.max(0, at)); if (Math.abs(v - shown) > 0.0015 || (v !== shown && (v === 0 || v === 1))) paint(v); },
    touch: (x, y, r) => {
      warm ??= new Uint16Array(n);
      const cx = x * w, cy = y * h, rr = r * w;
      for (let j = Math.max(0, Math.floor(cy - rr)); j < Math.min(h, cy + rr); j++) for (let i = Math.max(0, Math.floor(cx - rr)); i < Math.min(w, cx + rr); i++) {
        const d = Math.hypot(i - cx, j - cy) / rr;
        if (d < 1) { const k = j * w + i; warm[k] = Math.min(340, warm[k] + 130 * (1 - d * d)); }
      }
      paint(Math.max(0, shown));
    },
    clear: () => { let c = 0; for (let i = 3; i < n * 4; i += 68) if (px[i] < 60) c++; return c / (n / 17); },
  };
}
