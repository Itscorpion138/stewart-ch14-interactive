import { useEffect, useState } from 'react';
import type { SceneManager } from '../../engine/rendering/SceneManager';

/** Pointer dragging in a 2D (orthographic) scene, reporting math coordinates. */
export function useDrag2D(sm: SceneManager | null, onPoint: (x: number, y: number) => void) {
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    if (!sm) return;
    const el = sm.renderer.domElement;
    let active = false;
    const emit = (e: PointerEvent) => { const p = sm.pickPlane(e); if (p) onPoint(p.x, p.y); };
    const down = (e: PointerEvent) => { active = true; setDragging(true); el.setPointerCapture(e.pointerId); emit(e); };
    const move = (e: PointerEvent) => { if (active) emit(e); };
    const up = () => { active = false; setDragging(false); };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
    };
  }, [sm, onPoint]);
  return dragging;
}
