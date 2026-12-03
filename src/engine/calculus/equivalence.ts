import { Expr } from './ast';
import { compile } from './evaluate';

/**
 * Decide whether two expressions agree as functions by sampling.
 *
 * This is a *numerical* test, not a proof of symbolic equality: two different functions could in
 * principle agree at every sample. We reduce that risk by using many pseudo-random points spread
 * over the domain and by requiring agreement to a relative tolerance. Points where either side is
 * undefined (NaN/∞) are skipped; if too few valid points remain we report "inconclusive".
 */
export interface EquivalenceResult {
  readonly verdict: 'equivalent' | 'different' | 'inconclusive';
  readonly counterexample?: Readonly<Record<string, number>>;
  readonly samplesUsed: number;
}

/** Deterministic PRNG (mulberry32) so results are reproducible in tests. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function checkEquivalence(
  a: Expr,
  b: Expr,
  variables: readonly string[],
  opts: { min?: number; max?: number; samples?: number; relTol?: number; seed?: number } = {},
): EquivalenceResult {
  const { min = -3, max = 3, samples = 40, relTol = 1e-6, seed = 12345 } = opts;
  const fa = compile(a, variables);
  const fb = compile(b, variables);
  const rand = seededRandom(seed);
  let used = 0;
  for (let i = 0; i < samples * 4 && used < samples; i++) {
    const pt = variables.map(() => min + (max - min) * rand());
    const va = fa(...pt);
    const vb = fb(...pt);
    if (!Number.isFinite(va) || !Number.isFinite(vb)) continue;
    used++;
    const scale = Math.max(1, Math.abs(va), Math.abs(vb));
    if (Math.abs(va - vb) > relTol * scale) {
      return {
        verdict: 'different',
        counterexample: Object.fromEntries(variables.map((v, j) => [v, pt[j]!])),
        samplesUsed: used,
      };
    }
  }
  return { verdict: used >= Math.min(10, samples) ? 'equivalent' : 'inconclusive', samplesUsed: used };
}
