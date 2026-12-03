import { useCallback, useEffect, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildContourMap } from './common';
import { useDrag2D } from './use2D';
import { FunctionEditor, Slider, Toggle, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { arrow, pointMarker, polyline, PALETTE } from '../../engine/rendering/objects';
import { gradientPath } from '../../engine/numerical/optimization';
import { cfgNum, cfgPresets, cfgStr, DEFAULT_PRESETS } from './config';

/**
 * Visualization D: gradient & directional derivative explorer (contour view).
 * Drag the point; rotate the unit vector u by angle θ. D_u f = ∇f·u = |∇f| cos φ, where φ is the
 * angle between ∇f and u — so the readout makes the "maximum in the gradient direction" theorem
 * visible: D_u f peaks when u lines up with ∇f and vanishes when u is tangent to the level curve.
 */
export default function GradientExplorer({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene({ orthographic2D: true });
  const fn = useFunction2(cfgStr(spec, 'f', 'x^2 + 3y^2'));
  const range = cfgNum(spec, 'range', 3);
  const [p, setP] = useState<[number, number]>([cfgNum(spec, 'a', 1), cfgNum(spec, 'b', 1)]);
  const [theta, setTheta] = useState(0.6);
  const [showPath, setShowPath] = useState(false);
  const [showField, setShowField] = useState(false);
  const m = fn.model;
  const onPoint = useCallback((x: number, y: number) => setP([Math.max(-range, Math.min(range, x)), Math.max(-range, Math.min(range, y))]), [range]);
  useDrag2D(sm, onPoint);

  const [a, b] = p;
  const gx = m.fx(a, b), gy = m.fy(a, b);
  const gnorm = Math.hypot(gx, gy);
  const u: [number, number] = [Math.cos(theta), Math.sin(theta)];
  const Du = gx * u[0] + gy * u[1];
  const ok = Number.isFinite(gnorm);

  useEffect(() => {
    if (!sm) return;
    sm.set2DRange(range);
    sm.clearGroup(sm.mathGroup);
    buildContourMap(sm, m.f, range);
    if (showField) {
      // normalised gradient field: direction only (lengths would swamp the picture)
      const n = 11;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = -range + (2 * range * (i + 0.5)) / n, y = -range + (2 * range * (j + 0.5)) / n;
        const vx = m.fx(x, y), vy = m.fy(x, y), len = Math.hypot(vx, vy);
        if (!(len > 1e-9) || !Number.isFinite(len)) continue;
        const s = (range / n) * 0.8;
        sm.mathGroup.add(arrow([x, y, 0.01], [(vx / len) * s, (vy / len) * s, 0], 0xb39ddb, 0.5));
      }
    }
    if (ok) {
      const scale = range / 4 / Math.max(gnorm, 1e-9) * Math.min(gnorm, 2);
      sm.mathGroup.add(arrow([a, b, 0.02], [gx * scale, gy * scale, 0], PALETTE.gradient, range / 4));
      sm.mathGroup.add(arrow([a, b, 0.02], [u[0] * range / 4, u[1] * range / 4, 0], PALETTE.direction, range / 4));
      // tangent line to level curve: perpendicular to ∇f
      if (gnorm > 1e-9) {
        const t: [number, number] = [-gy / gnorm, gx / gnorm];
        const s = range / 3;
        sm.mathGroup.add(polyline(sm, [[a - t[0] * s, b - t[1] * s, 0.01], [a + t[0] * s, b + t[1] * s, 0.01]], 0x555555, 1.5, true));
      }
      if (showPath) {
        const up = gradientPath(m, a, b, range / 150, 400, true).map(([x, y]) => [x, y, 0.015] as [number, number, number]);
        if (up.length > 1) sm.mathGroup.add(polyline(sm, up, PALETTE.gradient, 2.5));
      }
    }
    sm.mathGroup.add(pointMarker([a, b, 0.03], PALETTE.point, range / 60));
    sm.requestRender();
  }, [sm, m, range, a, b, theta, showPath, showField, ok, gx, gy, gnorm, u[0], u[1]]);

  const phi = ok && gnorm > 1e-12 ? Math.acos(Math.max(-1, Math.min(1, Du / gnorm))) : NaN;
  return (
    <VizFrame
      title="Gradient & directional derivative"
      canvasRef={ref}
      webglError={webglError}
      height={360}
      controls={
        <>
          <FunctionEditor text={fn.text} setText={fn.setText} error={fn.error} presets={cfgPresets(spec, DEFAULT_PRESETS)} />
          <Slider label="\theta" value={theta} min={0} max={2 * Math.PI} step={0.01} onChange={setTheta} />
          <button className="small" onClick={() => ok && gnorm > 1e-12 && setTheta((Math.atan2(gy, gx) + 2 * Math.PI) % (2 * Math.PI))}>Point u along ∇f</button>
          <Toggle label="Steepest-ascent path" checked={showPath} onChange={setShowPath} />
          <Toggle label="Gradient field (directions)" checked={showField} onChange={setShowField} />
        </>
      }
      readout={ok ? (
        <>
          <div><TeX tex={`(a,b) = (${approx(a, 3)}, ${approx(b, 3)})`} /> <span className="muted">— drag on the map</span></div>
          <div><TeX tex={`\\nabla f = \\langle ${m.derivTex.fx},\\ ${m.derivTex.fy} \\rangle`} /></div>
          <div><TeX tex={`\\nabla f(a,b) \\approx \\langle ${approx(gx)}, ${approx(gy)} \\rangle,\\quad |\\nabla f| \\approx ${approx(gnorm)}`} /></div>
          <div><TeX tex={`\\mathbf u = \\langle \\cos\\theta, \\sin\\theta \\rangle \\approx \\langle ${approx(u[0], 3)}, ${approx(u[1], 3)} \\rangle`} /></div>
          <div><TeX tex={`D_{\\mathbf u} f = \\nabla f\\cdot \\mathbf u \\approx ${approx(Du)}`} />{Number.isFinite(phi) && <> = <TeX tex={`|\\nabla f|\\cos(${approx(phi * 180 / Math.PI, 3)}^\\circ)`} /></>}</div>
          {gnorm < 1e-9 && <div className="warn">∇f = 0 here (critical point): every directional derivative is 0 and there is no steepest direction.</div>}
        </>
      ) : <div className="error">∇f is undefined at this point.</div>}
      note="Purple arrow: ∇f (length capped for display). Orange arrow: unit vector u. Dashed line: tangent to the level curve, always perpendicular to ∇f. The formula D_u f = ∇f·u requires f to be differentiable at the point."
    />
  );
}
