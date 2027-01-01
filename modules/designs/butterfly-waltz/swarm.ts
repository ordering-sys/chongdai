/**
 * The heart of paper butterflies. Every butterfly has its own settled place, worked out the same way each time,
 * so the picture that is shown while the doors wait (heart.webp, made with this very file) and the canvas that
 * lets them fly show the same heart. Plain canvas code and no imports: the picture's script runs it as it is.
 */

export type Paper = { x: number; y: number; size: number; turn: number; wash: number; open: number; wait: number; swing: number; speed: number; near: number };

/** How many there are, and how many fly on a phone that should be spared. */
export const MANY = 230, FEW = 90;
/** The heart fills a square; this is how much wider and taller than that square its picture is, for the wings that reach out. */
export const MARGIN = 0.06;

const inside = (x: number, y: number) => { const a = x * 1.24, b = y * 1.24 + 0.16; return (a * a + b * b - 1) ** 3 - a * a * b * b * b <= 0; };

/** Places in the heart's square (0–1 each way), the far ones first. */
export function swarm(): Paper[] {
  let seed = 20261213;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const all: Paper[] = [];
  for (let n = 0; n < MANY; n++) {
    // Of many tries, the place farthest from the others: an even cover without rows.
    let best = -1, at: [number, number] = [0, 0];
    for (let k = 0; k < 26; k++) {
      let x = 0, y = 0;
      do { x = r() * 2.1 - 1.05; y = r() * 2.3 - 1.2; } while (!inside(x, y));
      const d = all.reduce((m, p) => Math.min(m, Math.hypot(p.x * 2 - 1 - x, 1 - p.y * 2 - y)), 9);
      if (d > best) { best = d; at = [x, y]; }
    }
    const far = Math.hypot(...at);
    all.push({ x: (at[0] + 1) / 2, y: (1 - at[1]) / 2, size: 0.105 + r() * 0.05, turn: (r() - 0.5) * 2.2 + at[0] * 0.5, wash: Math.min(3, Math.floor(r() * 4)), open: 0.15 + r() * 0.75, wait: far * 0.16 + r() * 0.24, swing: (r() - 0.5) * 2, speed: 0.7 + r() * 0.7, near: r() });
  }
  return all;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

/** One paper butterfly at `t` seconds after the tap. `wings`: the four washes side by side. `s`: the square's side in pixels. */
function one(c: CanvasRenderingContext2D, wings: CanvasImageSource, p: Paper, s: number, t: number) {
  const go = Math.max(0, t - p.wait), lift = ease(Math.min(1, go / 0.45));
  // Away from the middle and up, each on its own curve; the near ones come past the guest.
  const ox = p.x - 0.5, oy = p.y - 0.42, d = Math.hypot(ox, oy) || 1, way = p.speed * (go * 0.34 + go * go * 0.72);
  const sway = Math.sin(go * 5.2 + p.swing * 6) * 0.05 * lift;
  const x = (p.x + (ox / d) * way * 0.95 + sway + p.swing * go * 0.1) * s, y = (p.y + (oy / d) * way * 0.5 - way * 0.62) * s;
  const size = p.size * s * (1 + lift * (0.15 + p.near * p.near * 1.3) * Math.min(1, go));
  const heading = Math.atan2((oy / d) * 0.5 - 0.62, (ox / d) * 0.95 + p.swing * 0.1) + Math.PI / 2;
  const turn = mix(p.turn, heading + Math.sin(go * 5.2 + p.swing * 6 + 1.2) * 0.3, lift);
  // Wings: raised as they were folded, then beating.
  const open = mix(p.open, 0.5 + 0.5 * Math.cos(go * 27 * (0.8 + p.speed * 0.25) + p.swing * 9), lift), half = size * (0.28 + 0.72 * Math.cos(open * 1.25));
  const fade = 1 - ease(Math.min(1, Math.max(0, (go - 0.95) / 0.5)));
  if (fade <= 0 || size < 1) return;
  c.globalAlpha = fade;
  for (const side of [-1, 1]) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    c.transform(side, side * open * 0.16, 0, 1, 0, 0);
    c.drawImage(wings, p.wash * 96, 0, 96, 97, -half / 2, -size * 0.25, half / 2, size * 0.52);
    c.restore();
  }
}

/** All of them. A soft shadow under each only while they sit close together (the still picture). */
export function draw(c: CanvasRenderingContext2D, wings: CanvasImageSource, all: Paper[], s: number, t: number, shade = false) {
  for (const p of all) {
    c.shadowColor = shade ? "rgb(70 60 50 / 42%)" : "transparent";
    c.shadowBlur = shade ? s * 0.012 : 0;
    c.shadowOffsetX = shade ? s * 0.004 : 0;
    c.shadowOffsetY = shade ? s * 0.007 : 0;
    one(c, wings, p, s, t);
  }
  c.globalAlpha = 1;
}
/** Seconds after which none is left. */
export const GONE = 1.95;
