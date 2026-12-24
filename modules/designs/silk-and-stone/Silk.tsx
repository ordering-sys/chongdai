"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef } from "react";
import { cancelFrame, frame, type FrameData } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { ART } from "./palette";

const VERTEX = `attribute vec2 p; varying vec2 v; void main() { v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
/*
 * The hanging length is held at the top and free at the hem, so it moves more the lower
 * it is. Two slow waves run down it; the folds that turn to the window brighten a little.
 */
const FRAGMENT = `precision mediump float; uniform sampler2D silk; uniform float t, air; varying vec2 v;
void main() {
  float free = v.y * v.y, a = t * 1.15 - v.y * 4.3 + v.x * 2.4, b = t * 1.9 - v.y * 7.5 + v.x * 5.;
  float sway = (sin(a) + .45 * sin(b)) * free * air;
  vec4 c = texture2D(silk, vec2(v.x + sway * .017, v.y + abs(sway) * .0016));
  gl_FragColor = vec4(min(c.rgb * (1. + .05 * cos(a) * free * air), c.a), c.a);
}`;

/** Draws the silk's picture with a gentle breeze in it; returns null where WebGL isn't there. */
function painter(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(kind);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(gl.getAttribLocation(program, "p"));
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const time = gl.getUniformLocation(program, "t"), air = gl.getUniformLocation(program, "air");
  return {
    draw(seconds: number, strength: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(time, seconds);
      gl.uniform1f(air, strength);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    free: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}

/**
 * The single length of silk beside the arch. The picture (a rendered piece of cloth) is
 * always there; where the browser can, a canvas over it lets a gentle breeze through,
 * stronger for a moment as the walls slide away. It moves in the app's own frame loop
 * (motion's), about 30 times a second, only while on screen, and never with reduced motion.
 */
export function Silk() {
  const opened = useContext(DoorsOpenContext);
  const reduced = useReducedMotion();
  const box = useRef<HTMLSpanElement>(null);
  /** When the walls last let the air in, on the frame loop's clock. */
  const gust = useRef<number | null>(null);
  const wasOpen = useRef(opened);

  useEffect(() => {
    if (opened && !wasOpen.current) gust.current = performance.now();
    wasOpen.current = opened;
  }, [opened]);

  useEffect(() => {
    const img = box.current?.querySelector("img");
    if (!img || reduced || !opened) return;
    let gone = false;
    let stop = () => {};
    void img.decode().then(() => {
      if (gone || !box.current) return;
      const canvas = document.createElement("canvas");
      const ink = painter(canvas, img);
      if (!ink) return;
      const measure = () => {
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(img.clientWidth * scale);
        canvas.height = Math.round(img.clientHeight * scale);
      };
      measure();
      box.current.append(canvas);
      let last = 0;
      const tick = ({ timestamp }: FrameData) => {
        if (timestamp - last < 30) return;
        last = timestamp;
        const since = gust.current === null ? 9e9 : Math.max(0, timestamp - gust.current);
        ink.draw(timestamp / 1000, 1 + 1.5 * Math.exp(-since / 1500));
        img.style.opacity = "0";
      };
      const size = new ResizeObserver(measure);
      size.observe(img);
      const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) frame.update(tick, true); else cancelFrame(tick); });
      seen.observe(canvas);
      // The picture itself takes over again if the browser takes the canvas away.
      const still = () => { img.style.opacity = ""; canvas.remove(); };
      canvas.addEventListener("webglcontextlost", still);
      stop = () => {
        cancelFrame(tick);
        seen.disconnect();
        size.disconnect();
        canvas.removeEventListener("webglcontextlost", still);
        still();
        ink.free();
      };
    }, () => {});
    return () => { gone = true; stop(); };
  }, [reduced, opened]);

  return <span ref={box} className="ss-at ss-silk"><img src={ART.silk} width={375} height={1665} alt="" /></span>;
}
