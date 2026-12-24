/* Mốc thời gian của V041 "Một giọt máu có gì?": tra theo giờ đọc thật của từng chữ (public/mot-giot-mau/timeline.json).
   Từ khoá lớn (tu_khoa) và nhãn khai trong script.json, tra mốc bằng W() như các video 3D khác. */
import data from '../../public/mot-giot-mau/timeline.json';
import spec from '../script.json';
import {makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.25) => sm(t, a, f) * (1 - sm(t, b - f, f));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const TOTAL = timeline.total;

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1: giọt máu rơi, lao vào trong
  gSau: 2.4, // "Nhưng bên trong"
  thanh: W(1, 'thành'),
  bon: W(1, 'bốn'),
  moi: W(1, 'mỗi'),
  // s2
  thu: W(2, 'thu'),
  chui: W(2, 'chui'),
  // s3
  tp1: W(3, 'Thành'),
  hong: W(3, 'hồng'),
  dia: W(3, 'đĩa'),
  lom: W(3, 'lõm'),
  hemo: W(3, 'hemoglobin'),
  loai: W(3, 'loại'),
  viec: W(3, 'Việc'),
  oxy: W(3, 'oxy'),
  tu: W(3, 'từ'),
  phoi: W(3, 'phổi'),
  nuoi: W(3, 'nuôi'),
  // s4
  dong4: W(4, 'đông'),
  gan4: W(4, 'gần'),
  moi4: W(4, 'Mỗi'),
  tram: W(4, '120'),
  tuy: W(4, 'tủy'),
  mm: W(4, 'mới'),
  // s5
  tp2: W(5, 'Thành'),
  bach: W(5, 'bạch'),
  doi: W(5, 'đội'),
  ho: W(5, 'Họ'),
  sau: W(5, '600'),
  bach2: W(5, 'bạch', 1),
  loai5: W(5, 'loại'),
  // s6
  tp3: W(6, 'Thành'),
  tieu: W(6, 'tiểu'),
  that: W(6, 'Thật'),
  manh: W(6, 'mảnh'),
  khi: W(6, 'Khi'),
  keo: W(6, 'kéo'),
  bam: W(6, 'bám'),
  nut: W(6, 'nút'),
  // s7
  hai: W(7, '20'),
  tieu7: W(7, 'tiểu'),
  tuan: W(7, 'tuần'),
  // s8
  tp4: W(8, 'Thành'),
  huyet: W(8, 'huyết'),
  nuoc: W(8, 'nước'),
  hon: W(8, 'Hơn'),
  hon2: W(8, 'hỗn'),
  nuoc2: W(8, 'nước,'),
  muoi: W(8, 'muối'),
  duong: W(8, 'đường'),
  mo: W(8, 'mỡ'),
  protein: W(8, 'protein'),
  cho: W(8, 'chở'),
  te: W(8, 'tế'),
  chat: W(8, 'chất'),
  kt: W(8, 'kháng'),
  thai: W(8, 'thải'),
  khap: W(8, 'khắp'),
  // s9
  ghep: W(9, 'Ghép'),
  p55: W(9, '55%'),
  p44: W(9, '44%'),
  hc9: W(9, 'hồng'),
  bc9: W(9, 'bạch'),
  p1: W(9, '1%'),
  // s10
  bacsi: W(10, 'Bác'),
  xet: W(10, 'xét'),
  cong: W(10, 'công'),
  ket: W(10, 'Kết'),
  lech: W(10, 'lệch'),
  hoi: W(10, 'hỏi'),
  con: W(10, 'Còn'),
  met: W(10, 'mệt'),
  da: W(10, 'da'),
  chong: W(10, 'chóng'),
  di: W(10, 'đi'),
  // s11
  mot11: W(11, 'Một'),
  bon11: W(11, 'bốn'),
  khong: W(11, 'không'),
  follow: W(11, 'Follow'),
  nhe: W(11, 'nhé'),
};

/** Từ khoá lớn từ script.json: [{t, text, canh}] theo thứ tự thời gian; `canh` = số cảnh (từ 1) */
export const TU_KHOA = (spec.scenes as {tu_khoa?: {at: string; text: string}[]}[])
  .flatMap((s, i) => (s.tu_khoa ?? []).map((k) => ({t: W(i + 1, k.at), text: k.text, canh: i + 1})))
  .sort((a, b) => a.t - b.t);

/* ---------- thế giới 3D đang hiện theo thời gian (mỗi lúc chỉ dựng một thế giới) ---------- */
export type TheGioi = 'giot' | 'mach' | 'tuy' | 'rach' | 'so-sanh' | 'huyet-tuong' | 'ong-nghiem' | 'xet-nghiem' | 'ghep';
/** Các lần chuyển thế giới: [t bắt đầu, thế giới]; mỗi lần chuyển có lớp lóe 2D che chỗ nối */
export const T_TUY = E(4) - 2.4;
export const CUTS: [number, TheGioi][] = [
  [0, 'giot'],
  [S(2) - 0.1, 'mach'],
  [T_TUY, 'tuy'],
  [S(5) - 0.1, 'mach'],
  [S(6) - 0.1, 'rach'],
  [S(7) - 0.1, 'so-sanh'],
  [S(8) - 0.1, 'huyet-tuong'],
  [S(9) - 0.1, 'ong-nghiem'],
  [S(10) - 0.1, 'xet-nghiem'],
  [S(11) - 0.1, 'ghep'],
];
export const theGioiAt = (t: number): TheGioi => {
  let w: TheGioi = CUTS[0][1];
  for (const [t0, g] of CUTS) if (t >= t0) w = g;
  return w;
};
