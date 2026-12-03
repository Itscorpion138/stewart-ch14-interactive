import { useEffect, useMemo, useState } from 'react';
import type { VizSpec } from '../../types/content';
import { useScene } from './useScene';
import { VizFrame } from './VizFrame';
import { FunctionEditor, Slider, Toggle, approx } from '../common/controls';
import { TeX } from '../common/RichText';
import { buildFunction3, type Function3Model } from '../../engine/calculus';
import { levelSurface } from '../../engine/surfaces/implicit';
import { arrow, axes, implicitMesh, pointMarker, PALETTE } from '../../engine/rendering/objects';
import { cfgNum, cfgStr } from './config';

/** Level surfaces F(x,y,z) = k, with the gradient (normal) at a probe point projected onto the surface. */
export default function LevelSurface({ spec }: { spec: VizSpec }) {
  const { ref, sm, webglError } = useScene();
  const [text, setText] = useState(cfgStr(spec, 'F', 'x^2 + y^2 - z^2'));
  const parsed = useMemo(() => buildFunction3(text), [text]);
  const [model, setModel] = useState<Function3Model | null>(parsed.ok ? parsed.model : null);
  useEffect(() => { if (parsed.ok) setModel(parsed.model); }, [parsed]);
  const [k, setK] = useState(cfgNum(spec, 'k', 1));
  const range = cfgNum(spec, 'range', 2.5);
  const [res, setRes] = useState(36);
  const [showNormal, setShowNormal] = useState(true);
  const [theta, setTheta] = useState(0.7);
  const [phi, setPhi] = useState(1.1);

  // probe: walk from the origin along direction (θ, φ) until F crosses k (bisection), if it does
  const probe = useMemo(() => {
    if (!model) return null;
    const d: [number, number, number] = [Math.sin(phi) * Math.cos(theta), Math.sin(phi) * Math.sin(theta), Math.cos(phi)];
    const F = (s: number) => model.F(d[0] * s, d[1] * s, d[2] * s) - k;
    let lo = 0.001, flo = F(lo);
    for (let s = 0.02; s <= range * 1.7; s += 0.02) {
      const fs = F(s);
      if (Number.isFinite(flo) && Number.isFinite(fs) && Math.sign(fs) !== Math.sign(flo)) {
        let a = lo, b = s, fa = flo;
        for (let i = 0; i < 60; i++) { const mid = (a + b) / 2, fm = F(mid); if (Math.sign(fm) === Math.sign(fa)) { a = mid; fa = fm; } else b = mid; }
        const r = (a + b) / 2;
        const p: [number, number, number] = [d[0] * r, d[1] * r, d[2] * r];
        return { p, grad: [model.Fx(...p), model.Fy(...p), model.Fz(...p)] as [number, number, number] };
      }
      lo = s; flo = fs;
    }
    return null;
  }, [model, k, theta, phi, range]);

  useEffect(() => {
    if (!sm || !model) return;
    sm.mathGroup.scale.set(1, 1, 1);
    sm.clearGroup(sm.mathGroup);
    const mesh = levelSurface(model.F, (x, y, z) => [model.Fx(x, y, z), model.Fy(x, y, z), model.Fz(x, y, z)], k, range, res);
    sm.mathGroup.add(implicitMesh(mesh, 0x5b8cc0, 0.82));
    sm.mathGroup.add(axes(sm, range, -range * 1.1, range * 1.1, false));
    if (showNormal && probe) {
      const g = probe.grad, l = Math.hypot(...g);
      sm.mathGroup.add(pointMarker(probe.p));
      if (l > 1e-9) sm.mathGroup.add(arrow(probe.p, [g[0] / l * range / 3, g[1] / l * range / 3, g[2] / l * range / 3], PALETTE.gradient));
    }
    sm.requestRender();
  }, [sm, model, k, range, res, showNormal, probe]);

  return (
    <VizFrame title="Level surfaces F(x, y, z) = k" canvasRef={ref} webglError={webglError}
      controls={<>
        <FunctionEditor label="F(x,y,z)" text={text} setText={setText} error={parsed.ok ? null : parsed.error} presets={['x^2 + y^2 + z^2', 'x^2 + y^2 - z^2', 'x^2 + 2y^2 + 3z^2', 'x^2 + y^2', 'x y z', 'z - x^2 - y^2']} />
        <Slider label="k" value={k} min={-4} max={8} step={0.05} onChange={setK} />
        <Slider label="\text{resolution}" value={res} min={16} max={60} step={2} onChange={setRes} format={(v) => String(v)} />
        <Toggle label="Normal vector ∇F at a probe point" checked={showNormal} onChange={setShowNormal} />
        {showNormal && <><Slider label="\theta" value={theta} min={0} max={6.28} onChange={setTheta} /><Slider label="\phi" value={phi} min={0.01} max={3.13} onChange={setPhi} /></>}
      </>}
      readout={<>
        {model && <div><TeX tex={`F(x,y,z) = ${model.tex} = ${approx(k, 3)}`} /></div>}
        {probe ? <div><TeX tex={`P \\approx (${probe.p.map((v) => approx(v, 3)).join(', ')}),\\ \\nabla F(P) \\approx \\langle ${probe.grad.map((v) => approx(v, 3)).join(', ')} \\rangle`} /></div>
          : showNormal && <div className="muted">The probe ray does not meet this surface; change θ, φ or k.</div>}
      </>}
      note="The surface is built numerically (marching tetrahedra), so very thin features may be missed at low resolution. The arrow is ∇F, normal to the level surface wherever ∇F ≠ 0." />
  );
}
