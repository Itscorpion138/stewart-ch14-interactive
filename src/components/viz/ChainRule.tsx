import { useEffect, useMemo, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildContourMap } from './common';
import { FunctionEditor, Slider, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { buildFunction1, type Function1Model } from '../../engine/calculus';
import { arrow, pointMarker, polyline, PALETTE } from '../../engine/rendering/objects';
import { cfgNum, cfgStr } from './config';

function useFunction1(initial: string) {
  const [text, setText] = useState(initial);
  const r = useMemo(() => buildFunction1(text, 't'), [text]);
  const [last, setLast] = useState<Function1Model | null>(r.ok ? r.model : null);
  useEffect(() => { if (r.ok) setLast(r.model); }, [r]);
  return { text, setText, model: r.ok ? r.model : last, error: r.ok ? null : r.error };
}

/**
 * Visualization E: chain-rule dependency graph.
 * z = f(x,y), x = x(t), y = y(t). Each path t→x→z and t→y→z contributes (∂z/∂x)(dx/dt) and
 * (∂z/∂y)(dy/dt); the contributions add. The map shows the path r(t) over the contours of f, and the
 * velocity r'(t) next to ∇f, since dz/dt = ∇f · r'(t).
 */
export default function ChainRule({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene({ orthographic2D: true });
  const fn = useFunction2(cfgStr(spec, 'f', 'x^2 y + y^3'));
  const xt = useFunction1(cfgStr(spec, 'x_t', 'cos(t)'));
  const yt = useFunction1(cfgStr(spec, 'y_t', 'sin(t)'));
  const [t, setT] = useState(cfgNum(spec, 't0', 0.785));
  const range = cfgNum(spec, 'range', 2.5);
  const m = fn.model;
  const X = xt.model, Y = yt.model;

  const vals = useMemo(() => {
    if (!X || !Y) return null;
    const x = X.g(t), y = Y.g(t), dx = X.dg(t), dy = Y.dg(t);
    const zx = m.fx(x, y), zy = m.fy(x, y);
    // finite-difference cross-check of dz/dt along the path (numerical, for comparison only)
    const h = 1e-5;
    const fd = (m.f(X.g(t + h), Y.g(t + h)) - m.f(X.g(t - h), Y.g(t - h))) / (2 * h);
    return { x, y, dx, dy, zx, zy, c1: zx * dx, c2: zy * dy, total: zx * dx + zy * dy, fd };
  }, [m, X, Y, t]);

  useEffect(() => {
    if (!sm || !X || !Y) return;
    sm.set2DRange(range);
    sm.clearGroup(sm.mathGroup);
    buildContourMap(sm, m.f, range);
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 400; i++) {
      const s = -2 * Math.PI + (4 * Math.PI * i) / 400;
      const x = X.g(s), y = Y.g(s);
      if (Number.isFinite(x) && Number.isFinite(y) && Math.abs(x) < range * 2 && Math.abs(y) < range * 2) pts.push([x, y, 0.01]);
    }
    if (pts.length > 1) sm.mathGroup.add(polyline(sm, pts, PALETTE.direction, 2.5));
    if (vals && Number.isFinite(vals.x) && Number.isFinite(vals.y)) {
      const L = range / 4;
      const n = (vx: number, vy: number): [number, number, number] => { const l = Math.hypot(vx, vy); return l > 1e-12 ? [(vx / l) * L, (vy / l) * L, 0] : [0, 0, 0]; };
      sm.mathGroup.add(arrow([vals.x, vals.y, 0.03], n(vals.dx, vals.dy), PALETTE.direction, range / 4));
      sm.mathGroup.add(arrow([vals.x, vals.y, 0.03], n(vals.zx, vals.zy), PALETTE.gradient, range / 4));
      sm.mathGroup.add(pointMarker([vals.x, vals.y, 0.04], PALETTE.point, range / 60));
    }
    sm.requestRender();
  }, [sm, m, X, Y, vals, range]);

  const ok = vals && [vals.total, vals.c1, vals.c2].every(Number.isFinite);
  return (
    <VizFrame title="Chain rule: dependency paths" canvasRef={ref} webglError={webglError} height={340}
      controls={<>
        <FunctionEditor label="z = f(x,y)" text={fn.text} setText={fn.setText} error={fn.error} />
        <FunctionEditor label="x(t)" text={xt.text} setText={xt.setText} error={xt.error} />
        <FunctionEditor label="y(t)" text={yt.text} setText={yt.setText} error={yt.error} />
        <Slider label="t" value={t} min={-3.14} max={3.14} step={0.005} onChange={setT} />
      </>}
      readout={ok && vals ? (
        <>
          <svg className="tree" viewBox="0 0 240 130" role="img" aria-label="Dependency tree: z depends on x and y, each depends on t">
            <line x1="120" y1="22" x2="60" y2="65" /><line x1="120" y1="22" x2="180" y2="65" />
            <line x1="60" y1="75" x2="120" y2="112" /><line x1="180" y1="75" x2="120" y2="112" />
            <text x="120" y="18">z</text><text x="60" y="72">x</text><text x="180" y="72">y</text><text x="120" y="126">t</text>
            <text x="68" y="40" className="w">{approx(vals.zx, 3)}</text><text x="172" y="40" className="w">{approx(vals.zy, 3)}</text>
            <text x="72" y="100" className="w">{approx(vals.dx, 3)}</text><text x="168" y="100" className="w">{approx(vals.dy, 3)}</text>
          </svg>
          <div><TeX tex={`\\frac{dz}{dt} = \\underbrace{\\frac{\\partial z}{\\partial x}\\frac{dx}{dt}}_{\\approx ${approx(vals.c1)}} + \\underbrace{\\frac{\\partial z}{\\partial y}\\frac{dy}{dt}}_{\\approx ${approx(vals.c2)}} \\approx ${approx(vals.total)}`} /></div>
          <div className="muted">Finite-difference check along the path: {approx(vals.fd, 6)} (numerical).</div>
        </>
      ) : <div className="error">Some derivative is undefined at this t.</div>}
      note="Edge labels are the derivatives along each edge; multiply along a path, then add over paths. On the map: orange curve r(t) and its velocity direction, purple ∇f. dz/dt = ∇f·r′(t), so the rate is 0 exactly when the path crosses level curves tangentially." />
  );
}
