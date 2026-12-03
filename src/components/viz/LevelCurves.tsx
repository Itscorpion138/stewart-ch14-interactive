import { useCallback, useEffect, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildContourMap } from './common';
import { useDrag2D } from './use2D';
import { FunctionEditor, Slider, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { pointMarker, segments } from '../../engine/rendering/objects';
import { contourSegments, sampleGrid } from '../../engine/numerical/contours';
import { cfgNum, cfgPresets, cfgStr, DEFAULT_PRESETS } from './config';

/** Contour map with a draggable probe; the level curve through the probe is highlighted. */
export default function LevelCurves({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene({ orthographic2D: true });
  const fn = useFunction2(cfgStr(spec, 'f', 'x^2 + 4y^2'));
  const [range, setRange] = useState(cfgNum(spec, 'range', 3));
  const [count, setCount] = useState(12);
  const [p, setP] = useState<[number, number]>([cfgNum(spec, 'a', 1), cfgNum(spec, 'b', 0.5)]);
  const onPoint = useCallback((x: number, y: number) => setP([x, y]), []);
  useDrag2D(sm, onPoint);
  const m = fn.model;
  const v = m.f(p[0], p[1]);

  useEffect(() => {
    if (!sm) return;
    sm.set2DRange(range);
    sm.clearGroup(sm.mathGroup);
    buildContourMap(sm, m.f, range, count);
    if (Number.isFinite(v)) {
      const seg = contourSegments(sampleGrid(m.f, -range, range, -range, range, 220, 220), v);
      const flat: number[] = [];
      for (let i = 0; i < seg.length; i += 4) flat.push(seg[i]!, seg[i + 1]!, 0.01, seg[i + 2]!, seg[i + 3]!, 0.01);
      if (flat.length) sm.mathGroup.add(segments(sm, flat, 0x111111, 3));
    }
    sm.mathGroup.add(pointMarker([p[0], p[1], 0.02], 0xd35400, range / 60));
    sm.requestRender();
  }, [sm, m, range, count, p, v]);

  return (
    <VizFrame title="Level curves & contour map" canvasRef={ref} webglError={webglError} height={360}
      controls={<>
        <FunctionEditor text={fn.text} setText={fn.setText} error={fn.error} presets={cfgPresets(spec, DEFAULT_PRESETS)} />
        <Slider label="\text{window}" value={range} min={1} max={8} step={0.5} onChange={setRange} />
        <Slider label="\#\text{levels}" value={count} min={4} max={30} step={1} onChange={setCount} format={(x) => String(x)} />
      </>}
      readout={<>
        <div><TeX tex={`(x,y) = (${approx(p[0], 3)}, ${approx(p[1], 3)})`} /> <span className="muted">— drag on the map</span></div>
        <div>{Number.isFinite(v) ? <>Highlighted level curve: <TeX tex={`f(x,y) = ${approx(v)}`} /></> : <span className="error">f is undefined at this point.</span>}</div>
      </>}
      note="Levels are equally spaced in value (blue = low, orange = high). Where curves crowd together the surface is steep; where they spread apart it is gentle. Curves are computed numerically on a grid (marching squares)." />
  );
}
