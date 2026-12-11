/* Toán thuần cho "bàn giấy" (thế giới 2D nét mực của video dài): vòng khoanh vẽ tay, chữ viết tay hiện dần, tờ lịch bay, đường biểu đồ vẽ tay,
   tỉ lệ vật còn trong khung (cho dòng ghi công ảnh). Không React, có test. Toạ độ thế giới tính bằng px ở độ phóng 1 trên khung 1920x1080. */
import {W, H, toScreen, type Cam, type Pt} from '../the-gioi/the-gioi-math';

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => {
  const k = clamp01(p);
  return k * k * (3 - 2 * k);
};
/** Tiến độ tuyến tính 0..1 từ mốc a, kéo dài d giây */
export const tien = (t: number, a: number, d: number) => clamp01((t - a) / Math.max(1e-9, d));
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const muot = (t: number, a: number, d: number) => smooth(tien(t, a, d));
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const cua = (t: number, a: number, b: number, f = 0.3) => muot(t, a, f) * (1 - muot(t, b - f, f));

/** Số giả ngẫu nhiên có hạt giống (mulberry32), ra lặp lại được từ khung này sang khung khác */
export const ngauNhien = (seed: number) => {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/* ---------- vòng khoanh bằng bút ---------- */
const VONG_BUOC = 84;
const VONG_QUAY = 1.12; // vòng nhiều hơn một lượt một chút: đầu bút đè lên nét đầu

/** Điểm thứ p (0..1) trên vòng khoanh tay: ô-van lệch nhẹ, bán kính gợn theo hạt giống, xoắn ra ngoài dần để nét cuối vượt khỏi nét đầu */
export const diemVong = (cx: number, cy: number, rx: number, ry: number, seed: number, p: number): Pt => {
  const r = ngauNhien(seed * 977 + 13);
  const ph1 = r() * 6.28;
  const ph2 = r() * 6.28;
  const a0 = -2.2 + r() * 0.5; // điểm bắt đầu ở phía trên-trái
  const th = a0 + p * VONG_QUAY * 2 * Math.PI;
  const k = 1 + 0.035 * Math.sin(2 * th + ph1) + 0.025 * Math.sin(3 * th + ph2) + 0.075 * p;
  return {x: cx + rx * k * Math.cos(th), y: cy + ry * k * Math.sin(th)};
};

/** Đường d của vòng khoanh (một nét liền, vẽ dần bằng strokeDasharray với pathLength=1) */
export const vongMuc = (cx: number, cy: number, rx: number, ry: number, seed = 1): string => {
  const pts = Array.from({length: VONG_BUOC + 1}, (_, i) => diemVong(cx, cy, rx, ry, seed, i / VONG_BUOC));
  return pts.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
};

/* ---------- chữ viết tay hiện dần ---------- */
/** Độ hiện (0..1) của ký tự thứ i trong chuỗi n ký tự khi cả dòng đã viết xong p (0..1): ký tự đi lần lượt, mỗi ký tự mờ vào trong khoảng 1 ký tự */
export const docKyTu = (p: number, n: number, i: number) => clamp01(p * (n + 1) - i);

/** Độ lệch dọc (px) và nghiêng (độ) của ký tự thứ i: rung nhẹ theo hạt giống để nét chữ không đều tăm tắp */
export const rungKyTu = (i: number, seed = 0) => {
  const r = ngauNhien(seed * 131 + i * 7919 + 5);
  return {dy: (r() - 0.5) * 3.4, rot: (r() - 0.5) * 4.2};
};

/** Thời lượng viết một dòng (giây): tỉ lệ số ký tự, kẹp trong [tối thiểu, tối đa] */
export const thoiGianViet = (soKyTu: number, moiKyTu = 0.055, toiThieu = 0.5, toiDa = 1.5) => Math.max(toiThieu, Math.min(toiDa, soKyTu * moiKyTu));

/* ---------- vật còn trong khung hình không ---------- */
/** Tỉ lệ diện tích hình chữ nhật (toạ độ lớp f, trục thẳng) nằm trong khung 1920x1080: 0 = ngoài hẳn, 1 = trong hẳn */
export const tiLeTrongKhung = (rect: {x0: number; y0: number; x1: number; y1: number}, cam: Cam, f: number, home: Pt) => {
  const a = toScreen({x: rect.x0, y: rect.y0}, cam, f, home);
  const b = toScreen({x: rect.x1, y: rect.y1}, cam, f, home);
  const ix = Math.max(0, Math.min(b.x, W) - Math.max(a.x, 0));
  const iy = Math.max(0, Math.min(b.y, H) - Math.max(a.y, 0));
  const dien = Math.max(1e-9, (b.x - a.x) * (b.y - a.y));
  return clamp01((ix * iy) / dien);
};

/* ---------- tờ lịch xé bay ngang ---------- */
export type TuiLich = {x: number; y: number; goc: number; co: number; mo: number};
/**
 * Tờ lịch thứ k (0..n-1) bị xé rồi bay ngang tiền cảnh. Toạ độ tính trên màn hình, (0,0) là chỗ tờ lịch rời khỏi cuốn lịch.
 * u = tiến độ bay 0..1 (đã trừ độ trễ xé của tờ k). Bay lên rồi vượt sang phải, xoay và to dần (lại gần máy quay), mờ ở cuối.
 */
export const toLichBay = (k: number, n: number, u: number): TuiLich => {
  const r = ngauNhien(k * 4217 + 91);
  const huong = 0.85 + 0.3 * r(); // lệch tốc độ giữa các tờ
  const cao = 160 + 190 * r();
  const e = u * u * (3 - 2 * u * 0.85); // tăng tốc dần
  const doiHuong = k % 2 ? 1 : -1;
  return {
    x: 120 * u + 1500 * huong * Math.pow(u, 1.25),
    y: -cao * Math.sin(Math.PI * Math.min(1, u * 0.9)) + 140 * u * u - 40 * (n - k) * 0.02 * u,
    goc: doiHuong * (20 + 130 * u + 25 * r()),
    co: 1 + 0.55 * e,
    mo: 1 - clamp01((u - 0.78) / 0.22),
  };
};

/* ---------- đường đường huyết vẽ tay (hình minh hoạ, không có số đo) ---------- */
/**
 * Đường cong minh hoạ trên miền u 0..1, trả 0 (cao) → 1 (thấp): cao đều, hạ nhẹ quanh mốc a, giữ, rồi rơi vào vùng bình thường quanh mốc b.
 * Không có trục số: chỉ để kể "hạ nhẹ" rồi "về mức bình thường".
 */
export const duongHuyet = (u: number, mocHaNhe = 0.4, mocRoi = 0.64) => {
  const nhe = 0.12 * smooth((u - mocHaNhe) / 0.13);
  const roi = 0.8 * smooth((u - mocRoi) / 0.14);
  const rung = 0.012 * Math.sin(u * 37) * (1 - smooth((u - mocRoi) / 0.2)) + 0.006 * Math.sin(u * 61) * smooth((u - 0.74) / 0.1);
  return Math.max(0, Math.min(1, 0.06 + nhe + roi + rung));
};

/* ---------- nhãn viết tay ---------- */
/** Số nhãn viết tay nhiều nhất hiện cùng lúc (đóng trước mở khi trùng giờ) */
export const nhanChongToiDa = (ks: {tu: number; den: number}[]) => {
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
