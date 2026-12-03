import type { Function2Model } from '../calculus/model';
import { contourSegments, sampleGrid } from './contours';
import { chainSegments } from './polylines';

/**
 * Numerical support for the Lagrange-multiplier explorer: constrained optimisation of f on g = k.
 *
 * At a regular point of the constraint (∇g ≠ 0), a constrained extremum requires ∇f ∥ ∇g,
 * equivalently the 2D cross product  c(p) = f_x g_y − f_y g_x  vanishes. We trace the constraint
 * curve numerically, look for sign changes of c along it, and refine each by bisection with the
 * point re-projected onto the curve. These are numerical candidates, which must still be compared
 * by value (the method gives necessary, not sufficient, conditions).
 */

export interface LagrangeCandidate {
  readonly x: number;
  readonly y: number;
  readonly f: number;
  readonly lambda: number; // ∇f = λ∇g, λ = (∇f·∇g)/|∇g|²
}

/** Newton projection of p onto {g = k} along ∇g (one-dimensional Newton in the normal direction). */
export function projectOntoConstraint(g: Function2Model, k: number, x: number, y: number, iters = 30): [number, number] | null {
  for (let i = 0; i < iters; i++) {
    const r = g.f(x, y) - k;
    const gx = g.fx(x, y), gy = g.fy(x, y);
    const n2 = gx * gx + gy * gy;
    if (!Number.isFinite(r) || n2 < 1e-18) return null;
    if (Math.abs(r) < 1e-13) return [x, y];
    x -= (r * gx) / n2;
    y -= (r * gy) / n2;
  }
  return Math.abs(g.f(x, y) - k) < 1e-8 ? [x, y] : null;
}

export function traceConstraint(g: Function2Model, k: number, range: number, n = 160): [number, number][][] {
  const grid = sampleGrid((x, y) => g.f(x, y), -range, range, -range, range, n, n);
  return chainSegments(contourSegments(grid, k));
}

export function parallelism(f: Function2Model, g: Function2Model, x: number, y: number): number {
  return f.fx(x, y) * g.fy(x, y) - f.fy(x, y) * g.fx(x, y);
}

export function multiplierAt(f: Function2Model, g: Function2Model, x: number, y: number): number {
  const gx = g.fx(x, y), gy = g.fy(x, y);
  return (f.fx(x, y) * gx + f.fy(x, y) * gy) / (gx * gx + gy * gy);
}

export function lagrangeCandidates(f: Function2Model, g: Function2Model, k: number, range: number): LagrangeCandidate[] {
  const out: LagrangeCandidate[] = [];
  for (const line of traceConstraint(g, k, range)) {
    for (let i = 0; i + 1 < line.length; i++) {
      let a = line[i]!, b = line[i + 1]!;
      let ca = parallelism(f, g, a[0], a[1]);
      const cb = parallelism(f, g, b[0], b[1]);
      if (!Number.isFinite(ca) || !Number.isFinite(cb) || Math.sign(ca) === Math.sign(cb)) continue;
      for (let it = 0; it < 60; it++) {
        const mid = projectOntoConstraint(g, k, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
        if (!mid) break;
        const cm = parallelism(f, g, mid[0], mid[1]);
        if (Math.sign(cm) === Math.sign(ca)) { a = mid; ca = cm; } else { b = mid; }
      }
      const p = projectOntoConstraint(g, k, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      if (!p) continue;
      if (out.some((q) => Math.hypot(q.x - p[0], q.y - p[1]) < 1e-5 * range)) continue;
      out.push({ x: p[0], y: p[1], f: f.f(p[0], p[1]), lambda: multiplierAt(f, g, p[0], p[1]) });
    }
  }
  return out;
}
