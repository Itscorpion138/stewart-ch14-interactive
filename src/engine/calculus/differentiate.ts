import { Expr, add, call, div, freeVariables, mul, neg, num, pow, sub } from './ast';
import { simplify } from './simplify';

/**
 * Symbolic partial differentiation ∂e/∂v.
 *
 * Mathematical basis: every other variable is treated as a constant — exactly the definition of a
 * partial derivative (Stewart §14.3). The rules applied are the single-variable rules (sum, product,
 * quotient, chain, power), which is valid precisely because, with the other variables frozen,
 * e is a function of v alone.
 *
 * The result is a formula. It is only meaningful where the original function is differentiable in v;
 * e.g. d/dx |x| = x/|x| is undefined at x = 0, and the engine reports NaN there when evaluated.
 */
export function partial(e: Expr, v: string): Expr {
  return simplify(d(e, v));
}

/** Higher-order / mixed partial: partialSeq(f, ['x','y']) = (f_x)_y = ∂²f/∂y∂x in Stewart's notation. */
export function partialSeq(e: Expr, vars: readonly string[]): Expr {
  return vars.reduce((acc, v) => partial(acc, v), e);
}

export function gradient(e: Expr, vars: readonly string[]): Expr[] {
  return vars.map((v) => partial(e, v));
}

export function hessian(e: Expr, vars: readonly string[]): Expr[][] {
  return vars.map((vi) => vars.map((vj) => partialSeq(e, [vi, vj])));
}

const dependsOn = (e: Expr, v: string): boolean => freeVariables(e).has(v);

function d(e: Expr, v: string): Expr {
  if (!dependsOn(e, v)) return num(0);
  switch (e.type) {
    case 'num':
    case 'const':
      return num(0);
    case 'var':
      return num(e.name === v ? 1 : 0);
    case 'neg':
      return neg(d(e.arg, v));
    case 'add':
      return add(d(e.left, v), d(e.right, v));
    case 'sub':
      return sub(d(e.left, v), d(e.right, v));
    case 'mul':
      // product rule (uw)' = u'w + uw'
      return add(mul(d(e.left, v), e.right), mul(e.left, d(e.right, v)));
    case 'div':
      // quotient rule (u/w)' = (u'w − uw') / w²
      return div(sub(mul(d(e.left, v), e.right), mul(e.left, d(e.right, v))), pow(e.right, num(2)));
    case 'pow': {
      const baseDep = dependsOn(e.base, v);
      const expDep = dependsOn(e.exponent, v);
      if (baseDep && !expDep) {
        // power rule with chain rule: (u^c)' = c·u^(c−1)·u'
        return mul(mul(e.exponent, pow(e.base, sub(e.exponent, num(1)))), d(e.base, v));
      }
      if (!baseDep && expDep) {
        // (a^w)' = a^w · ln a · w'
        return mul(mul(e, call('ln', e.base)), d(e.exponent, v));
      }
      // general case u^w = exp(w ln u): (u^w)' = u^w (w' ln u + w u'/u)   (valid for u > 0)
      return mul(e, add(mul(d(e.exponent, v), call('ln', e.base)), div(mul(e.exponent, d(e.base, v)), e.base)));
    }
    case 'call': {
      const u = e.arg;
      const du = d(u, v);
      return mul(outerDerivative(e.fn, u), du);
    }
  }
}

/** f'(u) for each built-in function f, written in terms of u. */
function outerDerivative(fn: Extract<Expr, { type: 'call' }>['fn'], u: Expr): Expr {
  switch (fn) {
    case 'sin': return call('cos', u);
    case 'cos': return neg(call('sin', u));
    case 'tan': return pow(call('sec', u), num(2));
    case 'sec': return mul(call('sec', u), call('tan', u));
    case 'csc': return neg(mul(call('csc', u), call('cot', u)));
    case 'cot': return neg(pow(call('csc', u), num(2)));
    case 'asin': return div(num(1), call('sqrt', sub(num(1), pow(u, num(2)))));
    case 'acos': return neg(div(num(1), call('sqrt', sub(num(1), pow(u, num(2))))));
    case 'atan': return div(num(1), add(num(1), pow(u, num(2))));
    case 'sinh': return call('cosh', u);
    case 'cosh': return call('sinh', u);
    case 'tanh': return sub(num(1), pow(call('tanh', u), num(2)));
    case 'exp': return call('exp', u);
    case 'ln': return div(num(1), u);
    case 'sqrt': return div(num(1), mul(num(2), call('sqrt', u)));
    case 'abs': return div(u, call('abs', u));
  }
}
