import { useEffect, useRef, useState } from 'react';
import { SceneManager, type SceneOptions } from '../../engine/rendering/SceneManager';

/** Mounts a SceneManager into a div for the component's lifetime and disposes it on unmount. */
export function useScene(opts: SceneOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [sm, setSm] = useState<SceneManager | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    let manager: SceneManager | null = null;
    try {
      manager = new SceneManager(ref.current, opts);
      setSm(manager);
    } catch (e) {
      setWebglError('WebGL is not available in this browser, so the 3D view cannot be shown. ' + String((e as Error).message ?? ''));
    }
    return () => { manager?.dispose(); setSm(null); };
    // options are read once at mount by design
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { ref, sm, webglError };
}
