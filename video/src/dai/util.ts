/* Hàm toán nhỏ dùng chung cho phần video dài khổ ngang. Chép từ videogeneralknowledge/src/lib/util.ts (chỉ phần cần dùng). */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export type Ease = 'linear' | 'in' | 'out' | 'inOut';
export const applyEase = (kind: Ease, t: number) => {
  const x = clamp01(t);
  if (kind === 'in') return x * x;
  if (kind === 'out') return 1 - (1 - x) * (1 - x);
  if (kind === 'inOut') return x * x * (3 - 2 * x);
  return x;
};
