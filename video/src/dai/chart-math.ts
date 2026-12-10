import {applyEase, clamp01} from './util';

/**
 * Tính toán thuần cho thẻ số liệu, mốc năm và đồ thị đơn giản. Chép từ videogeneralknowledge/src/flat/chart-math.ts
 * (bỏ phần bánh, mặt số, lưới ô, điểm cắt hai đường vì video bệnh chưa dùng). Chỉ phụ thuộc giây `t` và tham số, không React, không Remotion.
 */

/** Số đi từ 0 tới `value` trong `dur` giây từ `at` (giảm tốc cuối); trước `at` là 0, sau `at + dur` là đúng `value`. */
export const countUp = (t: number, at: number, dur: number, value: number): number => value * applyEase('out', clamp01((t - at) / Math.max(1e-6, dur)));

/** Số viết kiểu Việt: dấu chấm ngăn nghìn, dấu phẩy thập phân ("7.000", "1,5"). */
export const formatVi = (n: number, decimals = 0): string => {
  const fixed = Math.abs(n).toFixed(decimals);
  const [int, dec] = fixed.split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${n < 0 ? '-' : ''}${grouped}${dec ? ',' + dec : ''}`;
};

/** Hoành độ (px) của năm `year` trên dải từ `from` tới `to` rộng `w` bắt đầu ở `x0` (tuyến tính; năm ngoài khoảng bị kẹp). */
export const yearX = (year: number, from: number, to: number, x0: number, w: number): number => x0 + w * clamp01((year - from) / (to - from || 1));

/** Các năm chia vạch: bội của `step` nằm trong [from, to] (gồm cả hai đầu nếu trùng bội). */
export const tickYears = (from: number, to: number, step: number): number[] => {
  const out: number[] = [];
  for (let y = Math.ceil(from / step) * step; y <= to + 1e-9; y += step) out.push(y);
  return out;
};

/** Giá trị y (0..1) của đường lấy mẫu đều `ys` tại hoành độ `u` 0..1 (nội suy tuyến tính giữa hai mẫu kề). */
export const sampleSeries = (ys: number[], u: number): number => {
  if (ys.length === 1) return ys[0];
  const p = clamp01(u) * (ys.length - 1);
  const i = Math.min(ys.length - 2, Math.floor(p));
  return ys[i] + (ys[i + 1] - ys[i]) * (p - i);
};

/** Điểm (px) của đường `ys` trên khung (0, 0)–(w, h): y = 1 là đỉnh khung, y = 0 là đáy; `n` điểm đều theo hoành độ, chỉ tới phần `upTo` 0..1 của đường. */
export const seriesPoints = (ys: number[], w: number, h: number, upTo = 1, n = 48): [number, number][] => {
  const out: [number, number][] = [];
  const last = clamp01(upTo);
  const m = Math.max(1, Math.ceil(n * last));
  for (let i = 0; i <= m; i++) {
    const u = (i / m) * last;
    out.push([u * w, h - sampleSeries(ys, u) * h]);
  }
  return out;
};
