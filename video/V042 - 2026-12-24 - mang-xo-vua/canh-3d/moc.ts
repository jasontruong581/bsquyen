/* Mốc thời gian của V042 "Mỡ máu đóng mảng trong mạch như thế nào?": tra theo giờ đọc thật của từng chữ (public/mang-xo-vua/timeline.json).
   Từ khoá lớn (tu_khoa) và nhãn khai trong script.json, tra mốc bằng W() như các video 3D khác. */
import data from '../../public/mang-xo-vua/timeline.json';
import spec from '../script.json';
import {makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const TOTAL = timeline.total;

export const T = {
  // s1, s2
  thanh1: W(1, 'thành'),
  chuyen: W(1, 'chuyện'),
  chui: W(2, 'chui'),
  // s3 Bước 1
  ldl: W(3, 'LDL'),
  xe: W(3, 'xe'),
  chol: W(3, 'cholesterol'),
  ldl2: W(3, 'LDL', 1),
  nhieu: W(3, 'nhiều'),
  xau: W(3, 'xấu'),
  // s4 Bước 2
  thanh4: W(4, 'thành'),
  ton: W(4, 'tổn'),
  huyet: W(4, 'huyết'),
  duong: W(4, 'đường'),
  cho: W(4, 'Chỗ'),
  bam: W(4, 'bám'),
  // s5 Bước 3
  ldl5: W(5, 'LDL'),
  lot: W(5, 'lọt'),
  lop: W(5, 'lớp'),
  giu: W(5, 'giữ'),
  bien: W(5, 'biến'),
  keo: W(5, 'kéo'),
  bach: W(5, 'bạch'),
  // s6
  nuot: W(6, 'nuốt'),
  phinh: W(6, 'phình'),
  vien: W(6, 'viên'),
  te: W(6, 'tế'),
  // s7 Bước 4
  chol7: W(7, 'cholesterol'),
  te7: W(7, 'tế'),
  dong7: W(7, 'đống'),
  mang7: W(7, 'mảng'),
  vo: W(7, 'vỏ'),
  // s8
  to8: W(8, 'to'),
  long8: W(8, 'lòng'),
  hep: W(8, 'hẹp'),
  oxy: W(8, 'oxy'),
  it: W(8, 'ít'),
  cham8: W(8, 'chậm'),
  tuoi: W(8, 'tuổi'),
  // s9 (trầm)
  nut: W(9, 'nứt'),
  tieucau: W(9, 'tiểu'),
  va: W(9, 'vá'),
  cuc: W(9, 'cục'),
  chan: W(9, 'chặn'),
  nhoi: W(9, 'nhồi'),
  dotquy: W(9, 'đột'),
  // s10
  ngan: W(10, 'ngăn'),
  an: W(10, 'Ăn'),
  rau: W(10, 'rau'),
  trai: W(10, 'trái'),
  ngu: W(10, 'ngũ'),
  van: W(10, 'vận'),
  can: W(10, 'cân'),
  bo: W(10, 'bỏ'),
  // s11
  xet: W(11, 'xét'),
  bacsi: W(11, 'bác'),
  thuoc: W(11, 'thuốc'),
  // s12
  dau: W(12, 'Đau'),
  kho: W(12, 'khó'),
  meo: W(12, 'méo'),
  yeu: W(12, 'yếu'),
  noi: W(12, 'nói'),
  goi: W(12, '115'),
  // s13
  follow: W(13, 'Follow'),
};

/** Từ khoá lớn từ script.json: [{t, text, canh}] theo thứ tự thời gian */
export const TU_KHOA = (spec.scenes as {tu_khoa?: {at: string; text: string}[]}[])
  .flatMap((s, i) => (s.tu_khoa ?? []).map((k) => ({t: W(i + 1, k.at), text: k.text, canh: i + 1})))
  .sort((a, b) => a.t - b.t);

/* ---------- hai thế giới: mạch (s1-s10, s12, s13) và giá ống nghiệm (s11) ---------- */
export type TheGioi = 'mach' | 'xet';
/** Các lần chuyển cảnh: [t bắt đầu, thế giới]; mỗi lần có lớp lóe ngắn che chỗ nối (kể cả đổi trạng thái s9 → s10) */
export const CUTS: [number, TheGioi][] = [
  [0, 'mach'],
  [S(10) - 0.1, 'mach'],
  [S(11) - 0.1, 'xet'],
  [S(12) - 0.1, 'mach'],
  [S(13) - 0.1, 'mach'],
];
export const theGioiAt = (t: number): TheGioi => {
  let w: TheGioi = CUTS[0][1];
  for (const [t0, g] of CUTS) if (t >= t0) w = g;
  return w;
};

/* ---------- trạng thái của động mạch theo thời gian (hàm thuần của t) ---------- */
export const T_CAP = T.vo - 0.5; // lớp vỏ xơ bắt đầu hiện
export const T_RACH = T.nut + 0.1; // vỏ nứt
export type TrangThai = {
  /** Mảng bên trái và bên phải: 0 = chưa có, 1 = to hết cỡ */
  gL: number;
  gR: number;
  /** Cục máu đông 0..1 */
  clot: number;
  /** Độ tổn thương lớp lót 0..1 */
  ton: number;
  /** Vỏ xơ hiện 0..1 */
  vo: number;
  /** Lỗ nứt trên vỏ (bán kính) */
  lo: number;
  /** Hệ số tốc độ dòng máu */
  dong: number;
};
export const trangThai = (t: number): TrangThai => {
  if (t >= S(13) - 0.1) return {gL: 0.08, gR: 0, clot: 0, ton: 0, vo: 1, lo: 0, dong: 1};
  if (t >= S(12) - 0.1) return {gL: 0.95, gR: 0.8, clot: 1, ton: 0, vo: 1, lo: 1.6, dong: 0.18};
  if (t >= S(10) - 0.1) return {gL: 0.12, gR: 0.04, clot: 0, ton: 0, vo: 1, lo: 0, dong: 1};
  const gL = 0.42 * Math.pow(sm(t, S(7) + 0.2, 4.2), 0.65) + 0.58 * sm(t, T.long8 - 0.4, 5.6);
  const gR = 0.8 * sm(t, T.hep - 0.2, 5.6);
  const clot = sm(t, T.cuc - 0.1, 3.2);
  return {
    gL,
    gR,
    clot,
    ton: sm(t, T.ton - 0.4, 2.6),
    vo: sm(t, T_CAP, 1.1),
    lo: 1.7 * sm(t, T_RACH, 0.9),
    dong: 1 - 0.85 * sm(t, T.cuc + 0.1, 2.8),
  };
};
