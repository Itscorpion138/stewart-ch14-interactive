import { useEffect, useMemo, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildSurface, fmtScale } from './common';
import { FunctionEditor, Slider, Toggle, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { pointMarker } from '../../engine/rendering/objects';
import { findCriticalPoints, type Classification } from '../../engine/numerical/optimization';
import { cfgNum, cfgPresets, cfgStr } from './config';

const COLORS: Record<Classification, number> = {
  'local minimum': 0x1e8449,
  'local maximum': 0xc0392b,
  'saddle point': 0xd4ac0d,
  'inconclusive (D = 0)': 0x7f8c8d,
};

/**
 * Visualization F: critical points + Second Derivatives Test.
 * Critical points are located NUMERICALLY (Newton's method on ∇f = 0 from a grid of seeds) and
 * classified with D = f_xx f_yy − f_xy² computed from the SYMBOLIC second partials.
 */
export default function Optimization({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene();
  const fn = useFunction2(cfgStr(spec, 'f', 'x^3 - 3x + y^2'));
  const [range, setRange] = useState(cfgNum(spec, 'range', 2.5));
  const [contours, setContours] = useState(true);
  const [zScale, setZScale] = useState(1);
  const m = fn.model;
  const cps = useMemo(() => findCriticalPoints(m, range, 11), [m, range]);

  useEffect(() => {
    if (!sm) return;
    sm.clearGroup(sm.mathGroup);
    const built = buildSurface(sm, m, range, { opacity: 0.85, floorContours: contours });
    setZScale(built.zScale);
    for (const c of cps) if (Number.isFinite(c.z)) sm.mathGroup.add(pointMarker([c.x, c.y, c.z], COLORS[c.classification], 0.09));
    sm.requestRender();
  }, [sm, m, range, contours, cps]);

  return (
    <VizFrame title="Critical points & the Second Derivatives Test" canvasRef={ref} webglError={webglError}
      controls={<>
        <FunctionEditor text={fn.text} setText={fn.setText} error={fn.error} presets={cfgPresets(spec, ['x^3 - 3x + y^2', 'x^4 + y^4 - 4x y + 1', 'x^2 - y^2', 'x y', 'x^3 - 3x y^2', 'x^4 + y^4', 'sin(x) sin(y)'])} />
        <Slider label="\text{window}" value={range} min={1} max={6} step={0.5} onChange={setRange} />
        <Toggle label="Contour map on floor" checked={contours} onChange={setContours} />
        <div className="legend"><span style={{ color: '#1e8449' }}>● min</span> <span style={{ color: '#c0392b' }}>● max</span> <span style={{ color: '#b7950b' }}>● saddle</span> <span style={{ color: '#7f8c8d' }}>● D = 0</span></div>
      </>}
      readout={<>
        <div><TeX tex={`D = f_{xx}f_{yy} - f_{xy}^2,\\quad f_{xx} = ${m.derivTex.fxx},\\ f_{xy} = ${m.derivTex.fxy},\\ f_{yy} = ${m.derivTex.fyy}`} /></div>
        {cps.length === 0 ? <div className="muted">No critical points found in this window.</div> : (
          <table className="mini">
            <thead><tr><th>(x, y) ≈</th><th>f ≈</th><th>D ≈</th><th><TeX tex="f_{xx}" /> ≈</th><th>verdict</th></tr></thead>
            <tbody>{cps.map((c, i) => (
              <tr key={i}><td>({approx(c.x)}, {approx(c.y)})</td><td>{approx(c.z)}</td><td>{approx(c.D)}</td><td>{approx(c.fxx)}</td><td>{c.classification}</td></tr>
            ))}</tbody>
          </table>
        )}
      </>}
      note={['Points are found numerically and shown to 4 significant figures. A point with D = 0 needs another argument (the test is silent), and degenerate critical points can be missed or found only roughly.', fmtScale(zScale)].filter(Boolean).join(' ')} />
  );
}
