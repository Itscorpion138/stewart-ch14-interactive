import { Expr, add, call, div, equals, mul, neg, num, pow, sub } from './ast';

/**
 * Light algebraic simplification.
 *
 * Purpose: make machine-produced derivatives readable (0·x → 0, 1·x → x, x+0 → x, constant folding).
 * It is NOT a canonical-form simplifier, so two equivalent expressions may still print differently.
 * Equivalence checking for student answers is therefore done numerically (see equivalence.ts),
 * never by comparing simplified forms.
 */

const isNum = (e: Expr, v?: number): e is { type: 'num'; value: number } =>
  e.type === 'num' && (v === undefined || e.value === v);

export function simplify(e: Expr): Expr {
  let prev = e;
  // iterate to a fixed point (bounded) — each pass only shrinks or keeps the tree
  for (let i = 0; i < 12; i++) {
    const next = pass(prev);
    if (equals(next, prev)) return next;
    prev = next;
  }
  return prev;
}

function pass(e: Expr): Expr {
  switch (e.type) {
    case 'num':
    case 'const':
    case 'var':
      return e;
    case 'neg': {
      const a = pass(e.arg);
      if (isNum(a)) return num(-a.value);
      if (a.type === 'neg') return a.arg;
      if (a.type === 'mul' && isNum(a.left)) return mul(num(-a.left.value), a.right);
      return neg(a);
    }
    case 'call': {
      const a = pass(e.arg);
      if (isNum(a, 0)) {
        if (['sin', 'tan', 'asin', 'atan', 'sinh', 'tanh', 'sqrt', 'abs'].includes(e.fn)) return num(0);
        if (['cos', 'exp', 'cosh', 'sec'].includes(e.fn)) return num(1);
      }
      if (e.fn === 'ln' && isNum(a, 1)) return num(0);
      if (e.fn === 'ln' && a.type === 'const' && a.name === 'e') return num(1);
      if (e.fn === 'ln' && a.type === 'call' && a.fn === 'exp') return a.arg;
      return call(e.fn, a);
    }
    case 'add': {
      const l = pass(e.left);
      const r = pass(e.right);
      if (isNum(l) && isNum(r)) return num(l.value + r.value);
      if (isNum(l, 0)) return r;
      if (isNum(r, 0)) return l;
      if (r.type === 'neg') return sub(l, r.arg);
      if (isNum(r) && r.value < 0) return sub(l, num(-r.value));
      if (r.type === 'mul' && isNum(r.left) && r.left.value < 0) return sub(l, mul(num(-r.left.value), r.right));
      if (equals(l, r)) return mul(num(2), l);
      return add(l, r);
    }
    case 'sub': {
      const l = pass(e.left);
      const r = pass(e.right);
      if (isNum(l) && isNum(r)) return num(l.value - r.value);
      if (isNum(r, 0)) return l;
      if (isNum(l, 0)) return neg(r);
      if (equals(l, r)) return num(0);
      if (r.type === 'neg') return add(l, r.arg);
      if (isNum(r) && r.value < 0) return add(l, num(-r.value));
      return sub(l, r);
    }
    case 'mul': {
      const l = pass(e.left);
      const r = pass(e.right);
      if (isNum(l) && isNum(r)) return num(l.value * r.value);
      if (isNum(l, 0) || isNum(r, 0)) return num(0);
      if (isNum(l, 1)) return r;
      if (isNum(r, 1)) return l;
      if (isNum(l, -1)) return neg(r);
      if (isNum(r, -1)) return neg(l);
      if (isNum(r) && !isNum(l)) return mul(r, l); // constants first
      if (l.type === 'neg') return neg(mul(l.arg, r));
      if (r.type === 'neg') return neg(mul(l, r.arg));
      // c1 * (c2 * u) → (c1c2) * u
      if (isNum(l) && r.type === 'mul' && isNum(r.left)) return mul(num(l.value * r.left.value), r.right);
      // (c * u) * v → c * (u * v)
      if (l.type === 'mul' && isNum(l.left) && !isNum(r)) return mul(l.left, mul(l.right, r));
      // u * (c * v) → c * (u * v)
      if (r.type === 'mul' && isNum(r.left) && !isNum(l)) return mul(r.left, mul(l, r.right));
      if (equals(l, r)) return pow(l, num(2));
      // u^a * u → u^(a+1)
      if (l.type === 'pow' && equals(l.base, r) && isNum(l.exponent)) return pow(r, num(l.exponent.value + 1));
      if (r.type === 'pow' && equals(r.base, l) && isNum(r.exponent)) return pow(l, num(r.exponent.value + 1));
      return mul(l, r);
    }
    case 'div': {
      const l = pass(e.left);
      const r = pass(e.right);
      if (isNum(l, 0) && !isNum(r, 0)) return num(0);
      if (isNum(r, 1)) return l;
      if (isNum(l) && isNum(r) && r.value !== 0 && Number.isInteger(l.value / r.value)) return num(l.value / r.value);
      if (equals(l, r)) return num(1);
      if (l.type === 'neg') return neg(div(l.arg, r));
      return div(l, r);
    }
    case 'pow': {
      const b = pass(e.base);
      const x = pass(e.exponent);
      if (isNum(x, 0)) return num(1);
      if (isNum(x, 1)) return b;
      if (isNum(b, 1)) return num(1);
      if (isNum(b) && isNum(x) && Number.isInteger(x.value) && x.value > 0 && x.value < 16) {
        return num(Math.pow(b.value, x.value));
      }
      if (b.type === 'pow' && isNum(b.exponent) && isNum(x)) return pow(b.base, num(b.exponent.value * x.value));
      return pow(b, x);
    }
  }
}
