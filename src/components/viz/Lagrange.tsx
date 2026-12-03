import { useEffect, useMemo, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildContourMap } from './common';
import { FunctionEditor, Slider, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { arrow, pointMarker, polyline, PALETTE } from '../../engine/rendering/objects';
import { lagrangeCandidates, multiplierAt, parallelism, traceConstraint } from '../../engine/numerical/lagrange';
import { cfgNum, cfgStr } from './config';

/**
 * Visualization G: Lagrange multipliers.
 * Level curves of f, the constraint curve g = k, and ∇f, ∇g at a point the user slides along the
 * constraint. At candidates the arrows are parallel (∇f = λ∇g). Candidates are numerical.
 */
export default function Lagrange({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene({ orthographic2D: true });
  const f = useFunction2(cfgStr(spec, 'f', 'x y'));
  const g = useFunction2(cfgStr(spec, 'g', 'x^2 + y^2'));
  const [k, setK] = useState(cfgNum(spec, 'k', 2));
  const range = cfgNum(spec, 'range', 3);
  const [s, setS] = useState(0.1);

  const curves = useMemo(() => traceConstraint(g.model, k, range), [g.model, k, range]);
  // Flatten all branches into one parameterisation by cumulative arc length.
  const arc = useMemo(() => {
    const pts: [number, number][] = [];
    const cum: number[] = [];
    let total = 0;
    for (const c of curves) for (let i = 0; i < c.length; i++) {
      if (i > 0) total += Math.hypot(c[i]![0] - c[i - 1]![0], c[i]![1] - c[i - 1]![1]);
      pts.push(c[i]!); cum.push(total);
    }
    return { pts, cum, total };
  }, [curves]);
  const cands = useMemo(() => lagrangeCandidates(f.model, g.model, k, range), [f.model, g.model, k, range]);

  const p: [number, number] | null = useMemo(() => {
    if (!arc.pts.length) return null;
    const target = s * arc.total;
    const idx = arc.cum.findIndex((c) => c >= target);
    return arc.pts[Math.max(0, idx)] ?? null;
  }, [arc, s]);

  useEffect(() => {
    if (!sm) return;
    sm.set2DRange(range);
    sm.clearGroup(sm.mathGroup);
    buildContourMap(sm, f.model.f, range, 16);
    for (const c of curves) sm.mathGroup.add(polyline(sm, c.map(([x, y]) => [x, y, 0.01] as [number, number, number]), PALETTE.constraint, 4));
    for (const c of cands) sm.mathGroup.add(pointMarker([c.x, c.y, 0.02], 0x111111, range / 70));
    if (p) {
      const [x, y] = p;
      const L = range / 5;
      const n = (vx: number, vy: number): [number, number, number] => { const l = Math.hypot(vx, vy) || 1; return [(vx / l) * L, (vy / l) * L, 0]; };
      sm.mathGroup.add(arrow([x, y, 0.03], n(f.model.fx(x, y), f.model.fy(x, y)), PALETTE.gradient, range / 4));
      sm.mathGroup.add(arrow([x, y, 0.03], n(g.model.fx(x, y), g.model.fy(x, y)), PALETTE.constraint, range / 4));
      sm.mathGroup.add(pointMarker([x, y, 0.04], PALETTE.direction, range / 55));
    }
    sm.requestRender();
  }, [sm, f.model, range, curves, cands, p, g.model]);

  let readout = <div className="error">The constraint curve g = k does not appear in this window.</div>;
  if (p) {
    const [x, y] = p;
    const cross = parallelism(f.model, g.model, x, y);
    const gnorm = Math.hypot(g.model.fx(x, y), g.model.fy(x, y));
    const fnorm = Math.hypot(f.model.fx(x, y), f.model.fy(x, y));
    const sinAngle = fnorm > 0 && gnorm > 0 ? Math.abs(cross) / (fnorm * gnorm) : NaN;
    readout = (
      <>
        <div><TeX tex={`(x,y) \\approx (${approx(x, 3)}, ${approx(y, 3)}),\\quad f \\approx ${approx(f.model.f(x, y))}`} /></div>
        <div><TeX tex={`|\\sin \\angle(\\nabla f, \\nabla g)| \\approx ${approx(sinAngle, 3)}`} /> <span className="muted">(0 ⇔ parallel)</span></div>
        {gnorm < 1e-9 && <div className="warn">∇g = 0 here: the method's regularity condition fails at this point.</div>}
        <div className="cands">Candidates (∇f ∥ ∇g):{' '}
          {cands.length ? cands.map((c, i) => <span key={i} className="cand"><TeX tex={`(${approx(c.x, 3)}, ${approx(c.y, 3)}):\\ f \\approx ${approx(c.f)},\\ \\lambda \\approx ${approx(c.lambda, 3)}`} /></span>) : 'none found'}
        </div>
        <div className="muted"><TeX tex={`\\lambda \\text{ at slider point (if parallel)} \\approx ${approx(multiplierAt(f.model, g.model, x, y), 3)}`} /></div>
      </>
    );
  }

  return (
    <VizFrame title="Lagrange multipliers" canvasRef={ref} webglError={webglError} height={360}
      controls={<>
        <FunctionEditor label="f(x,y)" text={f.text} setText={f.setText} error={f.error} />
        <FunctionEditor label="g(x,y)" text={g.text} setText={g.setText} error={g.error} />
        <Slider label="k" value={k} min={-5} max={10} step={0.1} onChange={setK} />
        <Slider label="s\ (\text{position on } g=k)" value={s} min={0} max={1} step={0.002} onChange={setS} />
      </>}
      readout={readout}
      note="Teal curve: constraint g = k. Purple arrow: direction of ∇f. Teal arrow: direction of ∇g. Black dots: numerically located points where they are parallel. These are only candidates: compare their f-values, and check separately any point where ∇g = 0." />
  );
}
