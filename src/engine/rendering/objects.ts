import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import type { SurfaceData } from '../surfaces/sampling';
import type { MeshData } from '../surfaces/implicit';
import type { SceneManager } from './SceneManager';

/**
 * Reusable Three.js builders. Each takes plain mathematical data (typed arrays / tuples in math
 * coordinates) and returns an Object3D. Visualizations compose these; none of them computes
 * mathematics itself.
 */

export const PALETTE = {
  surface: 0x3b6ea5,
  plane: 0xe0a030,
  xTrace: 0xc0392b,
  yTrace: 0x1e8449,
  gradient: 0x8e44ad,
  direction: 0xd35400,
  constraint: 0x16a085,
  point: 0x111111,
  axis: 0x444444,
  grid: 0xd6d2c8,
  contour: 0x2c3e50,
} as const;

/** Height colormap (cool → warm), perceptually ordered so colour encodes z monotonically. */
export function heightColor(t: number, out = new THREE.Color()): THREE.Color {
  const s = Math.min(1, Math.max(0, t));
  // hue 0.62 (blue) → 0.08 (orange)
  return out.setHSL(0.62 - 0.54 * s, 0.55, 0.42 + 0.18 * s);
}

export function surfaceMesh(data: SurfaceData, opts: { opacity?: number; colorByHeight?: boolean; wireframe?: boolean } = {}): THREE.Mesh {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(data.normals, 3));
  if (opts.colorByHeight !== false) {
    const colors = new Float32Array(data.positions.length);
    const c = new THREE.Color();
    const span = data.zmax - data.zmin || 1;
    for (let i = 0; i < data.positions.length / 3; i++) {
      heightColor((data.positions[3 * i + 2]! - data.zmin) / span, c);
      colors[3 * i] = c.r; colors[3 * i + 1] = c.g; colors[3 * i + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }
  geo.setIndex(new THREE.BufferAttribute(data.indices, 1));
  const mat = new THREE.MeshPhongMaterial({
    color: opts.colorByHeight === false ? PALETTE.surface : 0xffffff,
    vertexColors: opts.colorByHeight !== false,
    side: THREE.DoubleSide,
    shininess: 30,
    transparent: (opts.opacity ?? 1) < 1,
    opacity: opts.opacity ?? 1,
    depthWrite: (opts.opacity ?? 1) >= 1,
    wireframe: opts.wireframe ?? false,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
  return new THREE.Mesh(geo, mat);
}

/** Grid lines drawn on the surface itself (constant-x and constant-y curves = traces). */
export function surfaceWire(data: SurfaceData, every: number, color = 0x1c2833, opacity = 0.25): THREE.LineSegments {
  const N = data.n + 1;
  const pts: number[] = [];
  const p = data.positions;
  const v = data.valid;
  for (let j = 0; j < N; j += every)
    for (let i = 0; i + 1 < N; i++) {
      const a = j * N + i, b = a + 1;
      if (v[a] && v[b]) pts.push(p[3 * a]!, p[3 * a + 1]!, p[3 * a + 2]!, p[3 * b]!, p[3 * b + 1]!, p[3 * b + 2]!);
    }
  for (let i = 0; i < N; i += every)
    for (let j = 0; j + 1 < N; j++) {
      const a = j * N + i, b = a + N;
      if (v[a] && v[b]) pts.push(p[3 * a]!, p[3 * a + 1]!, p[3 * a + 2]!, p[3 * b]!, p[3 * b + 1]!, p[3 * b + 2]!);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
}

export function implicitMesh(data: MeshData, color: number, opacity = 0.85): THREE.Mesh {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(data.normals, 3));
  return new THREE.Mesh(geo, new THREE.MeshPhongMaterial({ color, side: THREE.DoubleSide, transparent: opacity < 1, opacity, shininess: 40, depthWrite: opacity >= 1 }));
}

/** Thick polyline (screen-space width in pixels). */
export function polyline(sm: SceneManager, pts: readonly (readonly [number, number, number])[], color: number, width = 3, dashed = false): Line2 {
  const geo = new LineGeometry();
  geo.setPositions(pts.flatMap((p) => [p[0], p[1], p[2]]));
  const mat = new LineMaterial({ color, linewidth: width, dashed, dashSize: 0.15, gapSize: 0.1, worldUnits: false });
  sm.registerLineMaterial(mat);
  const line = new Line2(geo, mat);
  if (dashed) line.computeLineDistances();
  return line;
}

/** Thick independent segments, flat array [x1,y1,z1,x2,y2,z2,...]. */
export function segments(sm: SceneManager, flat: readonly number[], color: number, width = 1.5, opacity = 1): LineSegments2 {
  const geo = new LineSegmentsGeometry();
  geo.setPositions(flat as number[]);
  const mat = new LineMaterial({ color, linewidth: width, transparent: opacity < 1, opacity, worldUnits: false });
  sm.registerLineMaterial(mat);
  return new LineSegments2(geo, mat);
}

export function pointMarker(p: readonly [number, number, number], color: number = PALETTE.point, radius = 0.07): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 14), new THREE.MeshPhongMaterial({ color }));
  m.position.set(p[0], p[1], p[2]);
  return m;
}

