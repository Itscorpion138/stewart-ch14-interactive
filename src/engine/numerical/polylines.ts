/**
 * Join marching-squares segments into ordered polylines by matching shared endpoints.
 * Endpoints are matched after rounding to a quantum much smaller than a grid cell, because the
 * same edge crossing is computed (identically) by both cells that share the edge.
 */
export function chainSegments(segs: readonly number[], quantum = 1e-9): [number, number][][] {
  const key = (x: number, y: number) => `${Math.round(x / quantum)},${Math.round(y / quantum)}`;
  const n = segs.length / 4;
  const adj = new Map<string, number[]>();
  for (let s = 0; s < n; s++) {
    for (const e of [0, 1]) {
      const k = key(segs[4 * s + 2 * e]!, segs[4 * s + 2 * e + 1]!);
      const list = adj.get(k);
      if (list) list.push(s); else adj.set(k, [s]);
    }
  }
  const used = new Uint8Array(n);
  const lines: [number, number][][] = [];
  const pt = (s: number, e: number): [number, number] => [segs[4 * s + 2 * e]!, segs[4 * s + 2 * e + 1]!];
  const extend = (line: [number, number][], atEnd: boolean) => {
    for (;;) {
      const tip = atEnd ? line[line.length - 1]! : line[0]!;
      const cand = (adj.get(key(tip[0], tip[1])) ?? []).find((s) => !used[s]);
      if (cand === undefined) return;
      used[cand] = 1;
      const a = pt(cand, 0), b = pt(cand, 1);
      const sameAsA = key(a[0], a[1]) === key(tip[0], tip[1]);
      const next = sameAsA ? b : a;
      if (atEnd) line.push(next); else line.unshift(next);
    }
  };
  for (let s = 0; s < n; s++) {
    if (used[s]) continue;
    used[s] = 1;
    const line: [number, number][] = [pt(s, 0), pt(s, 1)];
    extend(line, true);
    extend(line, false);
    lines.push(line);
  }
  return lines;
}
