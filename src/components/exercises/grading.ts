import type { AnswerCheck } from '../../types/content';
import { checkEquivalence, tryParse, evaluate } from '../../engine/calculus';

export type Grade =
  | { status: 'correct'; message: string }
  | { status: 'incorrect'; message: string }
  | { status: 'invalid'; message: string }
  | { status: 'self'; message: string };

/**
 * Grade a typed answer. Expression answers are compared by evaluating both sides at many sample
 * points (a numerical test that the two formulas define the same function), so any algebraically
 * equivalent form is accepted — but the verdict is a high-confidence numerical check, not a proof.
 * Number answers may be typed as expressions too (e.g. "sqrt(21)", "16/15", "2pi").
 */
export function grade(check: AnswerCheck, input: string): Grade {
  const text = input.trim();
  if (check.kind === 'self') return { status: 'self', message: 'Compare your reasoning with the full solution.' };
  if (check.kind === 'choice') {
    const idx = Number(text);
    return idx === check.correctIndex ? { status: 'correct', message: 'Correct.' } : { status: 'incorrect', message: 'Not this one — try again or open a hint.' };
  }
  if (!text) return { status: 'invalid', message: 'Enter an answer first.' };
  if (check.kind === 'number') {
    const p = tryParse(text, { variables: [] });
    if (!p.ok) return { status: 'invalid', message: `Could not read that number: ${p.error}` };
    const v = evaluate(p.expr, {});
    if (!Number.isFinite(v)) return { status: 'invalid', message: 'That expression has no real value.' };
    const ok = Math.abs(v - check.expected) <= check.tolerance;
    return ok ? { status: 'correct', message: `Correct (your value ≈ ${Number(v.toPrecision(6))}).` }
      : { status: 'incorrect', message: `Your value ≈ ${Number(v.toPrecision(6))} is not within tolerance.` };
  }
  const vars = check.variables;
  const mine = tryParse(text, { variables: vars });
  if (!mine.ok) return { status: 'invalid', message: `${mine.error}. Use the variables ${vars.join(', ')}.` };
  const expected = tryParse(check.expected, { variables: vars });
  if (!expected.ok) return { status: 'invalid', message: 'Internal error: the stored answer does not parse.' };
  const res = checkEquivalence(mine.expr, expected.expr, vars, { min: check.domainHint?.min ?? -2.5, max: check.domainHint?.max ?? 2.5, samples: 40, relTol: 1e-6 });
  if (res.verdict === 'equivalent') return { status: 'correct', message: 'Correct — your expression agrees with the answer at every test point.' };
  if (res.verdict === 'inconclusive') return { status: 'invalid', message: 'Could not test your expression: it is undefined at almost every sample point.' };
  const ce = res.counterexample ? Object.entries(res.counterexample).map(([k, v]) => `${k} = ${v.toFixed(3)}`).join(', ') : '';
  return { status: 'incorrect', message: `Not equivalent — the two formulas differ at ${ce}.` };
}
