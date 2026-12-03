import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { buildSurface, fmtScale } from './common';
import { FunctionEditor, Slider, Toggle, approx, useFunction2 } from '../common/controls';
import { TeX } from '../common/RichText';
import { traceCurve } from '../../engine/surfaces/sampling';
import { polyline, pointMarker, verticalPlane, PALETTE } from '../../engine/rendering/objects';
import { cfgNum, cfgStr, cfgPresets, DEFAULT_PRESETS } from './config';

/**
 * Visualization A: 3D function explorer.
 * Graph z = f(x,y), traces x = a and y = b, contours on the surface and projected to the floor,
 * click-to-inspect. Everything is recomputed from the parsed function when any input changes.
 */
export default function SurfaceExplorer({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene();
  const fn = useFunction2(cfgStr(spec, 'f', 'x^2 - y^2'));
  const [range, setRange] = useState(cfgNum(spec, 'range', 3));
  const [contours, setContours] = useState(true);
  const [floor, setFloor] = useState(false);
  const [traces, setTraces] = useState(false);
  const [a, setA] = useState(cfgNum(spec, 'a', 0.5));
  const [b, setB] = useState(cfgNum(spec, 'b', 0.5));
  const [picked, setPicked] = useState<[number, number] | null>(null);
  const [zScale, setZScale] = useState(1);
  const meshRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (!sm) return;
    sm.clearGroup(sm.mathGroup);
    const built = buildSurface(sm, fn.model, range, { contoursOnSurface: contours, floorContours: floor });
    meshRef.current = built.mesh;
    setZScale(built.zScale);
    if (traces) {
      const zc = range * 25;
      for (const piece of traceCurve(fn.model.f, 'y', b, range, 240, zc)) sm.mathGroup.add(polyline(sm, piece, PALETTE.xTrace, 4));
      for (const piece of traceCurve(fn.model.f, 'x', a, range, 240, zc)) sm.mathGroup.add(polyline(sm, piece, PALETTE.yTrace, 4));
      sm.mathGroup.add(verticalPlane('y', b, range, built.data.zmin, built.data.zmax, PALETTE.xTrace));
      sm.mathGroup.add(verticalPlane('x', a, range, built.data.zmin, built.data.zmax, PALETTE.yTrace));
    }
    if (picked) {
      const z = fn.model.f(picked[0], picked[1]);
      if (Number.isFinite(z)) sm.mathGroup.add(pointMarker([picked[0], picked[1], z]));
    }
    sm.requestRender();
  }, [sm, fn.model, range, contours, floor, traces, a, b, picked]);

  useEffect(() => {
    if (!sm) return;
    const el = sm.renderer.domElement;
    let down: { x: number; y: number } | null = null;
    const onDown = (e: PointerEvent) => { down = { x: e.clientX, y: e.clientY }; };
    const onUp = (e: PointerEvent) => {
      // treat as a click only if the pointer barely moved (otherwise it was a rotate)
      if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5 || !meshRef.current) return;
      const p = sm.pick(e, [meshRef.current]);
      if (p) setPicked([p.x, p.y]);
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointerup', onUp);
    return () => { el.removeEventListener('pointerdown', onDown); el.removeEventListener('pointerup', onUp); };
  }, [sm]);

  const pz = picked ? fn.model.f(picked[0], picked[1]) : NaN;
  return (
    <VizFrame
      title="3D function explorer"
      canvasRef={ref}
      webglError={webglError}
      controls={
        <>
          <FunctionEditor text={fn.text} setText={fn.setText} error={fn.error} presets={cfgPresets(spec, DEFAULT_PRESETS)} />
          <Slider label="\text{window}" value={range} min={1} max={8} step={0.5} onChange={setRange} />
          <Toggle label="Level curves on surface" checked={contours} onChange={setContours} />
          <Toggle label="Contour map on floor" checked={floor} onChange={setFloor} />
          <Toggle label="Traces x = a, y = b" checked={traces} onChange={setTraces} />
          {traces && (
            <>
              <Slider label="a" value={a} min={-range} max={range} onChange={setA} />
              <Slider label="b" value={b} min={-range} max={range} onChange={setB} />
            </>
          )}
        </>
      }
      readout={
        <>
          <div><TeX tex={`f(x,y) = ${fn.model.tex}`} /></div>
          {picked ? (
            <div>
              Clicked point: <TeX tex={`(${approx(picked[0], 3)},\\ ${approx(picked[1], 3)})`} />, <TeX tex={`f \\approx ${approx(pz)}`} />
              {!Number.isFinite(pz) && <span className="error"> — f is undefined here</span>}
            </div>
          ) : <div className="muted">Click the surface to read off a point.</div>}
        </>
      }
      note={[fmtScale(zScale), 'Gaps in the surface mark points outside the domain of f (or values too large to draw).'].filter(Boolean).join(' ')}
    />
  );
}
