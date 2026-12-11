/* Toán thuần của khe B: bàn cân trong phòng khám (Chương 4), lò xo, nhảy theo parabol, nhãn cùng lúc. Không React, có test (ch-b-can.test.ts).
   Quy ước: góc cân dương = đĩa trái chìm xuống (nhiều quả cân hơn ở bên trái). Toạ độ cục bộ của bàn cân: gốc ở trục xoay, y xuống dưới. */
import type {Pt} from '../../src/dai/the-gioi';

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => {
  const k = clamp01(p);
  return k * k * (3 - 2 * k);
};
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const muot = (t: number, a: number, d: number) => smooth((t - a) / Math.max(1e-9, d));
export const tien = (t: number, a: number, d: number) => clamp01((t - a) / Math.max(1e-9, d));

/** Bước lò xo: 0 tại dt = 0, vọt nhẹ quá 1 rồi về 1 (đĩa cân lắc rồi đứng, vật nảy vào) */
export const nay = (dt: number, tat = 6, tanSo = 10) => (dt <= 0 ? 0 : 1 - Math.exp(-tat * dt) * Math.cos(tanSo * dt));

/** Rơi xuống: lệch y so với chỗ đặt (âm = phía trên), 0 khi đã chạm; rơi nhanh dần trong `dur` giây trước `tRoi`, bắt đầu từ `cao` px phía trên */
export const lechRoi = (t: number, tRoi: number, dur = 0.5, cao = 900) => {
  const u = clamp01((t - (tRoi - dur)) / dur);
  return -cao * (1 - u * u);
};
/** Quả cân chưa tới lúc xuất hiện (còn ở rất xa phía trên) thì không vẽ */
export const daRoi = (t: number, tRoi: number, dur = 0.5) => t >= tRoi - dur;

/** Quả cân đã đặt lên đĩa trái: lúc chạm và mức nghiêng nó thêm (độ) */
export type QuaCan = {tRoi: number; goc: number};
/** Góc nghiêng của bàn cân tại t (độ): mỗi quả cân thêm `goc` theo lò xo từ lúc chạm */
export const gocCan = (t: number, qua: QuaCan[]) => qua.reduce((s, q) => s + q.goc * nay(t - q.tRoi), 0);

export const DAI_CAN = 360; // nửa chiều dài đòn cân
export const DAY_TREO = 230; // dây treo từ đầu đòn xuống tâm miệng đĩa
/** Vị trí hai đầu đòn và hai tâm miệng đĩa (đĩa luôn nằm ngang) ứng với góc nghiêng (độ) */
export const hinhCan = (gocDo: number) => {
  const r = (gocDo * Math.PI) / 180;
  const trai: Pt = {x: -DAI_CAN * Math.cos(r), y: DAI_CAN * Math.sin(r)};
  const phai: Pt = {x: DAI_CAN * Math.cos(r), y: -DAI_CAN * Math.sin(r)};
  return {trai, phai, diaTrai: {x: trai.x, y: trai.y + DAY_TREO}, diaPhai: {x: phai.x, y: phai.y + DAY_TREO}};
};

/** Nhảy theo parabol từ a tới b trong [t0, t1], đỉnh cao thêm h px; ngoài khoảng thì đứng ở đầu/cuối */
export const nhay = (t: number, t0: number, t1: number, a: Pt, b: Pt, h: number): Pt => {
  const u = clamp01((t - t0) / Math.max(1e-9, t1 - t0));
  const e = smooth(u);
  return {x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e - 4 * h * u * (1 - u)};
};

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

/** Độ tối của "giấy sẫm lại" (0..1): lên dần trong [a0, a1], giữ, hạ dần trong [b0, b1] (giây) */
export const doToi = (t: number, a0: number, a1: number, b0: number, b1: number) => smooth((t - a0) / (a1 - a0)) * (1 - smooth((t - b0) / (b1 - b0)));
