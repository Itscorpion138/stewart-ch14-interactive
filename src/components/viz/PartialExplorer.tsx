import { useEffect, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildSurface, fmtScale } from './common';
import { FunctionEditor, Slider, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { traceCurve } from '../../engine/surfaces/sampling';
import { polyline, pointMarker, verticalPlane, PALETTE } from '../../engine/rendering/objects';
import { forwardPartialX, forwardPartialY } from '../../engine/numerical/finiteDifference';
import { cfgNum, cfgPresets, cfgStr, DEFAULT_PRESETS } from './config';

/**
 * Visualization B: partial derivative explorer.
 * Freeze y = b (or x = a): the plane cuts the surface in a curve; f_x(a,b) is the slope of that
 * curve's tangent line. A secant with adjustable h shows the difference quotient converging.
 */
export default function PartialExplorer({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene();
  const fn = useFunction2(cfgStr(spec, 'f', '4 - x^2 - 2y^2'));
  const range = cfgNum(spec, 'range', 2.5);
  const [a, setA] = useState(cfgNum(spec, 'a', 0.8));
  const [b, setB] = useState(cfgNum(spec, 'b', 0.6));
  const [dir, setDir] = useState<'x' | 'y'>('x');
  const [h, setH] = useState(0.8);
  const [zScale, setZScale] = useState(1);

  const m = fn.model;
  const z0 = m.f(a, b);
  const slope = dir === 'x' ? m.fx(a, b) : m.fy(a, b);
  const quotient = dir === 'x' ? forwardPartialX(m.f, a, b, h) : forwardPartialY(m.f, a, b, h);

  useEffect(() => {
    if (!sm) return;
    sm.clearGroup(sm.mathGroup);
    const built = buildSurface(sm, m, range, { opacity: 0.75 });
    setZScale(built.zScale);
    const fixedVar = dir === 'x' ? 'y' : 'x';
    const fixedVal = dir === 'x' ? b : a;
    const color = dir === 'x' ? PALETTE.xTrace : PALETTE.yTrace;
    sm.mathGroup.add(verticalPlane(fixedVar, fixedVal, range, built.data.zmin, built.data.zmax, color));
    for (const piece of traceCurve(m.f, fixedVar, fixedVal, range, 300, range * 25)) sm.mathGroup.add(polyline(sm, piece, color, 4));
    if (Number.isFinite(z0) && Number.isFinite(slope)) {
      const L = 1.2;
      const p1: [number, number, number] = dir === 'x' ? [a - L, b, z0 - L * slope] : [a, b - L, z0 - L * slope];
      const p2: [number, number, number] = dir === 'x' ? [a + L, b, z0 + L * slope] : [a, b + L, z0 + L * slope];
      sm.mathGroup.add(polyline(sm, [p1, p2], PALETTE.point, 3));
      sm.mathGroup.add(pointMarker([a, b, z0]));
      const xh = dir === 'x' ? a + h : a;
      const yh = dir === 'x' ? b : b + h;
      const zh = m.f(xh, yh);
      if (Number.isFinite(zh)) {
        sm.mathGroup.add(polyline(sm, [[a, b, z0], [xh, yh, zh]], PALETTE.direction, 2, true));
        sm.mathGroup.add(pointMarker([xh, yh, zh], PALETTE.direction, 0.05));
      }
    }
    sm.requestRender();
  }, [sm, m, range, a, b, dir, h, z0, slope]);

  const sym = dir === 'x' ? 'f_x' : 'f_y';
  return (
    <VizFrame
      title="Partial derivative explorer"
      canvasRef={ref}
      webglError={webglError}
      controls={
        <>
          <FunctionEditor text={fn.text} setText={fn.setText} error={fn.error} presets={cfgPresets(spec, DEFAULT_PRESETS)} />
          <div className="seg">
            <button className={dir === 'x' ? 'on' : ''} onClick={() => setDir('x')}>Vary x (hold y = b)</button>
            <button className={dir === 'y' ? 'on' : ''} onClick={() => setDir('y')}>Vary y (hold x = a)</button>
          </div>
          <Slider label="a" value={a} min={-range} max={range} onChange={setA} />
          <Slider label="b" value={b} min={-range} max={range} onChange={setB} />
          <Slider label="h" value={h} min={0.001} max={1.5} step={0.001} onChange={setH} format={(v) => v.toFixed(3)} />
        </>
      }
      readout={
        <>
          <div><TeX tex={`${sym} = ${dir === 'x' ? m.derivTex.fx : m.derivTex.fy}`} /> <span className="tag">exact (symbolic)</span></div>
          <div><TeX tex={`${sym}(a,b) \\approx ${approx(slope, 6)}`} /> <span className="muted">(exact formula, evaluated in floating point)</span></div>
          <div><TeX tex={`\\dfrac{f(${dir === 'x' ? 'a+h,b' : 'a,b+h'}) - f(a,b)}{h} \\approx ${approx(quotient, 6)}`} /> <span className="tag num">numerical</span></div>
          {!Number.isFinite(slope) && <div className="error">The partial derivative is undefined at this point (or f is not defined here).</div>}
        </>
      }
      note={['Black line: tangent line to the trace, slope = the partial derivative. Dashed orange: secant with run h; shrink h and watch the quotient approach the slope.', fmtScale(zScale)].filter(Boolean).join(' ')}
    />
  );
}
