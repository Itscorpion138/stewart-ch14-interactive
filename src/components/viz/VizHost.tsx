import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import type { VizSpec } from '../../types/content';
import { Rich } from '../common/RichText';

const registry = {
  'surface-explorer': lazy(() => import('./SurfaceExplorer')),
  'level-curves': lazy(() => import('./LevelCurves')),
  'level-surface': lazy(() => import('./LevelSurface')),
  'limit-paths': lazy(() => import('./LimitPaths')),
  'partial-explorer': lazy(() => import('./PartialExplorer')),
  'tangent-plane': lazy(() => import('./TangentPlane')),
  'chain-rule': lazy(() => import('./ChainRule')),
  'gradient-explorer': lazy(() => import('./GradientExplorer')),
  'optimization': lazy(() => import('./Optimization')),
  'lagrange': lazy(() => import('./Lagrange')),
} as const;

class Boundary extends Component<{ children: ReactNode }, { error: string | null }> {
  state = { error: null as string | null };
  static getDerivedStateFromError(e: Error) { return { error: e.message }; }
  render() { return this.state.error ? <div className="error">This visualization failed: {this.state.error}</div> : this.props.children; }
}

/** Mounts visualizations only when scrolled near the viewport, so a long page doesn't create dozens of WebGL contexts. */
function useNearViewport() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setNear(true); return; }
    const io = new IntersectionObserver(([e]) => setNear(!!e?.isIntersecting), { rootMargin: '300px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, near };
}

export function VizHost({ spec }: { spec: VizSpec }) {
  const Comp = registry[spec.id];
  const { ref, near } = useNearViewport();
  return (
    <figure className="viz" ref={ref}>
      {near ? (
        <Boundary><Suspense fallback={<div className="viz-placeholder">Loading visualization…</div>}><Comp spec={spec} /></Suspense></Boundary>
      ) : <div className="viz-placeholder">Visualization loads when scrolled into view.</div>}
      <figcaption><Rich text={spec.caption} /></figcaption>
    </figure>
  );
}
