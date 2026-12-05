/**
 * Hero stage: "many intelligences, one direction" in 3D.
 * A funnel of lanes (the tools, data, people and AIs a business uses) starts
 * spread in depth on the left, rotates slowly around its axis and converges
 * into one node; from there a single lavender line leaves to the right.
 * Particles travel along the lanes and continue on the direction line.
 *
 * Raw WebGL1, no dependencies. Pauses off screen, in hidden tabs and on demand.
 * Not started under prefers-reduced-motion (the SVG still stays).
 */

const VERT = `
attribute float aLane;   // lane index, -1 = direction line
attribute float aT;      // position along the path (lines) or phase (particles)
attribute float aSeed;   // per-particle random
uniform float uTime;
uniform float uRot;
uniform float uParticles; // 1 when drawing particles, 0 for lines
uniform float uHeads;     // 1 when drawing the fixed nodes
uniform float uOffset;    // vertical offset (thickens the direction line)
uniform mat4 uProj;
uniform mat4 uView;
uniform float uDpr;
uniform float uSize;
uniform vec4 uLanes[24];   // xyz start, w radius scale
varying float vMix;        // 0 neutral -> 1 accent
varying float vAlpha;
varying float vPoint;      // 1 for point sprites

vec3 bez(vec3 a, vec3 b, vec3 c, vec3 d, float t) {
  float u = 1.0 - t;
  return u*u*u*a + 3.0*u*u*t*b + 3.0*u*t*t*c + t*t*t*d;
}

void main() {
  vec3 end = vec3(0.55, 0.0, 0.0);
  vec3 p;
  float t = aT;
  float alpha;
  if (aLane < 0.0) {
    if (uParticles > 0.5) t = fract(aT + uTime * (0.07 + aSeed * 0.05));
    p = mix(end, vec3(3.4, 0.0, 0.0), t);
    vMix = 1.0;
    alpha = uParticles > 0.5 ? (1.0 - t) * 0.95 : 0.95 * (1.0 - smoothstep(0.55, 1.0, t));
  } else {
    vec4 L = uLanes[int(aLane)];
    vec3 s = L.xyz;
    if (uParticles > 0.5) t = fract(aT + uTime * (0.045 + aSeed * 0.035));
    vec3 c1 = vec3(-0.65, s.y * 0.92, s.z * 0.92);
    vec3 c2 = vec3(0.1, s.y * 0.22, s.z * 0.22);
    p = bez(s, c1, c2, end, t);
    vMix = smoothstep(0.62, 1.0, t);
    alpha = uParticles > 0.5 ? smoothstep(0.0, 0.08, t) * (0.55 + 0.45 * vMix) : 0.16 + 0.26 * vMix;
  }
  p.y += uOffset;
  // rotate the funnel around its axis (x)
  float cr = cos(uRot), sr = sin(uRot);
  p = vec3(p.x, p.y * cr - p.z * sr, p.y * sr + p.z * cr);
  vec4 view = uView * vec4(p, 1.0);
  gl_Position = uProj * view;
  float depth = clamp((-view.z - 1.2) / 3.0, 0.0, 1.0);
  float size = uSize * (0.7 + aSeed * 0.8);
  if (uHeads > 0.5) {
    alpha = aLane < 0.0 ? 1.0 : 0.9;
    vMix = aLane < 0.0 ? 1.0 : 0.0;
    size = aLane < 0.0 ? uSize * 4.4 : uSize * 2.1;
  }
  vAlpha = alpha * mix(1.0, 0.45, depth);
  gl_PointSize = uParticles > 0.5 ? size * uDpr * (3.2 / -view.z) : 1.0;
  vPoint = uParticles;
}`;

const FRAG = `
precision mediump float;
uniform vec3 uInk;
uniform vec3 uAccent;
varying float vMix;
varying float vAlpha;
varying float vPoint;
void main() {
  float a = vAlpha;
  if (vPoint > 0.5) {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    a *= smoothstep(0.5, 0.18, r);
  }
  gl_FragColor = vec4(mix(uInk, uAccent, vMix) * a, a);
}`;

