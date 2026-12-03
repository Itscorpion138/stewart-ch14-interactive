/**
 * Finite-difference approximations — kept separate from the symbolic engine on purpose.
 *
 * Forward difference  (f(a+h) − f(a))/h      has truncation error O(h)   (Taylor: f(a+h)=f(a)+hf'(a)+h²f''(ξ)/2).
 * Central difference  (f(a+h) − f(a−h))/(2h) has truncation error O(h²) (the h² terms cancel).
 * Both suffer round-off error ≈ ε·|f|/h (ε ≈ 2.2e-16), so shrinking h past ~1e-8 (forward) or
 * ~1e-5 (central) makes results WORSE. The UI uses these only to illustrate the limit definition,
 * never as the reported "exact" derivative.
 */

export type F2 = (x: number, y: number) => number;

export function forwardPartialX(f: F2, a: number, b: number, h: number): number {
  return (f(a + h, b) - f(a, b)) / h;
}
export function forwardPartialY(f: F2, a: number, b: number, h: number): number {
  return (f(a, b + h) - f(a, b)) / h;
}
export function centralPartialX(f: F2, a: number, b: number, h = 1e-5): number {
  return (f(a + h, b) - f(a - h, b)) / (2 * h);
}
export function centralPartialY(f: F2, a: number, b: number, h = 1e-5): number {
  return (f(a, b + h) - f(a, b - h)) / (2 * h);
}
/** Difference quotient along a unit direction u — the limit in the definition of D_u f. */
export function directionalQuotient(f: F2, a: number, b: number, u: readonly [number, number], h: number): number {
  return (f(a + h * u[0], b + h * u[1]) - f(a, b)) / h;
}

/** Table of difference quotients for shrinking h, used to show convergence (and round-off breakdown). */
export function quotientTable(q: (h: number) => number, hs: readonly number[] = [1, 0.1, 0.01, 0.001, 1e-4, 1e-6]): { h: number; value: number }[] {
  return hs.map((h) => ({ h, value: q(h) }));
}
