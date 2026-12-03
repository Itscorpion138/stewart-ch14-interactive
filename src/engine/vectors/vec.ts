/** Minimal immutable vector helpers (plain tuples) used by the numerical layer. */
export type Vec2 = readonly [number, number];
export type Vec3 = readonly [number, number, number];

export const dot2 = (a: Vec2, b: Vec2): number => a[0] * b[0] + a[1] * b[1];
export const norm2 = (a: Vec2): number => Math.hypot(a[0], a[1]);
export const scale2 = (a: Vec2, s: number): Vec2 => [a[0] * s, a[1] * s];
export const unit2 = (a: Vec2): Vec2 => {
  const n = norm2(a);
  if (n === 0) throw new Error('Cannot normalize the zero vector: it has no direction');
  return [a[0] / n, a[1] / n];
};
export const fromAngle = (theta: number): Vec2 => [Math.cos(theta), Math.sin(theta)];
/** Angle in [0, 2π) of a nonzero vector. */
export const angleOf = (a: Vec2): number => {
  const t = Math.atan2(a[1], a[0]);
  return t < 0 ? t + 2 * Math.PI : t;
};

export const dot3 = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross3 = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const norm3 = (a: Vec3): number => Math.hypot(a[0], a[1], a[2]);
export const unit3 = (a: Vec3): Vec3 => {
  const n = norm3(a);
  if (n === 0) throw new Error('Cannot normalize the zero vector');
  return [a[0] / n, a[1] / n, a[2] / n];
};
