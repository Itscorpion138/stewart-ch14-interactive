import { Expr } from './ast';
import { tryParse } from './parser';
import { partial, partialSeq } from './differentiate';
import { compile } from './evaluate';
import { toTex } from './tex';

/**
 * A function of two variables together with its SYMBOLIC first and second partial derivatives,
 * compiled for fast evaluation. Visualizations consume this — so every slope, plane and gradient
 * they draw comes from the exact derivative formula, not from finite differences.
 */
export interface Function2Model {
  readonly source: string;
  readonly expr: Expr;
  readonly tex: string;
  readonly f: (x: number, y: number) => number;
  readonly fx: (x: number, y: number) => number;
  readonly fy: (x: number, y: number) => number;
  readonly fxx: (x: number, y: number) => number;
  readonly fxy: (x: number, y: number) => number;
  readonly fyy: (x: number, y: number) => number;
  readonly derivTex: { readonly fx: string; readonly fy: string; readonly fxx: string; readonly fxy: string; readonly fyy: string };
}

export type ModelResult<M> = { ok: true; model: M } | { ok: false; error: string };

export function buildFunction2(source: string): ModelResult<Function2Model> {
  const parsed = tryParse(source, { variables: ['x', 'y'] });
  if (!parsed.ok) return { ok: false, error: `${parsed.error} (at character ${parsed.position + 1})` };
  const e = parsed.expr;
  const ex = partial(e, 'x');
  const ey = partial(e, 'y');
  const exx = partial(ex, 'x');
  const exy = partialSeq(e, ['x', 'y']);
  const eyy = partial(ey, 'y');
  const v = ['x', 'y'] as const;
  return {
    ok: true,
    model: {
      source,
      expr: e,
      tex: toTex(e),
      f: compile(e, v),
      fx: compile(ex, v),
      fy: compile(ey, v),
      fxx: compile(exx, v),
      fxy: compile(exy, v),
      fyy: compile(eyy, v),
      derivTex: { fx: toTex(ex), fy: toTex(ey), fxx: toTex(exx), fxy: toTex(exy), fyy: toTex(eyy) },
    },
  };
}

export interface Function3Model {
  readonly source: string;
  readonly tex: string;
  readonly F: (x: number, y: number, z: number) => number;
  readonly Fx: (x: number, y: number, z: number) => number;
  readonly Fy: (x: number, y: number, z: number) => number;
  readonly Fz: (x: number, y: number, z: number) => number;
}

export function buildFunction3(source: string): ModelResult<Function3Model> {
  const parsed = tryParse(source, { variables: ['x', 'y', 'z'] });
  if (!parsed.ok) return { ok: false, error: `${parsed.error} (at character ${parsed.position + 1})` };
  const e = parsed.expr;
  const v = ['x', 'y', 'z'] as const;
  return {
    ok: true,
    model: {
      source,
      tex: toTex(e),
      F: compile(e, v),
      Fx: compile(partial(e, 'x'), v),
      Fy: compile(partial(e, 'y'), v),
      Fz: compile(partial(e, 'z'), v),
    },
  };
}

export interface Function1Model {
  readonly source: string;
  readonly tex: string;
  readonly derivTex: string;
  readonly g: (t: number) => number;
  readonly dg: (t: number) => number;
}

export function buildFunction1(source: string, variable = 't'): ModelResult<Function1Model> {
  const parsed = tryParse(source, { variables: [variable] });
  if (!parsed.ok) return { ok: false, error: `${parsed.error} (at character ${parsed.position + 1})` };
  const d = partial(parsed.expr, variable);
  return {
    ok: true,
    model: {
      source,
      tex: toTex(parsed.expr),
      derivTex: toTex(d),
      g: compile(parsed.expr, [variable]),
      dg: compile(d, [variable]),
    },
  };
}
