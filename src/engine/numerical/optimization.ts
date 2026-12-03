import type { Function2Model } from '../calculus/model';

/**
 * Critical points and their classification.
 *
 * Locating: Newton's method on the system ∇f = 0, i.e. solve H(p)·Δ = −∇f(p), using the SYMBOLIC
 * Hessian. Newton converges quadratically near a nondegenerate root but can diverge or stall
 * elsewhere, so we start from a grid of seeds, discard runs that leave the window or do not
 * converge, and merge duplicates. The output is therefore a numerical approximation, and points
 * where H is singular (D = 0) may be missed or found only to low accuracy — the UI says so.
 *
 * Classifying: Second Derivatives Test with D = f_xx f_yy − f_xy².
 */

export type Classification = 'local minimum' | 'local maximum' | 'saddle point' | 'inconclusive (D = 0)';

export interface CriticalPoint {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fxx: number;
  readonly fxy: number;
  readonly fyy: number;
  readonly D: number;
  readonly classification: Classification;
  /** Residual |∇f| at the returned point (how close to exactly critical the approximation is). */
  readonly residual: number;
}

/** Tolerance below which D is treated as zero. Scaled by the Hessian's size so it is unit-consistent. */
const RELATIVE_ZERO = 1e-9;

export function classify(fxx: number, fxy: number, fyy: number): { D: number; classification: Classification } {
  const D = fxx * fyy - fxy * fxy;
  const scale = Math.max(1, fxx * fxx, fyy * fyy, fxy * fxy);
  if (Math.abs(D) <= RELATIVE_ZERO * scale) return { D, classification: 'inconclusive (D = 0)' };
  if (D < 0) return { D, classification: 'saddle point' };
  return { D, classification: fxx > 0 ? 'local minimum' : 'local maximum' };
}

export function newtonCritical(m: Function2Model, x0: number, y0: number, maxIter = 50, tol = 1e-12): { x: number; y: number; residual: number; converged: boolean } {
  let x = x0, y = y0;
  for (let it = 0; it < maxIter; it++) {
    const gx = m.fx(x, y), gy = m.fy(x, y);
    const r = Math.hypot(gx, gy);
    if (!Number.isFinite(r)) return { x, y, residual: r, converged: false };
    if (r < tol) return { x, y, residual: r, converged: true };
    const a = m.fxx(x, y), b = m.fxy(x, y), d = m.fyy(x, y);
    const det = a * d - b * b;
    if (!Number.isFinite(det) || Math.abs(det) < 1e-14) {
      // Singular Hessian: the Newton step is undefined. Stop and accept only if already close.
      return { x, y, residual: r, converged: r < 1e-6 };
    }
    // solve [a b; b d][dx dy]^T = -[gx gy]^T
    const dx = (-gx * d + gy * b) / det;
    const dy = (-gy * a + gx * b) / det;
    x += dx;
    y += dy;
  }
  const r = Math.hypot(m.fx(x, y), m.fy(x, y));
  return { x, y, residual: r, converged: r < 1e-8 };
}

export function findCriticalPoints(m: Function2Model, range: number, seedsPerAxis = 9): CriticalPoint[] {
  const found: CriticalPoint[] = [];
  const mergeDist = range * 1e-4;
  for (let i = 0; i < seedsPerAxis; i++) {
    for (let j = 0; j < seedsPerAxis; j++) {
      const sx = -range + (2 * range * (i + 0.5)) / seedsPerAxis;
      const sy = -range + (2 * range * (j + 0.5)) / seedsPerAxis;
      const res = newtonCritical(m, sx, sy);
      if (!res.converged) continue;
      if (Math.abs(res.x) > range || Math.abs(res.y) > range) continue;
      if (found.some((p) => Math.hypot(p.x - res.x, p.y - res.y) < mergeDist)) continue;
      const fxx = m.fxx(res.x, res.y), fxy = m.fxy(res.x, res.y), fyy = m.fyy(res.x, res.y);
      const { D, classification } = classify(fxx, fxy, fyy);
      // snap tiny values to zero for display (|x| < 1e-10 is numerical noise around an exact 0)
      const snap = (v: number) => (Math.abs(v) < 1e-10 ? 0 : v);
      found.push({ x: snap(res.x), y: snap(res.y), z: m.f(res.x, res.y), fxx, fxy, fyy, D, classification, residual: res.residual });
    }
  }
  return found.sort((p, q) => p.x - q.x || p.y - q.y);
}

/** One step of gradient ascent/descent — used to show the path of steepest change. */
export function gradientPath(m: Function2Model, x0: number, y0: number, step: number, n: number, ascend: boolean): [number, number][] {
  const pts: [number, number][] = [[x0, y0]];
  let x = x0, y = y0;
  const s = ascend ? step : -step;
  for (let i = 0; i < n; i++) {
    const gx = m.fx(x, y), gy = m.fy(x, y);
    const g = Math.hypot(gx, gy);
    if (!Number.isFinite(g) || g < 1e-9) break;
    x += (s * gx) / g;
    y += (s * gy) / g;
    pts.push([x, y]);
  }
  return pts;
}
