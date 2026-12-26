import { ART } from "./palette";

/** Where the cloth is: its middle line, half its breadth and its gathers at `u`, from her shoulder (0) to its far end (1). */
export type Line = (u: number) => { x: number; y: number; half: number };
export type ClothState = {
  line: Line;
  /** How much of it has come off her shoulder, 0 to 1. */
  out: number;
  /** How deep its folds are (0: it lies flat), and how far the ripple has run along it. */
  folds: number;
  phase: number;
  /** How far the pattern is laid out as the letter's border has it (1), rather than along the cloth's own length (0). */
  laid: number;
  opacity: number;
};
export type Cloth = { size: (w: number, h: number) => void; draw: (state: ClothState | null) => void; stop: () => void };

const LONG = 150, ACROSS = 5;
/** The breadth of one repeat of the pattern for a cloth 1 high, as in theme.css (`--tile`). */
const TILE = 0.67;

const VERTEX = `
attribute vec2 p; attribute vec3 t; uniform vec2 size; varying vec3 v;
void main() { v = t; gl_Position = vec4(p.x / size.x * 2.0 - 1.0, 1.0 - p.y / size.y * 2.0, 0.0, 1.0); }`;
const FRAGMENT = `
precision mediump float;
uniform sampler2D cloth; uniform float folds, phase, out_, opacity; varying vec3 v;
void main() {
  if (v.z > out_) discard;
  vec3 c = texture2D(cloth, vec2(v.x, v.y)).rgb;
  float a = v.z * 21.0 + v.y * 1.6 - phase, b = v.z * 47.0 - v.y * 2.4 + phase * 1.6;
  float slope = cos(a) * 0.62 + cos(b) * 0.38;
  float light = 1.0 + folds * (slope * 0.5 - 0.06);
  float shine = folds * pow(max(0.0, slope), 5.0) * 0.34;
  float hem = smoothstep(0.0, 0.02, v.y) * smoothstep(1.0, 0.98, v.y);
  float roll = 1.0 - folds * 0.55 * smoothstep(out_ - 0.05, out_, v.z) * step(out_, 0.995);
  vec3 lit = (c * light + shine * vec3(1.0, 0.9, 0.62)) * roll;
  float alpha = opacity * hem;
  gl_FragColor = vec4(lit * alpha, alpha);
}`;

/**
 * The gold cloth as one strip of small pieces, bent along a line by the film and lit as silk
 * is, by its folds. It has no clock: the same state always gives the same picture, so it folds
 * itself up again on the way back. Only our own picture of the cloth is used. Null where the
 * browser has no WebGL.
 */
export function weaveCloth(canvas: HTMLCanvasElement, ready: () => void): Cloth | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
  const shader = (kind: number, text: string) => { const s = gl.createShader(kind)!; gl.shaderSource(s, text); gl.compileShader(s); return s; };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const verts = new Float32Array((LONG + 1) * (ACROSS + 1) * 5), index = new Uint16Array(LONG * ACROSS * 6);
  let k = 0;
  for (let i = 0; i < LONG; i++) for (let j = 0; j < ACROSS; j++) {
    const a = i * (ACROSS + 1) + j, b = a + ACROSS + 1;
    for (const n of [a, b, a + 1, b, b + 1, a + 1]) index[k++] = n;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p"), t = gl.getAttribLocation(program, "t");
  gl.enableVertexAttribArray(p); gl.enableVertexAttribArray(t);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 20, 0);
  gl.vertexAttribPointer(t, 3, gl.FLOAT, false, 20, 8);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uniform = Object.fromEntries(["size", "folds", "phase", "out_", "opacity"].map((n) => [n, gl.getUniformLocation(program, n)]));

  let wide = 1, high = 1, loaded = false, over = false, blank = true;
  const picture = new Image();
  picture.decoding = "async";
  picture.onload = () => {
    if (over) return;
    // Powers of two repeat and shrink cleanly in every WebGL.
    const square = document.createElement("canvas");
    square.width = square.height = 512;
    square.getContext("2d")!.drawImage(picture, 0, 0, 512, 512);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, square);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    loaded = true;
    ready();
  };
  picture.src = ART.silk;

  return {
    size: (w, h) => {
      const dpr = Math.min(window.devicePixelRatio || 1, w > 900 ? 1.25 : 2);
      wide = w; high = h;
      const cw = Math.round(w * dpr), ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      gl.viewport(0, 0, cw, ch);
    },
    draw: (state) => {
      if (!state || !loaded) {
        if (!blank) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); blank = true; }
        return;
      }
      blank = false;
      const { line, out, folds, phase, laid, opacity } = state;
      let long = 0, was = line(0);
      for (let i = 0; i <= LONG; i++) {
        const u = i / LONG, here = line(u), next = line(Math.min(1, u + 5 / LONG)), back = line(Math.max(0, u - 5 / LONG));
        const dx = next.x - back.x, dy = next.y - back.y, l = Math.hypot(dx, dy) || 1;
        long += Math.hypot(here.x - was.x, here.y - was.y) / (here.half * 2 * TILE || 1);
        was = here;
        const s = long * (1 - laid) + ((here.x - wide / 2) / (here.half * 2 * TILE || 1) + 0.5) * laid;
        for (let j = 0; j <= ACROSS; j++) {
          const q = j / ACROSS, side = (q * 2 - 1) * here.half, n = (i * (ACROSS + 1) + j) * 5;
          verts[n] = here.x - (dy / l) * side; verts[n + 1] = here.y + (dx / l) * side;
          verts[n + 2] = s; verts[n + 3] = q; verts[n + 4] = u;
        }
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.DYNAMIC_DRAW);
      gl.uniform2f(uniform.size, wide, high);
      gl.uniform1f(uniform.folds, folds); gl.uniform1f(uniform.phase, phase); gl.uniform1f(uniform.out_, out); gl.uniform1f(uniform.opacity, opacity);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    },
    // The context itself stays with its canvas: React may start the film again on the same one.
    stop: () => { over = true; },
  };
}
