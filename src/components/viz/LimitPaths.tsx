import { useEffect, useMemo, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildSurface, fmtScale } from './common';
import { FunctionEditor, Slider, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { polyline, PALETTE } from '../../engine/rendering/objects';
import { cfgNum, cfgPresets, cfgStr } from './config';

type Path = { name: string; tex: string; at: (t: number) => [number, number]; color: number };

/**
 * Approach (a,b) along several paths and tabulate f along each. Agreement along finitely many
 * paths NEVER proves a limit exists — this tool can only suggest a value or prove non-existence
 * (two paths with different limits). The caption says so.
 */
export default function LimitPaths({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene();
  const fn = useFunction2(cfgStr(spec, 'f', 'x y/(x^2 + y^2)'));
  const a = cfgNum(spec, 'a', 0), b = cfgNum(spec, 'b', 0);
  const [slope, setSlope] = useState(1);
  const [zScale, setZScale] = useState(1);
  const paths: Path[] = useMemo(() => [
    { name: 'along x-axis', tex: '(a+t,\\ b)', at: (t) => [a + t, b], color: PALETTE.xTrace },
    { name: 'along y-axis', tex: '(a,\\ b+t)', at: (t) => [a, b + t], color: PALETTE.yTrace },
    { name: 'along line', tex: `(a+t,\\ b+${approx(slope, 3)}t)`, at: (t) => [a + t, b + slope * t], color: PALETTE.direction },
    { name: 'along parabola', tex: '(a+t^2,\\ b+t)', at: (t) => [a + t * t, b + t], color: PALETTE.gradient },
  ], [a, b, slope]);
  const ts = [0.5, 0.1, 0.01, 0.001, 0.0001];
  const m = fn.model;

  useEffect(() => {
    if (!sm) return;
    sm.clearGroup(sm.mathGroup);
    const built = buildSurface(sm, m, 1.5 + Math.max(Math.abs(a), Math.abs(b)), { opacity: 0.7, n: 120 });
    setZScale(built.zScale);
    for (const p of paths) {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= 120; i++) {
        const t = 1.2 * (1 - i / 120) + 1e-4;
        const [x, y] = p.at(t);
        const z = m.f(x, y);
        if (Number.isFinite(z)) pts.push([x, y, z]);
      }
      if (pts.length > 1) sm.mathGroup.add(polyline(sm, pts, p.color, 4));
    }
    sm.requestRender();
  }, [sm, m, paths, a, b]);

  return (
    <VizFrame title="Approaching a point along paths" canvasRef={ref} webglError={webglError}
      controls={<>
        <FunctionEditor text={fn.text} setText={fn.setText} error={fn.error} presets={cfgPresets(spec, ['x y/(x^2 + y^2)', 'x y^2/(x^2 + y^4)', 'x^2 y/(x^2 + y^2)', '(x^2 - y^2)/(x^2 + y^2)'])} />
        <Slider label="m\ (\text{line slope})" value={slope} min={-3} max={3} step={0.05} onChange={setSlope} />
        <div className="muted"><TeX tex={`\\text{Target point } (a,b) = (${a}, ${b})`} /></div>
      </>}
      readout={
        <table className="mini">
          <thead><tr><th>t</th>{paths.map((p) => <th key={p.name}><TeX tex={p.tex} /></th>)}</tr></thead>
          <tbody>{ts.map((t) => (
            <tr key={t}><td>{t}</td>{paths.map((p) => { const [x, y] = p.at(t); return <td key={p.name}>{approx(m.f(x, y), 5)}</td>; })}</tr>
          ))}</tbody>
        </table>
      }
      note={['Different trends along two paths prove the limit does not exist. Equal trends along these paths prove nothing: some other path might disagree, so existence needs an argument such as the Squeeze Theorem. Values are floating-point.', fmtScale(zScale)].filter(Boolean).join(' ')} />
  );
}
