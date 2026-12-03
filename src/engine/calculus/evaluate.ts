import { Expr } from './ast';

export type Env = Readonly<Record<string, number>>;

/**
 * Real-valued evaluation. Returns NaN outside the (real) domain — e.g. ln of a non-positive
 * number, sqrt of a negative number, division by zero — so callers can detect "undefined here"
 * instead of silently drawing garbage. Visualizations treat non-finite values as holes.
 */
export function evaluate(e: Expr, env: Env): number {
  switch (e.type) {
    case 'num': return e.value;
    case 'const': return e.name === 'pi' ? Math.PI : Math.E;
    case 'var': {
      const val = env[e.name];
      if (val === undefined) throw new Error(`No value supplied for variable "${e.name}"`);
      return val;
    }
    case 'neg': return -evaluate(e.arg, env);
    case 'add': return evaluate(e.left, env) + evaluate(e.right, env);
    case 'sub': return evaluate(e.left, env) - evaluate(e.right, env);
    case 'mul': return evaluate(e.left, env) * evaluate(e.right, env);
    case 'div': {
      const den = evaluate(e.right, env);
      return den === 0 ? NaN : evaluate(e.left, env) / den;
    }
    case 'pow': return realPow(evaluate(e.base, env), evaluate(e.exponent, env));
    case 'call': return applyFn(e.fn, evaluate(e.arg, env));
  }
}

/**
 * Real power. JavaScript gives NaN for (−8)^(1/3); mathematically the real cube root is −2.
 * We return the real odd root when the exponent is (numerically) a fraction with odd denominator.
 */
export function realPow(b: number, x: number): number {
  if (b >= 0 || Number.isInteger(x)) {
    if (b === 0 && x < 0) return NaN;
    return Math.pow(b, x);
  }
  for (const q of [3, 5, 7, 9]) {
    const pnum = Math.round(x * q);
    if (Math.abs(pnum / q - x) < 1e-12) {
      const root = -Math.pow(-b, 1 / q);
      return Math.pow(root, pnum);
    }
  }
  return NaN;
}

export function applyFn(fn: Extract<Expr, { type: 'call' }>['fn'], a: number): number {
  switch (fn) {
    case 'sin': return Math.sin(a);
    case 'cos': return Math.cos(a);
    case 'tan': return Math.abs(Math.cos(a)) < 1e-15 ? NaN : Math.tan(a);
    case 'sec': { const c = Math.cos(a); return c === 0 ? NaN : 1 / c; }
    case 'csc': { const s = Math.sin(a); return s === 0 ? NaN : 1 / s; }
    case 'cot': { const s = Math.sin(a); return s === 0 ? NaN : Math.cos(a) / s; }
    case 'asin': return Math.asin(a);
    case 'acos': return Math.acos(a);
    case 'atan': return Math.atan(a);
    case 'sinh': return Math.sinh(a);
    case 'cosh': return Math.cosh(a);
    case 'tanh': return Math.tanh(a);
    case 'exp': return Math.exp(a);
    case 'ln': return a > 0 ? Math.log(a) : NaN;
    case 'sqrt': return a >= 0 ? Math.sqrt(a) : NaN;
    case 'abs': return Math.abs(a);
  }
}

/**
 * Compile to a closure over a fixed variable order. Avoids re-walking object keys for every
 * sample when a surface is meshed (a 120×120 grid is 14 400 evaluations per redraw).
 */
export function compile(e: Expr, vars: readonly string[]): (...args: number[]) => number {
  const index = new Map(vars.map((v, i) => [v, i] as const));
  type Fn = (a: readonly number[]) => number;
  const build = (n: Expr): Fn => {
    switch (n.type) {
      case 'num': { const c = n.value; return () => c; }
      case 'const': { const c = n.name === 'pi' ? Math.PI : Math.E; return () => c; }
      case 'var': {
        const i = index.get(n.name);
        if (i === undefined) throw new Error(`Variable "${n.name}" is not one of: ${vars.join(', ')}`);
        return (a) => a[i]!;
      }
      case 'neg': { const f = build(n.arg); return (a) => -f(a); }
      case 'add': { const l = build(n.left), r = build(n.right); return (a) => l(a) + r(a); }
      case 'sub': { const l = build(n.left), r = build(n.right); return (a) => l(a) - r(a); }
      case 'mul': { const l = build(n.left), r = build(n.right); return (a) => l(a) * r(a); }
      case 'div': {
        const l = build(n.left), r = build(n.right);
        return (a) => { const den = r(a); return den === 0 ? NaN : l(a) / den; };
      }
      case 'pow': { const b = build(n.base), x = build(n.exponent); return (a) => realPow(b(a), x(a)); }
      case 'call': { const f = build(n.arg); const fn = n.fn; return (a) => applyFn(fn, f(a)); }
    }
  };
  const f = build(e);
  return (...args: number[]) => f(args);
}
