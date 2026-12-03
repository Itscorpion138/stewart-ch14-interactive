import type { ReactNode, RefObject } from 'react';

/** Layout shared by every visualization: canvas, controls, readouts, caption, WebGL fallback. */
export function VizFrame({ title, canvasRef, webglError, controls, readout, note, height = 380 }: {
  title: string; canvasRef: RefObject<HTMLDivElement>; webglError: string | null; controls?: ReactNode; readout?: ReactNode; note?: string; height?: number;
}) {
  return (
    <div className="viz-frame">
      <div className="viz-title">{title}</div>
      <div className="viz-body">
        <div className="viz-canvas" ref={canvasRef} style={{ height }} aria-label={`${title} (interactive 3D view; drag to rotate, scroll or pinch to zoom)`}>
          {webglError && <div className="error">{webglError}</div>}
        </div>
        <div className="viz-side">
          {controls && <div className="viz-controls">{controls}</div>}
          {readout && <div className="viz-readout" aria-live="polite">{readout}</div>}
          {note && <div className="viz-note">{note}</div>}
        </div>
      </div>
    </div>
  );
}
