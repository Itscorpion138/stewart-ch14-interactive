import { describe, expect, it } from 'vitest';
import { parse, partial, partialSeq, evaluate, toTex, checkEquivalence, tryParse, gradient, hessian, compile } from './index';

const P = (s: string, vars = ['x', 'y', 'z', 't']) => parse(s, { variables: vars });

describe('parser', () => {
  it('handles precedence and implicit multiplication', () => {
    expect(evaluate(P('-x^2'), { x: 3 })).toBe(-9);
    expect(evaluate(P('2x y'), { x: 3, y: 5 })).toBe(30);
    expect(evaluate(P('xy'), { x: 3, y: 5 })).toBe(15);
    expect(evaluate(P('2^3^2'), {})).toBe(512);
    expect(evaluate(P('sin^2(x) + cos^2(x)'), { x: 0.7 })).toBeCloseTo(1, 14);
    expect(evaluate(P('(x+1)(x-1)'), { x: 4 })).toBe(15);
    expect(evaluate(P('2e'), {})).toBeCloseTo(2 * Math.E);
    expect(evaluate(P('exp(-(x^2+y^2))'), { x: 0, y: 0 })).toBe(1);
  });
  it('reports helpful errors', () => {
    const r = tryParse('x + q', { variables: ['x', 'y'] });
    expect(r.ok).toBe(false);
    expect(tryParse('sin(x', { variables: ['x'] }).ok).toBe(false);
    expect(tryParse('', { variables: ['x'] }).ok).toBe(false);
  });
});

describe('symbolic differentiation (checked against hand-computed derivatives)', () => {
  const cases: [string, string, string][] = [
    ['x^3 + x^2 y^3 - 2y^2', 'x', '3x^2 + 2x y^3'],
    ['x^3 + x^2 y^3 - 2y^2', 'y', '3x^2 y^2 - 4y'],
    ['sin(x/(1+y))', 'x', 'cos(x/(1+y))/(1+y)'],
    ['sin(x/(1+y))', 'y', '-x cos(x/(1+y))/(1+y)^2'],
    ['x e^(x y)', 'x', 'e^(x y) + x y e^(x y)'],
    ['ln(x^2+y^2)', 'x', '2x/(x^2+y^2)'],
    ['sqrt(x^2+y^2)', 'y', 'y/sqrt(x^2+y^2)'],
    ['atan(y/x)', 'x', '-y/(x^2+y^2)'],
    ['x^y', 'y', 'x^y ln(x)'],
  ];
  for (const [f, v, expected] of cases) {
    it(`d/d${v} ${f}`, () => {
      const d = partial(P(f), v);
      const res = checkEquivalence(d, P(expected), ['x', 'y'], { min: 0.2, max: 2 });
      expect(res.verdict).toBe('equivalent');
    });
  }
  it('Clairaut: f_xy = f_yx for a smooth function', () => {
    const f = P('x^3 y^2 + sin(x y) + e^(x - y^2)');
    const fxy = partialSeq(f, ['x', 'y']);
    const fyx = partialSeq(f, ['y', 'x']);
    expect(checkEquivalence(fxy, fyx, ['x', 'y']).verdict).toBe('equivalent');
  });
  it('gradient and Hessian of x^2 - y^2 at the origin', () => {
    const f = P('x^2 - y^2');
    const g = gradient(f, ['x', 'y']).map((e) => evaluate(e, { x: 0, y: 0 }) + 0);
    expect(g).toEqual([0, 0]);
    const H = hessian(f, ['x', 'y']).map((row) => row.map((e) => evaluate(e, { x: 0, y: 0 }) + 0));
    expect(H).toEqual([[2, 0], [0, -2]]);
  });
  it('finite differences agree with symbolic derivative', () => {
    const f = compile(P('x^2 y + cos(x y)'), ['x', 'y']);
    const fx = compile(partial(P('x^2 y + cos(x y)'), 'x'), ['x', 'y']);
    const h = 1e-5;
    const fd = (f(1.3 + h, 0.7) - f(1.3 - h, 0.7)) / (2 * h);
    expect(fd).toBeCloseTo(fx(1.3, 0.7), 8);
  });
  it('real cube roots', () => {
    expect(evaluate(P('x^(1/3)'), { x: -8 })).toBeCloseTo(-2, 12);
    expect(Number.isNaN(evaluate(P('ln(x)'), { x: -1 }))).toBe(true);
  });
  it('renders TeX', () => {
    expect(toTex(P('x^2 + 3y'))).toBe('x^{2} + 3\\,y');
  });
});
