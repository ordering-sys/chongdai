/**
 * The avenue as a place one can walk into, from one photograph: a long box with the leaves
 * on its floor, the trunks for walls and the crowns for a ceiling. Every point of the screen
 * looks along its own ray to that box and asks the photo for what stands there, so near trees
 * pass faster than far ones. What lies beside the photo is taken from a little further down
 * the avenue, mirrored. All lengths are in the height of the photographer's eyes.
 */

/** The photo: its shape, the point where the avenue ends in it, and how far away the trees stand on each side. */
export const AVENUE = { shape: 1436 / 1790, x: 0.425, y: 0.621, left: 2.25, right: 1.4 };

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAGMENT = `precision highp float;
uniform sampler2D photo;uniform vec2 size,end;uniform vec3 eye;uniform float px,light;
const vec2 VP=vec2(${AVENUE.x},${AVENUE.y});const float A=${AVENUE.shape.toFixed(5)};
void main(){
  vec2 at=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
  vec2 s=(at-end)/px;s+=vec2(equal(s,vec2(0.)))*1e-5;
  vec2 wall=vec2(s.x>0.?${AVENUE.right.toFixed(3)}:-${AVENUE.left.toFixed(3)},s.y>0.?1.:-5.);
  vec2 far=(wall-eye.xy)/s;
  float t=min(min(far.x,far.y),40.-eye.z);
  vec3 q=vec3(eye.xy+s*t,eye.z+t);
  float near=max(q.x>0.?q.x/.455:-q.x/.336,q.y>0.?q.y/.374:-q.y/.612);
  if(q.z<near)q.z=2.*near-q.z;
  vec3 c=texture2D(photo,VP+q.xy/q.z*vec2(1./A,1.)).rgb;
  float r=length(at-end)/length(max(end,size-end));
  c+=vec3(1.,.86,.6)*.34*light*exp(-r*r*7.);
  float day=1.-smoothstep(1.62*light-.62,1.62*light,r);
  gl_FragColor=vec4(mix(c,vec3(.9804,.9529,.902),day),1.);
}`;

export type Walk = { end: [number, number]; px: number; eye: [number, number, number]; light: number };

/** Paints the walk on its own canvas in `host`. Null when the browser can't. */
export function avenue(host: HTMLElement, photo: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  const end = () => { gl.getExtension("WEBGL_lose_context")?.loseContext(); canvas.remove(); };
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { end(); return null; }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [name, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
  try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo); } catch { end(); return null; }
  const at = (name: string) => gl.getUniformLocation(program, name);
  const spots = { size: at("size"), end: at("end"), eye: at("eye"), px: at("px"), light: at("light") };
  host.append(canvas);

  return {
    canvas,
    draw({ end: vp, px, eye, light }: Walk, dpr: number) {
      const w = Math.round(host.clientWidth * dpr), h = Math.round(host.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(spots.size, w, h);
      gl.uniform2f(spots.end, vp[0] * dpr, vp[1] * dpr);
      gl.uniform3f(spots.eye, ...eye);
      gl.uniform1f(spots.px, px * dpr);
      gl.uniform1f(spots.light, light);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    end,
  };
}
