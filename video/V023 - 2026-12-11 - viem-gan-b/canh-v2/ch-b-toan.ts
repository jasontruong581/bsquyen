/* Toán thuần của khe B (không React, có test ch-b-toan.test.ts): lò xo nảy, nội suy, độ hiện theo khoảng, số nhãn cùng lúc, vị trí điểm trên đoạn dọc đường. */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => {
  const k = clamp01(p);
  return k * k * (3 - 2 * k);
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** Tiến độ tuyến tính 0..1 từ mốc a, kéo dài d giây */
export const tien = (t: number, a: number, d: number) => clamp01((t - a) / Math.max(1e-9, d));
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const muot = (t: number, a: number, d: number) => smooth(tien(t, a, d));
/** Bước lò xo: 0 tại dt = 0, vọt nhẹ quá 1 rồi về 1 (vật nảy vào) */
export const nay = (dt: number, tat = 7, tanSo = 11) => (dt <= 0 ? 0 : 1 - Math.exp(-tat * dt) * Math.cos(tanSo * dt));
/** Hiện rồi ẩn: 1 trong [a, b], mờ vào/ra mỗi bên d giây */
export const hienAn = (t: number, a: number, b: number, d = 0.3) => muot(t, a, d) * (1 - muot(t, b - d, d));
/** Giảm tốc cuối (ease-out bậc ba) */
export const dung = (p: number) => 1 - Math.pow(1 - clamp01(p), 3);

/** Số nhãn nhiều nhất hiện cùng lúc (đóng trước mở khi trùng giờ) */
export const nhanToiDa = (ks: {tu: number; den: number}[]) => {
  const ev = ks.flatMap((k) => [
    {t: k.tu, d: 1},
    {t: k.den, d: -1},
  ]);
  ev.sort((a, b) => a.t - b.t || a.d - b.d);
  let cur = 0;
  let max = 0;
  for (const e of ev) {
    cur += e.d;
    max = Math.max(max, cur);
  }
  return max;
};

/** Rơi xuống: lệch y so với chỗ đặt (âm = phía trên), 0 khi đã chạm; rơi nhanh dần trong `dur` giây trước `tRoi` */
export const lechRoi = (t: number, tRoi: number, dur = 0.5, cao = 600) => {
  const u = clamp01((t - (tRoi - dur)) / dur);
  return -cao * (1 - u * u);
};