/** Arrow from `from` along vector `v` (math coords). Zero vectors produce an empty group. */
export function arrow(from: readonly [number, number, number], v: readonly [number, number, number], color: number, headScale = 1): THREE.Object3D {
  const len = Math.hypot(v[0], v[1], v[2]);
  if (!(len > 1e-9) || !Number.isFinite(len)) return new THREE.Group();
  const dir = new THREE.Vector3(v[0] / len, v[1] / len, v[2] / len);
  const head = Math.min(0.28 * headScale, len * 0.4);
  const a = new THREE.ArrowHelper(dir, new THREE.Vector3(from[0], from[1], from[2]), len, color, head, head * 0.55);
  // ArrowHelper's line is 1px; add a cylinder shaft for visibility
  const shaftLen = Math.max(len - head, 0.0001);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025 * headScale, 0.025 * headScale, shaftLen, 10), new THREE.MeshPhongMaterial({ color }));
  shaft.position.set(0, shaftLen / 2, 0);
  a.add(shaft);
  return a;
}

/** Plane patch z = L(x,y) over the square |x−a|,|y−b| ≤ half. */
export function planePatch(L: (x: number, y: number) => number, a: number, b: number, half: number, color: number = PALETTE.plane, opacity = 0.55): THREE.Mesh {
  const geo = new THREE.BufferGeometry();
  const xs = [a - half, a + half, a + half, a - half];
  const ys = [b - half, b - half, b + half, b + half];
  const pos = new Float32Array(12);
  for (let i = 0; i < 4; i++) { pos[3 * i] = xs[i]!; pos[3 * i + 1] = ys[i]!; pos[3 * i + 2] = L(xs[i]!, ys[i]!); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshPhongMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity, depthWrite: false }));
}

/** Translucent vertical plane x = c or y = c — the cutting plane that produces a trace. */
export function verticalPlane(fixed: 'x' | 'y', c: number, range: number, zmin: number, zmax: number, color: number): THREE.Mesh {
  const geo = new THREE.BufferGeometry();
  const pts = fixed === 'y'
    ? [[-range, c, zmin], [range, c, zmin], [range, c, zmax], [-range, c, zmax]]
    : [[c, -range, zmin], [c, range, zmin], [c, range, zmax], [c, -range, zmax]];
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.12, depthWrite: false }));
}

/** Text sprite (axis labels). Canvas texture is disposed with the material via disposeObject. */
export function label(text: string, p: readonly [number, number, number], color = '#333', size = 0.35): THREE.Sprite {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const fontPx = 64;
  canvas.width = 128; canvas.height = 128;
  if (ctx) {
    ctx.font = `italic ${fontPx}px "Times New Roman", serif`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  sprite.position.set(p[0], p[1], p[2]);
  sprite.scale.set(size, size, size);
  return sprite;
}

/** Coordinate axes with labels, and optional xy-grid. Lengths in math units. */
export function axes(sm: SceneManager, range: number, zLo: number, zHi: number, showGrid: boolean, zLabel = 'z'): THREE.Group {
  const g = new THREE.Group();
  const r = range * 1.15;
  g.add(segments(sm, [-r, 0, 0, r, 0, 0, 0, -r, 0, 0, r, 0, 0, 0, zLo, 0, 0, zHi], PALETTE.axis, 1.6));
  g.add(label('x', [r + 0.25, 0, 0]));
  g.add(label('y', [0, r + 0.25, 0]));
  g.add(label(zLabel, [0, 0, zHi + 0.25]));
  if (showGrid) {
    const flat: number[] = [];
    const step = niceStep(range);
    for (let v = -Math.floor(range / step) * step; v <= range + 1e-9; v += step) {
      flat.push(v, -range, 0, v, range, 0, -range, v, 0, range, v, 0);
    }
    g.add(segments(sm, flat, PALETTE.grid, 1, 0.9));
  }
  return g;
}

/** Grid spacing of 1, 2 or 5 × 10^k giving roughly 4–10 lines per half-axis. */
export function niceStep(range: number): number {
  const raw = range / 5;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : 5) * p;
}
