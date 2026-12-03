/**
 * Surface sampling — converts mathematics into plain typed arrays that the rendering layer turns
 * into Three.js geometry. No Three.js import here, so this is unit-testable in Node.
 *
 * Coordinate convention: mathematical (x, y, z) with z = f(x, y) "up". The renderer maps math z to
 * the screen's vertical axis; that mapping lives in rendering/, not here.
 */

export type F2 = (x: number, y: number) => number;

export interface SurfaceData {
  readonly n: number;                 // samples per side = n+1
  readonly positions: Float32Array;   // (n+1)^2 * 3 — math coords, z clipped to [zmin,zmax]
  readonly normals: Float32Array;     // unit normals from the analytic gradient: (−f_x, −f_y, 1)/|…|
  readonly valid: Uint8Array;         // 1 where f is finite and within the clip box
  readonly indices: Uint32Array;      // triangles using only valid vertices
  readonly zmin: number;
  readonly zmax: number;
}

export interface SampleOptions {
  readonly range: number;              // square domain [-range, range]^2
  readonly n: number;                  // cells per side
  /** Clip |z| beyond this to keep e.g. 1/(x^2+y^2) from blowing up the view. */
  readonly zClip: number;
}

/**
 * Why normals use (−f_x, −f_y, 1): the graph is the level surface F(x,y,z) = f(x,y) − z = 0 and
 * ∇F = (f_x, f_y, −1) is normal to it (§14.6). We flip the sign so normals point "up" for lighting.
 */
export function sampleSurface(f: F2, fx: F2, fy: F2, opts: SampleOptions): SurfaceData {
  const { range, n, zClip } = opts;
  const N = n + 1;
  const positions = new Float32Array(N * N * 3);
  const normals = new Float32Array(N * N * 3);
  const valid = new Uint8Array(N * N);
  let zmin = Infinity, zmax = -Infinity;
  for (let j = 0; j < N; j++) {
    const y = -range + (2 * range * j) / n;
    for (let i = 0; i < N; i++) {
      const x = -range + (2 * range * i) / n;
      const idx = j * N + i;
      const z = f(x, y);
      const ok = Number.isFinite(z) && Math.abs(z) <= zClip;
      valid[idx] = ok ? 1 : 0;
      positions[3 * idx] = x;
      positions[3 * idx + 1] = y;
      positions[3 * idx + 2] = ok ? z : 0;
      if (ok) { zmin = Math.min(zmin, z); zmax = Math.max(zmax, z); }
      let nx = -fx(x, y), ny = -fy(x, y), nz = 1;
      if (!Number.isFinite(nx) || !Number.isFinite(ny)) { nx = 0; ny = 0; }
      const len = Math.hypot(nx, ny, nz);
      normals[3 * idx] = nx / len;
      normals[3 * idx + 1] = ny / len;
      normals[3 * idx + 2] = nz / len;
    }
  }
  const tri: number[] = [];
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const a = j * N + i, b = a + 1, c = a + N, d = c + 1;
      if (valid[a] && valid[b] && valid[d]) tri.push(a, b, d);
      if (valid[a] && valid[d] && valid[c]) tri.push(a, d, c);
    }
  }
  if (!Number.isFinite(zmin)) { zmin = -1; zmax = 1; }
  return { n, positions, normals, valid, indices: Uint32Array.from(tri), zmin, zmax };
}

/** Trace curve of the surface in the vertical plane y = b (fixedVar 'y') or x = a (fixedVar 'x'). */
export function traceCurve(f: F2, fixedVar: 'x' | 'y', fixedValue: number, range: number, samples = 200, zClip = Infinity): [number, number, number][][] {
  const pieces: [number, number, number][][] = [];
  let current: [number, number, number][] = [];
  for (let i = 0; i <= samples; i++) {
    const s = -range + (2 * range * i) / samples;
    const x = fixedVar === 'y' ? s : fixedValue;
    const y = fixedVar === 'y' ? fixedValue : s;
    const z = f(x, y);
    if (Number.isFinite(z) && Math.abs(z) <= zClip) current.push([x, y, z]);
    else if (current.length) { pieces.push(current); current = []; }
  }
  if (current.length > 1) pieces.push(current);
  return pieces.filter((p) => p.length > 1);
}
