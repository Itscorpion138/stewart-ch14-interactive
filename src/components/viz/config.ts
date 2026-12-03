import type { VizSpec } from '../../types/content';

export const DEFAULT_PRESETS = [
  'x^2 + y^2',
  'x^2 - y^2',
  'sin(x) cos(y)',
  'exp(-(x^2 + y^2))',
  'x y',
  'sqrt(x^2 + y^2)',
  'x^3 - 3x y^2',
  'x y/(x^2 + y^2)',
] as const;

export function cfgNum(spec: VizSpec, key: string, fallback: number): number {
  const v = spec.config?.[key];
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}
export function cfgStr(spec: VizSpec, key: string, fallback: string): string {
  const v = spec.config?.[key];
  return typeof v === 'string' && v.trim() ? v : fallback;
}
export function cfgPresets(spec: VizSpec, fallback: readonly string[]): readonly string[] {
  const v = spec.config?.['presets'];
  const own = Array.isArray(v) ? (v as readonly string[]) : [];
  const f = spec.config?.['f'];
  const merged = [...(typeof f === 'string' ? [f] : []), ...own, ...fallback];
  return [...new Set(merged)];
}
