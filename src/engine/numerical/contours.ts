/**
 * Level curves f(x,y)=k by marching squares on a uniform grid.
 *
 * Each grid cell's corners are classified as above/below k; where an edge changes sign the curve
 * crosses it, and the crossing point is found by LINEAR interpolation along the edge. This is an
 * approximation: the true curve may bend inside a cell, so resolution controls accuracy. Cells with
 * any undefined corner (outside the domain) are skipped rather than guessed.
 */

export type F2 = (x: number, y: number) => number;

export interface Grid {
  readonly xmin: number;
  readonly xmax: number;
  readonly ymin: number;
  readonly ymax: number;
  readonly nx: number; // cells in x
  readonly ny: number; // cells in y
  readonly values: Float64Array; // (nx+1)*(ny+1) samples, row-major in y
}

export function sampleGrid(f: F2, xmin: number, xmax: number, ymin: number, ymax: number, nx: number, ny: number): Grid {
  const values = new Float64Array((nx + 1) * (ny + 1));
  for (let j = 0; j <= ny; j++) {
    const y = ymin + ((ymax - ymin) * j) / ny;
    for (let i = 0; i <= nx; i++) {
      const x = xmin + ((xmax - xmin) * i) / nx;
      values[j * (nx + 1) + i] = f(x, y);
    }
  }
  return { xmin, xmax, ymin, ymax, nx, ny, values };
}

/** Returns flat segment list [x1,y1,x2,y2, ...]. */
export function contourSegments(g: Grid, k: number): number[] {
  const out: number[] = [];
  const { nx, ny, values } = g;
  const dx = (g.xmax - g.xmin) / nx;
  const dy = (g.ymax - g.ymin) / ny;
  const at = (i: number, j: number) => values[j * (nx + 1) + i]!;
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const v0 = at(i, j), v1 = at(i + 1, j), v2 = at(i + 1, j + 1), v3 = at(i, j + 1);
      if (!Number.isFinite(v0) || !Number.isFinite(v1) || !Number.isFinite(v2) || !Number.isFinite(v3)) continue;
      const x0 = g.xmin + i * dx, y0 = g.ymin + j * dy;
      // corners: 0=(x0,y0) 1=(x0+dx,y0) 2=(x0+dx,y0+dy) 3=(x0,y0+dy)
      const pts: number[] = [];
      const edge = (va: number, vb: number, xa: number, ya: number, xb: number, yb: number) => {
        if ((va < k) !== (vb < k)) {
          const t = (k - va) / (vb - va);
          pts.push(xa + t * (xb - xa), ya + t * (yb - ya));
        }
      };
      edge(v0, v1, x0, y0, x0 + dx, y0);
      edge(v1, v2, x0 + dx, y0, x0 + dx, y0 + dy);
      edge(v2, v3, x0 + dx, y0 + dy, x0, y0 + dy);
      edge(v3, v0, x0, y0 + dy, x0, y0);
      if (pts.length === 4) out.push(...pts);
      else if (pts.length === 8) {
        // saddle cell: disambiguate with the cell-centre value
        const c = (v0 + v1 + v2 + v3) / 4;
        if ((c < k) === (v0 < k)) out.push(pts[0]!, pts[1]!, pts[2]!, pts[3]!, pts[4]!, pts[5]!, pts[6]!, pts[7]!);
        else out.push(pts[0]!, pts[1]!, pts[6]!, pts[7]!, pts[2]!, pts[3]!, pts[4]!, pts[5]!);
      }
    }
  }
  return out;
}

/** Evenly spaced contour levels spanning the finite sample values (robust to outliers via percentiles). */
export function niceLevels(g: Grid, count: number): number[] {
  const finite = Array.from(g.values).filter(Number.isFinite).sort((a, b) => a - b);
  if (finite.length === 0) return [];
  const lo = finite[Math.floor(finite.length * 0.02)]!;
  const hi = finite[Math.floor(finite.length * 0.98)]!;
  if (hi - lo < 1e-12) return [lo];
  const step = (hi - lo) / (count + 1);
  return Array.from({ length: count }, (_, i) => lo + step * (i + 1));
}
