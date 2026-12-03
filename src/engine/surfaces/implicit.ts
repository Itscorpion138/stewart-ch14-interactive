/**
 * Level surfaces F(x,y,z) = k by marching tetrahedra.
 *
 * Each cube of a uniform grid is split into 6 tetrahedra sharing the main diagonal. Inside a
 * tetrahedron, F − k is linearly interpolated, so the zero set is a triangle or a quad — no
 * ambiguous cases (unlike marching cubes). Normals come from the analytic gradient ∇F, which is
 * perpendicular to the level surface wherever ∇F ≠ 0 (§14.6).
 */

export type F3 = (x: number, y: number, z: number) => number;

export interface MeshData {
  readonly positions: Float32Array;
  readonly normals: Float32Array;
}

// cube corner offsets
const C: readonly [number, number, number][] = [
  [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1],
];
// 6 tetrahedra around diagonal 0–6
const TETS: readonly [number, number, number, number][] = [
  [0, 6, 1, 2], [0, 6, 2, 3], [0, 6, 3, 7], [0, 6, 7, 4], [0, 6, 4, 5], [0, 6, 5, 1],
];

export function levelSurface(F: F3, grad: (x: number, y: number, z: number) => [number, number, number], k: number, range: number, n: number): MeshData {
  const h = (2 * range) / n;
  const N = n + 1;
  const vals = new Float64Array(N * N * N);
  for (let kz = 0; kz < N; kz++)
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++)
        vals[(kz * N + j) * N + i] = F(-range + i * h, -range + j * h, -range + kz * h) - k;

  const pos: number[] = [];
  const nor: number[] = [];
  const pushVertex = (p: [number, number, number]) => {
    pos.push(p[0], p[1], p[2]);
    const g = grad(p[0], p[1], p[2]);
    const len = Math.hypot(g[0], g[1], g[2]) || 1;
    nor.push(g[0] / len, g[1] / len, g[2] / len);
  };
  const interp = (pa: [number, number, number], va: number, pb: [number, number, number], vb: number): [number, number, number] => {
    const t = va / (va - vb);
    return [pa[0] + t * (pb[0] - pa[0]), pa[1] + t * (pb[1] - pa[1]), pa[2] + t * (pb[2] - pa[2])];
  };

  for (let kz = 0; kz < n; kz++)
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const cp: [number, number, number][] = [];
        const cv: number[] = [];
        let bad = false;
        for (const [di, dj, dk] of C) {
          const v = vals[((kz + dk) * N + (j + dj)) * N + (i + di)]!;
          if (!Number.isFinite(v)) bad = true;
          cp.push([-range + (i + di) * h, -range + (j + dj) * h, -range + (kz + dk) * h]);
          cv.push(v);
        }
        if (bad) continue;
        for (const t of TETS) {
          const inside = t.filter((c) => cv[c]! < 0);
          const outside = t.filter((c) => cv[c]! >= 0);
          if (inside.length === 0 || outside.length === 0) continue;
          const e = (a: number, b: number) => interp(cp[a]!, cv[a]!, cp[b]!, cv[b]!);
          if (inside.length === 1 || outside.length === 1) {
            const lone = inside.length === 1 ? inside[0]! : outside[0]!;
            const others = inside.length === 1 ? outside : inside;
            pushVertex(e(lone, others[0]!)); pushVertex(e(lone, others[1]!)); pushVertex(e(lone, others[2]!));
          } else {
            const [a, b] = inside as [number, number];
            const [c, d] = outside as [number, number];
            const p1 = e(a, c), p2 = e(a, d), p3 = e(b, d), p4 = e(b, c);
            pushVertex(p1); pushVertex(p2); pushVertex(p3);
            pushVertex(p1); pushVertex(p3); pushVertex(p4);
          }
        }
      }
  return { positions: Float32Array.from(pos), normals: Float32Array.from(nor) };
}
