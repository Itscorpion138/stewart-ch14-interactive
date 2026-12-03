import { useEffect, useId, useState } from 'react';
import { buildFunction2, type Function2Model } from '../../engine/calculus';
import { TeX } from './RichText';

export function Slider({ label, value, min, max, step = 0.01, onChange, format }: {
  label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; format?: (v: number) => string;
}) {
  const id = useId();
  return (
    <div className="slider">
      <label htmlFor={id}><TeX tex={label} /> = <span className="num">{format ? format(value) : value.toFixed(2)}</span></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="toggle"><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} /> {label}</label>
  );
}

/**
 * Text input for f(x,y). The model updates only when the text parses; otherwise the last valid
 * model stays on screen and the parse error (with position) is shown — the user never sees a
 * blank or wrong surface because of a typo.
 */
export function useFunction2(initial: string): {
  text: string; setText: (s: string) => void; model: Function2Model; error: string | null;
} {
  const [text, setText] = useState(initial);
  const [model, setModel] = useState<Function2Model>(() => {
    const r = buildFunction2(initial);
    if (r.ok) return r.model;
    const fallback = buildFunction2('x^2 + y^2');
    if (!fallback.ok) throw new Error('internal: fallback function failed to parse');
    return fallback.model;
  });
  const [error, setError] = useState<string | null>(() => (buildFunction2(initial).ok ? null : 'Initial function did not parse'));
  useEffect(() => {
    const r = buildFunction2(text);
    if (r.ok) { setModel(r.model); setError(null); } else setError(r.error);
  }, [text]);
  return { text, setText, model, error };
}

export function FunctionEditor({ label = 'f(x,y)', text, setText, error, presets }: {
  label?: string; text: string; setText: (s: string) => void; error: string | null; presets?: readonly string[];
}) {
  const id = useId();
  return (
    <div className="fn-editor">
      <label htmlFor={id}><TeX tex={`${label} =`} /></label>
      <input id={id} className={error ? 'invalid' : ''} value={text} spellCheck={false} autoCapitalize="off" autoCorrect="off"
        onChange={(e) => setText(e.target.value)} aria-invalid={!!error} />
      {presets && presets.length > 0 && (
        <select aria-label="Preset functions" value="" onChange={(e) => e.target.value && setText(e.target.value)}>
          <option value="">Presets…</option>
          {presets.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      )}
      {error && <div className="error" role="alert">{error}</div>}
    </div>
  );
}

/** Format a numerical value, marking it as approximate. */
export const approx = (v: number, digits = 4): string => {
  if (!Number.isFinite(v)) return 'undefined';
  if (Math.abs(v) < 1e-12) return '0';
  return Number(v.toPrecision(digits)).toString();
};
