import { useEffect, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildSurface, fmtScale } from './common';
import { FunctionEditor, Slider, Toggle, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { planePatch, pointMarker, polyline, PALETTE } from '../../engine/rendering/objects';
import { traceCurve } from '../../engine/surfaces/sampling';
import { cfgNum, cfgPresets, cfgStr, DEFAULT_PRESETS } from './config';

/**
 * Visualization C: tangent plane and linear approximation.
 * L(x,y) = f(a,b) + f_x(a,b)(x−a) + f_y(a,b)(y−b). The user moves a nearby point (a+Δx, b+Δy) and
 * compares f with L; the ratio error/distance → 0 is exactly what "differentiable" means.
 */
export default function TangentPlane({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene();
  const fn = useFunction2(cfgStr(spec, 'f', '2x^2 + y^2'));
  const range = cfgNum(spec, 'range', 2.5);
  const [a, setA] = useState(cfgNum(spec, 'a', 1));
  const [b, setB] = useState(cfgNum(spec, 'b', 0.5));
  const [dx, setDx] = useState(0.3);
  const [dy, setDy] = useState(0.2);
  const [showTraces, setShowTraces] = useState(true);
  const [zScale, setZScale] = useState(1);
  const m = fn.model;
  const f0 = m.f(a, b), fx = m.fx(a, b), fy = m.fy(a, b);
  const ok = [f0, fx, fy].every(Number.isFinite);
  const L = (x: number, y: number) => f0 + fx * (x - a) + fy * (y - b);
  const fNear = m.f(a + dx, b + dy);
  const LNear = L(a + dx, b + dy);
  const dist = Math.hypot(dx, dy);
  const err = Math.abs(fNear - LNear);

  useEffect(() => {
    if (!sm) return;
    sm.clearGroup(sm.mathGroup);
    const built = buildSurface(sm, m, range, { opacity: 0.8 });
    setZScale(built.zScale);
    if (ok) {
      sm.mathGroup.add(planePatch(L, a, b, Math.min(1.2, range / 2)));
      sm.mathGroup.add(pointMarker([a, b, f0]));
      if (showTraces) {
        const clip = (pts: [number, number, number][]) => pts.filter((p) => Math.abs(p[0] - a) < 1.2 && Math.abs(p[1] - b) < 1.2);
        for (const piece of traceCurve(m.f, 'y', b, range, 300)) { const c = clip(piece); if (c.length > 1) sm.mathGroup.add(polyline(sm, c, PALETTE.xTrace, 3)); }
        for (const piece of traceCurve(m.f, 'x', a, range, 300)) { const c = clip(piece); if (c.length > 1) sm.mathGroup.add(polyline(sm, c, PALETTE.yTrace, 3)); }
      }
      if (Number.isFinite(fNear)) {
        sm.mathGroup.add(pointMarker([a + dx, b + dy, fNear], PALETTE.direction, 0.05));
        sm.mathGroup.add(pointMarker([a + dx, b + dy, LNear], PALETTE.plane, 0.05));
        sm.mathGroup.add(polyline(sm, [[a + dx, b + dy, fNear], [a + dx, b + dy, LNear]], PALETTE.direction, 3));
      }
    }
    sm.requestRender();
    // L is derived from a,b,f0,fx,fy which are deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sm, m, range, a, b, dx, dy, showTraces, ok, f0, fx, fy, fNear, LNear]);

  return (
    <VizFrame
      title="Tangent plane & linear approximation"
      canvasRef={ref}
      webglError={webglError}
      controls={
        <>
          <FunctionEditor text={fn.text} setText={fn.setText} error={fn.error} presets={cfgPresets(spec, DEFAULT_PRESETS)} />
          <Slider label="a" value={a} min={-range} max={range} onChange={setA} />
          <Slider label="b" value={b} min={-range} max={range} onChange={setB} />
          <Slider label="\Delta x" value={dx} min={-1} max={1} step={0.005} onChange={setDx} format={(v) => v.toFixed(3)} />
          <Slider label="\Delta y" value={dy} min={-1} max={1} step={0.005} onChange={setDy} format={(v) => v.toFixed(3)} />
          <Toggle label="Show traces through the point" checked={showTraces} onChange={setShowTraces} />
        </>
      }
      readout={ok ? (
        <>
          <div><TeX tex={`L(x,y) = ${approx(f0)} + (${approx(fx)})(x - ${approx(a, 3)}) + (${approx(fy)})(y - ${approx(b, 3)})`} /></div>
          <div><TeX tex={`f(a+\\Delta x, b+\\Delta y) \\approx ${approx(fNear, 6)}`} /></div>
          <div><TeX tex={`L(a+\\Delta x, b+\\Delta y) \\approx ${approx(LNear, 6)}`} /></div>
          <div><TeX tex={`|f - L| \\approx ${approx(err, 3)},\\quad \\dfrac{|f-L|}{\\sqrt{\\Delta x^2+\\Delta y^2}} \\approx ${dist > 0 ? approx(err / dist, 3) : '\\text{—}'}`} /></div>
          <div className="muted">For a differentiable f, the last ratio tends to 0 as the nearby point approaches (a, b). All numbers are floating-point approximations.</div>
        </>
      ) : <div className="error">f or a first partial derivative is undefined at (a, b), so no tangent plane is drawn here.</div>}
      note={['Orange plane: z = L(x,y). Red/green curves: the traces whose tangent lines span the plane. Orange segment: the approximation error at the nearby point.', fmtScale(zScale)].filter(Boolean).join(' ')}
    />
  );
}
