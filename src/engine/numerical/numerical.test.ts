import { describe, expect, it } from 'vitest';
import { buildFunction2 } from '../calculus';
import { findCriticalPoints, classify } from './optimization';
import { lagrangeCandidates, projectOntoConstraint } from './lagrange';
import { contourSegments, sampleGrid } from './contours';
import { centralPartialX, forwardPartialX } from './finiteDifference';
import { sampleSurface } from '../surfaces/sampling';
import { levelSurface } from '../surfaces/implicit';

const M = (s: string) => { const r = buildFunction2(s); if (!r.ok) throw new Error(r.error); return r.model; };

describe('second derivatives test', () => {
  it('classifies quadratic forms', () => {
    expect(classify(2, 0, 2).classification).toBe('local minimum');
    expect(classify(-2, 0, -2).classification).toBe('local maximum');
    expect(classify(2, 0, -2).classification).toBe('saddle point');
    expect(classify(0, 0, 0).classification).toBe('inconclusive (D = 0)');
  });
  it('finds and classifies the critical points of x^3 - 3x + y^2', () => {
    const cps = findCriticalPoints(M('x^3 - 3x + y^2'), 2.5);
    expect(cps.length).toBe(2);
    const byX = Object.fromEntries(cps.map((c) => [Math.round(c.x), c.classification]));
    expect(byX[-1]).toBe('saddle point');
    expect(byX[1]).toBe('local minimum');
  });
  it('finds the three critical points of x^4 + y^4 + 4xy + 1', () => {
    const cps = findCriticalPoints(M('x^4 + y^4 + 4x y + 1'), 2);
    expect(cps.length).toBe(3);
    expect(cps.filter((c) => c.classification === 'local minimum').length).toBe(2);
    expect(cps.filter((c) => c.classification === 'saddle point').length).toBe(1);
  });
});

describe('Lagrange candidates', () => {
  it('xy on x^2+y^2=2 has extrema ±1 at (±1,±1)', () => {
    const c = lagrangeCandidates(M('x y'), M('x^2 + y^2'), 2, 3);
    expect(c.length).toBe(4);
    for (const p of c) {
      expect(Math.abs(Math.abs(p.x) - 1)).toBeLessThan(1e-6);
      expect(Math.abs(Math.abs(p.f) - 1)).toBeLessThan(1e-6);
      expect(Math.abs(Math.abs(p.lambda) - 0.5)).toBeLessThan(1e-6);
    }
  });
  it('projects onto a circle', () => {
    const p = projectOntoConstraint(M('x^2 + y^2'), 4, 3, 0.5)!;
    expect(Math.hypot(p[0], p[1])).toBeCloseTo(2, 10);
  });
});

describe('contours and surfaces', () => {
  it('contour of x^2+y^2 at level 1 lies near the unit circle', () => {
    const seg = contourSegments(sampleGrid((x, y) => x * x + y * y, -2, 2, -2, 2, 100, 100), 1);
    expect(seg.length).toBeGreaterThan(40);
    for (let i = 0; i < seg.length; i += 2) expect(Math.abs(Math.hypot(seg[i]!, seg[i + 1]!) - 1)).toBeLessThan(0.01);
  });
  it('marks undefined samples as holes', () => {
    const m = M('ln(x)');
    const s = sampleSurface(m.f, m.fx, m.fy, { range: 1, n: 10, zClip: 100 });
    expect(s.valid[0]).toBe(0);
    expect(s.valid[s.valid.length - 1]).toBe(1);
  });
  it('level surface of a sphere has vertices at radius ~1', () => {
    const mesh = levelSurface((x, y, z) => x * x + y * y + z * z, (x, y, z) => [2 * x, 2 * y, 2 * z], 1, 1.5, 20);
    expect(mesh.positions.length).toBeGreaterThan(300);
    for (let i = 0; i < mesh.positions.length; i += 3) {
      expect(Math.abs(Math.hypot(mesh.positions[i]!, mesh.positions[i + 1]!, mesh.positions[i + 2]!) - 1)).toBeLessThan(0.03);
    }
  });
  it('central differences are more accurate than forward differences', () => {
    const f = (x: number, y: number) => Math.sin(x) * y;
    const exact = Math.cos(1) * 2;
    expect(Math.abs(centralPartialX(f, 1, 2, 1e-3) - exact)).toBeLessThan(Math.abs(forwardPartialX(f, 1, 2, 1e-3) - exact));
  });
});
