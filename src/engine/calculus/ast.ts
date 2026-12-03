/**
 * Expression AST for the symbolic engine.
 *
 * The engine is deliberately framework-free: nothing in src/engine imports React or Three.js.
 * Every node is immutable; transformations return new nodes.
 */

export type UnaryFn =
  | 'sin' | 'cos' | 'tan' | 'sec' | 'csc' | 'cot'
  | 'asin' | 'acos' | 'atan'
  | 'sinh' | 'cosh' | 'tanh'
  | 'exp' | 'ln' | 'sqrt' | 'abs';

export const UNARY_FUNCTIONS: readonly UnaryFn[] = [
  'sin', 'cos', 'tan', 'sec', 'csc', 'cot',
  'asin', 'acos', 'atan',
  'sinh', 'cosh', 'tanh',
  'exp', 'ln', 'sqrt', 'abs',
];

export type Expr =
  | { readonly type: 'num'; readonly value: number }
  | { readonly type: 'const'; readonly name: 'pi' | 'e' }
  | { readonly type: 'var'; readonly name: string }
  | { readonly type: 'add'; readonly left: Expr; readonly right: Expr }
  | { readonly type: 'sub'; readonly left: Expr; readonly right: Expr }
  | { readonly type: 'mul'; readonly left: Expr; readonly right: Expr }
  | { readonly type: 'div'; readonly left: Expr; readonly right: Expr }
  | { readonly type: 'pow'; readonly base: Expr; readonly exponent: Expr }
  | { readonly type: 'neg'; readonly arg: Expr }
  | { readonly type: 'call'; readonly fn: UnaryFn; readonly arg: Expr };

export const num = (value: number): Expr => ({ type: 'num', value });
export const variable = (name: string): Expr => ({ type: 'var', name });
export const add = (left: Expr, right: Expr): Expr => ({ type: 'add', left, right });
export const sub = (left: Expr, right: Expr): Expr => ({ type: 'sub', left, right });
export const mul = (left: Expr, right: Expr): Expr => ({ type: 'mul', left, right });
export const div = (left: Expr, right: Expr): Expr => ({ type: 'div', left, right });
export const pow = (base: Expr, exponent: Expr): Expr => ({ type: 'pow', base, exponent });
export const neg = (arg: Expr): Expr => ({ type: 'neg', arg });
export const call = (fn: UnaryFn, arg: Expr): Expr => ({ type: 'call', fn, arg });

/** Set of free variable names occurring in an expression. */
export function freeVariables(e: Expr, acc: Set<string> = new Set()): Set<string> {
  switch (e.type) {
    case 'num':
    case 'const':
      return acc;
    case 'var':
      acc.add(e.name);
      return acc;
    case 'neg':
    case 'call':
      return freeVariables(e.arg, acc);
    case 'pow':
      freeVariables(e.base, acc);
      return freeVariables(e.exponent, acc);
    default:
      freeVariables(e.left, acc);
      return freeVariables(e.right, acc);
  }
}

/** Structural equality. */
export function equals(a: Expr, b: Expr): boolean {
  if (a.type !== b.type) return false;
  switch (a.type) {
    case 'num':
      return a.value === (b as typeof a).value;
    case 'const':
    case 'var':
      return a.name === (b as typeof a).name;
    case 'neg':
      return equals(a.arg, (b as typeof a).arg);
    case 'call':
      return a.fn === (b as typeof a).fn && equals(a.arg, (b as typeof a).arg);
    case 'pow':
      return equals(a.base, (b as typeof a).base) && equals(a.exponent, (b as typeof a).exponent);
    default: {
      const bb = b as typeof a;
      return equals(a.left, bb.left) && equals(a.right, bb.right);
    }
  }
}

/** Replace variables by expressions (simultaneous substitution). */
export function substitute(e: Expr, bindings: Readonly<Record<string, Expr>>): Expr {
  switch (e.type) {
    case 'num':
    case 'const':
      return e;
    case 'var':
      return bindings[e.name] ?? e;
    case 'neg':
      return neg(substitute(e.arg, bindings));
    case 'call':
      return call(e.fn, substitute(e.arg, bindings));
    case 'pow':
      return pow(substitute(e.base, bindings), substitute(e.exponent, bindings));
    default:
      return { type: e.type, left: substitute(e.left, bindings), right: substitute(e.right, bindings) };
  }
}
