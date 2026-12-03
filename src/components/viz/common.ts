import * as THREE from 'three';
import type { Function2Model } from '../../engine/calculus';
import { sampleSurface, type SurfaceData } from '../../engine/surfaces/sampling';
import { contourSegments, niceLevels, sampleGrid } from '../../engine/numerical/contours';
import type { SceneManager } from '../../engine/rendering/SceneManager';
import { axes, heightColor, label, niceStep, segments, surfaceMesh, surfaceWire, PALETTE } from '../../engine/rendering/objects';

/**
 * Vertical exaggeration: if the surface is much taller than the domain is wide, shrink z so the
 * whole picture fits. Returns 1 when no rescaling is needed. Never enlarges (flat surfaces stay flat).
 */
export function zScaleFor(data: SurfaceData, range: number): number {
  const span = Math.max(Math.abs(data.zmin), Math.abs(data.zmax));
  if (!(span > 0)) return 1;
  const s = (1.4 * range) / span;
  return s >= 1 ? 1 : Number(s.toPrecision(2));
}

export interface SurfaceBuild {
  readonly data: SurfaceData;
  readonly mesh: THREE.Mesh;
  readonly zScale: number;
}

export function buildSurface(sm: SceneManager, m: Function2Model, range: number, opts: {
  n?: number; opacity?: number; wire?: boolean; contoursOnSurface?: boolean; floorContours?: boolean; showAxes?: boolean;
} = {}): SurfaceBuild {
  const n = opts.n ?? 90;
  const data = sampleSurface(m.f, m.fx, m.fy, { range, n, zClip: range * 25 });
  const zScale = zScaleFor(data, range);
  sm.mathGroup.scale.set(1, 1, zScale);
  const mesh = surfaceMesh(data, { opacity: opts.opacity ?? 0.92 });
  sm.mathGroup.add(mesh);
  if (opts.wire !== false) sm.mathGroup.add(surfaceWire(data, Math.max(1, Math.round(n / 12))));
  if (opts.contoursOnSurface || opts.floorContours) {
    const grid = sampleGrid(m.f, -range, range, -range, range, 120, 120);
    for (const k of niceLevels(grid, 10)) {
      const seg = contourSegments(grid, k);
      if (opts.contoursOnSurface) {
        const flat: number[] = [];
        for (let i = 0; i < seg.length; i += 4) flat.push(seg[i]!, seg[i + 1]!, k, seg[i + 2]!, seg[i + 3]!, k);
        if (flat.length) sm.mathGroup.add(segments(sm, flat, PALETTE.contour, 1.2, 0.8));
      }
      if (opts.floorContours) {
        const floor = Math.min(data.zmin, 0) - 0.02 * range / zScale;
        const flat: number[] = [];
        for (let i = 0; i < seg.length; i += 4) flat.push(seg[i]!, seg[i + 1]!, floor, seg[i + 2]!, seg[i + 3]!, floor);
        if (flat.length) sm.mathGroup.add(segments(sm, flat, PALETTE.contour, 1.2, 0.6));
      }
    }
  }
  if (opts.showAxes !== false) {
    sm.mathGroup.add(axes(sm, range, Math.min(data.zmin, 0) - 0.3 / zScale, Math.max(data.zmax, 0) + 0.3 / zScale, true));
  }
  return { data, mesh, zScale };
}

export const fmtScale = (s: number) => (s === 1 ? '' : `Vertical scale ×${s} (shape and tangency are preserved; apparent steepness is not).`);

/** 2D contour map in the plane z = 0 with levels coloured low→high. Returns the levels used. */
export function buildContourMap(sm: SceneManager, f: (x: number, y: number) => number, range: number, count = 14, res = 160): number[] {
  const grid = sampleGrid(f, -range, range, -range, range, res, res);
  const levels = niceLevels(grid, count);
  const lo = levels[0] ?? 0, hi = levels[levels.length - 1] ?? 1;
  levels.forEach((k) => {
    const seg = contourSegments(grid, k);
    if (!seg.length) return;
    const flat: number[] = [];
    for (let i = 0; i < seg.length; i += 4) flat.push(seg[i]!, seg[i + 1]!, 0, seg[i + 2]!, seg[i + 3]!, 0);
    const c = heightColor(hi > lo ? (k - lo) / (hi - lo) : 0.5);
    sm.mathGroup.add(segments(sm, flat, c.getHex(), 1.6));
  });
  // axes + light grid
  const r = range;
  const step = niceStep(range);
  const flat: number[] = [];
  for (let v = -Math.floor(r / step) * step; v <= r + 1e-9; v += step) flat.push(v, -r, -0.01, v, r, -0.01, -r, v, -0.01, r, v, -0.01);
  sm.mathGroup.add(segments(sm, flat, PALETTE.grid, 1));
  sm.mathGroup.add(segments(sm, [-r, 0, -0.005, r, 0, -0.005, 0, -r, -0.005, 0, r, -0.005], PALETTE.axis, 1.4));
  sm.mathGroup.add(label('x', [r * 1.04, -0.12 * r / 3, 0], '#333', 0.25 * r / 3));
  sm.mathGroup.add(label('y', [0.1 * r / 3, r * 1.04, 0], '#333', 0.25 * r / 3));
  return levels;
}
