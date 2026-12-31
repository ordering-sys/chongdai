import { ART } from "./palette";

/**
 * The peacock fan round the portrait: three shallow rows of one real feather, drawn on one canvas.
 * Everything is a share of `R`, the fan's reach. The feathers stand on the portrait's oval and all
 * point away from its middle, so their eyes stay clear of the face at every angle.
 */

/** The oval the feathers stand on: half its width and half its height. */
const HALF = [0.47, 0.58];
/** The canvas is this many times `R` across and down; the portrait's middle is at its centre. */
export const FIELD = 2.3;
/** Back row first. `tip`: how far past the oval it reaches; `tall`: the whole feather; `reach`: the angle of the outermost one. */
const ROWS = [
  { count: 17, tip: 0.52, tall: 0.62, reach: 132 },
  { count: 16, tip: 0.405, tall: 0.55, reach: 126 },
  { count: 15, tip: 0.29, tall: 0.47, reach: 121 },
];
/** Where the eye is on the picture, from its tip, and the picture's own shape. */
const EYE = 0.36, SHAPE = 330 / 780;

const FEATHERS = ROWS.flatMap((row, r) => Array.from({ length: row.count }, (_, i) => {
  const at = (i / (row.count - 1)) * 2 - 1, odd = Math.sin((i + 1) * 12.9 + r * 4.1);
  return { ...row, r, angle: ((at * row.reach + odd * 1.3) * Math.PI) / 180, far: Math.abs(at), size: 1 + odd * 0.045, flip: at < 0 };
}));

let picture: Promise<HTMLImageElement | null> | undefined;
const feather = () => (picture ??= new Promise((done) => {
  const img = new Image();
  img.onload = () => done(img);
  // Without it the still picture of the fan stays; the next page may ask again.
  img.onerror = () => { picture = undefined; done(null); };
  img.src = ART.feather;
}));

/** `draw(open, light)`: how far the fan is open (0–1), and the ripple's way from the outer feathers to the middle one (0–1, or null). */
export async function fan(canvas: HTMLCanvasElement) {
  const img = await feather(), pen = canvas.getContext("2d");
  if (!img || !pen) return null;
  let small: HTMLCanvasElement[] = [], R = 0;
  const size = () => {
    const px = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
    if (!px || canvas.width === px) return;
    canvas.width = canvas.height = px;
    R = px / FIELD;
    small = ROWS.map((row, r) => {
      const c = document.createElement("canvas"), p = c.getContext("2d");
      c.height = Math.ceil(row.tall * R * 1.05);
      c.width = Math.ceil(c.height * SHAPE);
      if (!p) return c;
      p.imageSmoothingQuality = "high";
      p.drawImage(img, 0, 0, c.width, c.height);
      // The rows behind stand a little in the shade of the one before them.
      if (r < 2) { p.globalCompositeOperation = "source-atop"; p.fillStyle = `rgb(6 30 34 / ${r ? 0.1 : 0.2})`; p.fillRect(0, 0, c.width, c.height); }
      return c;
    });
  };
  const draw = (open: number, light: number | null = null) => {
    size();
    if (!R) return;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    const mid = canvas.width / 2;
    for (const f of FEATHERS) {
      const a = f.angle * (0.8 + 0.2 * open), ground = 1 / Math.hypot(Math.sin(a) / HALF[0], Math.cos(a) / HALF[1]);
      const tip = (ground + f.tip * (0.86 + 0.14 * open)) * R, h = f.tall * R * f.size, w = h * SHAPE;
      pen.setTransform(1, 0, 0, 1, mid, mid);
      pen.rotate(a);
      if (f.flip) pen.scale(-1, 1);
      pen.drawImage(small[f.r], -w / 2, -tip, w, h);
      if (light === null) continue;
      const near = Math.exp(-(((1 - f.far) * 1.05 - light * 1.3 + 0.12) ** 2) / 0.03);
      if (near < 0.03) continue;
      const y = -tip + h * EYE, r = h * 0.2, glow = pen.createRadialGradient(0, y, 0, 0, y, r);
      glow.addColorStop(0, `rgb(255 214 170 / ${0.8 * near})`);
      glow.addColorStop(0.5, `rgb(236 150 96 / ${0.6 * near})`);
      glow.addColorStop(1, "rgb(236 150 96 / 0)");
      pen.globalCompositeOperation = "source-atop";
      pen.fillStyle = glow;
      pen.fillRect(-r, y - r, r * 2, r * 2);
      pen.globalCompositeOperation = "source-over";
    }
  };
  return { draw };
}
export type Fan = NonNullable<Awaited<ReturnType<typeof fan>>>;