type Mat4 = Float32Array;

function perspective(fovy: number, aspect: number, near: number, far: number): Mat4 {
  const f = 1 / Math.tan(fovy / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (far + near) * nf,
    -1,
    0,
    0,
    2 * far * near * nf,
    0,
  ]);
}

function lookAt(eye: number[], target: number[], up: number[]): Mat4 {
  const [ex, ey, ez] = eye as [number, number, number];
  let zx = ex - target[0]!,
    zy = ey - target[1]!,
    zz = ez - target[2]!;
  let l = Math.hypot(zx, zy, zz);
  zx /= l;
  zy /= l;
  zz /= l;
  let xx = up[1]! * zz - up[2]! * zy,
    xy = up[2]! * zx - up[0]! * zz,
    xz = up[0]! * zy - up[1]! * zx;
  l = Math.hypot(xx, xy, xz);
  xx /= l;
  xy /= l;
  xz /= l;
  const yx = zy * xz - zz * xy,
    yy = zz * xx - zx * xz,
    yz = zx * xy - zy * xx;
  return new Float32Array([
    xx,
    yx,
    zx,
    0,
    xy,
    yy,
    zy,
    0,
    xz,
    yz,
    zz,
    0,
    -(xx * ex + xy * ey + xz * ez),
    -(yx * ex + yy * ey + yz * ez),
    -(zx * ex + zy * ey + zz * ez),
    1,
  ]);
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export interface StageHandle {
  pause(): void;
  play(): void;
  destroy(): void;
  readonly playing: boolean;
}

export function startStage(canvas: HTMLCanvasElement): StageHandle | null {
  const gl = canvas.getContext('webgl', {
    antialias: true,
    alpha: true,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
    return s;
  };
  const prog = gl.createProgram()!;
  try {
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link');
  } catch (err) {
    if (import.meta.env.DEV) console.warn('[hero-stage] WebGL unavailable:', err);
    (canvas.dataset as DOMStringMap).stageError = String(err).slice(0, 300);
    return null;
  }
  gl.useProgram(prog);

  const small = window.matchMedia('(max-width: 767px)').matches;
  const LANES = small ? 12 : 18;
  const PER_LANE = small ? 26 : 42;
  const DIRECTION = small ? 70 : 130;
  const SEG = 72;

  // Lanes: start points spread on a disc around the x axis (golden angle), varied depth.
  const lanes = new Float32Array(24 * 4);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < LANES; i++) {
    const a = i * 2.39996323;
    const r = 0.26 + 0.46 * Math.sqrt((i + 0.5) / LANES);
    lanes.set([-1.8 + rnd() * 0.4, Math.cos(a) * r, Math.sin(a) * r * 1.2, 1], i * 4);
  }

  // Geometry buffers: [lane, t, seed]
  const lineData: number[] = [];
  const lineRanges: Array<[number, number]> = [];
  for (let i = -1; i < LANES; i++) {
    const start = lineData.length / 3;
    for (let k = 0; k <= SEG; k++) lineData.push(i, k / SEG, 0);
    lineRanges.push([start, SEG + 1]);
  }
  const pointData: number[] = [];
  for (let i = 0; i < LANES; i++) for (let k = 0; k < PER_LANE; k++) pointData.push(i, rnd(), rnd());
  for (let k = 0; k < DIRECTION; k++) pointData.push(-1, rnd(), rnd());
  // Lane heads (the "intelligences"): fixed nodes at t = 0, sizes varied by seed
  const headStart = pointData.length / 3;
  for (let i = 0; i < LANES; i++) pointData.push(i, 0, 0.2 + rnd() * 0.6);
  // Convergence node (the direction)
  pointData.push(-1, 0, 0.5);

  const mkBuf = (data: number[]) => {
    const b = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    return b;
  };
  const lineBuf = mkBuf(lineData);
  const pointBuf = mkBuf(pointData);
  const loc = {
    lane: gl.getAttribLocation(prog, 'aLane'),
    t: gl.getAttribLocation(prog, 'aT'),
    seed: gl.getAttribLocation(prog, 'aSeed'),
  };
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = {
    time: u('uTime'),
    rot: u('uRot'),
    particles: u('uParticles'),
    heads: u('uHeads'),
    offset: u('uOffset'),
    proj: u('uProj'),
    view: u('uView'),
    dpr: u('uDpr'),
    size: u('uSize'),
    lanes: u('uLanes'),
    ink: u('uInk'),
    accent: u('uAccent'),
  };
  gl.uniform4fv(U.lanes, lanes);
  gl.uniform3fv(U.ink, hexToRgb('#C9CEDA'));
  gl.uniform3fv(U.accent, hexToRgb('#9692FF'));
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const bind = (buf: WebGLBuffer) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const stride = 12;
    gl.enableVertexAttribArray(loc.lane);
    gl.vertexAttribPointer(loc.lane, 1, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(loc.t);
    gl.vertexAttribPointer(loc.t, 1, gl.FLOAT, false, stride, 4);
    gl.enableVertexAttribArray(loc.seed);
    gl.vertexAttribPointer(loc.seed, 1, gl.FLOAT, false, stride, 8);
  };

  let dpr = 1;
  let aspect = 2;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    gl.viewport(0, 0, w, h);
    const fov = (30 * Math.PI) / 180;
    gl.uniformMatrix4fv(U.proj, false, perspective(fov, aspect, 0.1, 20));
    gl.uniform1f(U.dpr, dpr);
    gl.uniform1f(U.size, small ? 2.8 : 2.9);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  // Camera: fit the scene's width (x -1.8..2.1) and height (±0.95) to the stage
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) window.addEventListener('pointermove', onPointer, { passive: true });

  let playing = false;
  let raf = 0;
  let last = performance.now();
  let time = 8;

  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    const tan = Math.tan((30 * Math.PI) / 360);
    // fit the width (x -1.8..2.3); let the funnel bleed vertically on very wide stages
    const dist = Math.max(3.7 / (2 * tan * aspect), 1.3 / (2 * tan));
    const yaw = -0.42 + Math.sin(time * 0.09) * 0.06 + pointer.x * 0.12;
    const pitch = 0.16 + pointer.y * 0.07;
    const target = [0.12, 0, 0];
    const eye = [
      target[0]! + Math.sin(yaw) * dist * Math.cos(pitch),
      Math.sin(pitch) * dist,
      Math.cos(yaw) * dist * Math.cos(pitch),
    ];
    gl.uniformMatrix4fv(U.view, false, lookAt(eye, target, [0, 1, 0]));
    gl.uniform1f(U.time, time);
    gl.uniform1f(U.rot, time * 0.11);

    gl.clear(gl.COLOR_BUFFER_BIT);
    // lines
    gl.uniform1f(U.particles, 0);
    gl.uniform1f(U.offset, 0);
    bind(lineBuf);
    for (const [start, count] of lineRanges) gl.drawArrays(gl.LINE_STRIP, start, count);
    // the direction line, drawn twice more with a hair of offset so it reads ~2px
    const dir = lineRanges[0]!;
    for (const o of [0.0022, -0.0022]) {
      gl.uniform1f(U.offset, o);
      gl.drawArrays(gl.LINE_STRIP, dir[0], dir[1]);
    }
    gl.uniform1f(U.offset, 0);
    // particles + heads
    gl.uniform1f(U.particles, 1);
    gl.uniform1f(U.heads, 0);
    bind(pointBuf);
    gl.drawArrays(gl.POINTS, 0, headStart);
    gl.uniform1f(U.heads, 1);
    gl.uniform1f(U.time, 0);
    gl.drawArrays(gl.POINTS, headStart, LANES + 1);

    if (playing) raf = requestAnimationFrame(frame);
  };

  const play = () => {
    if (playing) return;
    playing = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    playing = false;
    cancelAnimationFrame(raf);
  };

  // Draw one frame immediately so the canvas is never blank
  frame(performance.now());

  return {
    play,
    pause,
    destroy() {
      pause();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
    get playing() {
      return playing;
    },
  };
}
