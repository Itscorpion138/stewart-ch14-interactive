import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';

/**
 * Owns one WebGL renderer, camera, controls and scene for a visualization.
 *
 * Design decisions:
 *  - Mathematical coordinates are used directly with camera.up = +z, so (x, y, z) on screen is
 *    exactly (x, y, f(x,y)) — no hidden axis swap to confuse students reading coordinates.
 *  - A single `mathGroup` holds all mathematical objects and may be scaled in z ("vertical
 *    exaggeration") to fit tall surfaces. Scaling by a constant in z is an affine map, so it
 *    preserves tangency, incidence and level sets; it does change apparent slopes/angles, which
 *    the UI states whenever the factor ≠ 1.
 *  - Render on demand: we draw only when something changed or the controls are damping, which
 *    keeps idle pages from burning GPU/battery.
 *  - `dispose()` releases every GPU resource; React components call it on unmount.
 */
export interface SceneOptions {
  readonly background?: number;
  readonly cameraPosition?: [number, number, number];
  readonly orthographic2D?: boolean;
}

export class SceneManager {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera | THREE.OrthographicCamera;
  readonly controls: OrbitControls;
  readonly mathGroup = new THREE.Group();
  readonly helperGroup = new THREE.Group();
  private readonly container: HTMLElement;
  private readonly resizeObserver: ResizeObserver;
  private frameRequested = false;
  private disposed = false;
  private readonly lineMaterials = new Set<LineMaterial>();
  private readonly raycaster = new THREE.Raycaster();

  constructor(container: HTMLElement, opts: SceneOptions = {}) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(opts.background ?? 0xfbfaf7);
    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.touchAction = 'none';

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    if (opts.orthographic2D) {
      this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 100);
      this.camera.position.set(0, 0, 10);
    } else {
      this.camera = new THREE.PerspectiveCamera(40, w / h, 0.05, 500);
      this.camera.up.set(0, 0, 1);
      const [cx, cy, cz] = opts.cameraPosition ?? [7, -9, 6];
      this.camera.position.set(cx, cy, cz);
    }
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.12;
    if (opts.orthographic2D) {
      // In 2D views a drag moves the point of interest, so only zoom is left to the controls.
      this.controls.enableRotate = false;
      this.controls.enablePan = false;
    }
    this.controls.addEventListener('change', () => this.requestRender());

    this.scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 0.9);
    key.position.set(5, -6, 10);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.35);
    fill.position.set(-6, 5, -4);
    this.scene.add(fill);
    this.scene.add(this.mathGroup);
    this.scene.add(this.helperGroup);

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.resize();
  }

  /** Set the 2D view window (orthographic mode) so that [xmin,xmax]×[ymin,ymax] is visible with equal axis scale. */
  fit2D(range: number): void {
    if (!(this.camera instanceof THREE.OrthographicCamera)) return;
    const w = Math.max(this.container.clientWidth, 1);
    const h = Math.max(this.container.clientHeight, 1);
    const aspect = w / h;
    const r = range * 1.08;
    if (aspect >= 1) { this.camera.left = -r * aspect; this.camera.right = r * aspect; this.camera.top = r; this.camera.bottom = -r; }
    else { this.camera.left = -r; this.camera.right = r; this.camera.top = r / aspect; this.camera.bottom = -r / aspect; }
    this.camera.updateProjectionMatrix();
    this.requestRender();
  }

  private fitRange = 0;

  private resize(): void {
    const w = Math.max(this.container.clientWidth, 1);
    const h = Math.max(this.container.clientHeight, 1);
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    if (this.camera instanceof THREE.PerspectiveCamera) {
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
    } else if (this.fitRange > 0) {
      this.fit2D(this.fitRange);
    }
    for (const m of this.lineMaterials) m.resolution.set(w, h);
    this.requestRender();
  }

  set2DRange(range: number): void {
    this.fitRange = range;
    this.fit2D(range);
  }

  registerLineMaterial(m: LineMaterial): void {
    m.resolution.set(Math.max(this.container.clientWidth, 1), Math.max(this.container.clientHeight, 1));
    this.lineMaterials.add(m);
  }

  requestRender(): void {
    if (this.frameRequested || this.disposed) return;
    this.frameRequested = true;
    requestAnimationFrame(() => {
      this.frameRequested = false;
      if (this.disposed) return;
      const moving = this.controls.update();
      this.renderer.render(this.scene, this.camera);
      if (moving) this.requestRender();
    });
  }

  /** Remove and dispose every child of a group (geometry + material), e.g. before rebuilding a surface. */
  clearGroup(group: THREE.Object3D): void {
    for (const child of [...group.children]) {
      group.remove(child);
      disposeObject(child, this.lineMaterials);
    }
  }

  /** Convert a pointer event to a ray hit on the given objects, returned in MATH coordinates. */
  pick(ev: { clientX: number; clientY: number }, objects: THREE.Object3D[]): THREE.Vector3 | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    const hit = this.raycaster.intersectObjects(objects, false)[0];
    if (!hit) return null;
    return this.mathGroup.worldToLocal(hit.point.clone());
  }

  /** Pointer position projected onto the plane z = 0 (2D views), in math coordinates. */
  pickPlane(ev: { clientX: number; clientY: number }): THREE.Vector3 | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    const p = new THREE.Vector3();
    const hit = this.raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), p);
    return hit ? this.mathGroup.worldToLocal(p) : null;
  }

  dispose(): void {
    this.disposed = true;
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.clearGroup(this.mathGroup);
    this.clearGroup(this.helperGroup);
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }
}

export function disposeObject(obj: THREE.Object3D, lineMaterials?: Set<LineMaterial>): void {
  obj.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const mat = (mesh as { material?: THREE.Material | THREE.Material[] }).material;
    const mats = Array.isArray(mat) ? mat : mat ? [mat] : [];
    for (const m of mats) {
      if (m instanceof LineMaterial && lineMaterials) lineMaterials.delete(m);
      const map = (m as THREE.MeshBasicMaterial).map;
      if (map) map.dispose();
      m.dispose();
    }
  });
}
