/* Mốc thời gian của V040: tra theo giờ đọc thật của từng chữ (public/lap-da-day/timeline.json, sinh bằng npm run voice -- V040). */
import data from '../../public/lap-da-day/timeline.json';
import {makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.25) => sm(t, a, f) * (1 - sm(t, b - f, f));
/** Nội suy trơn qua các mốc [t, giá trị] */
export const kf = (keys: [number, number][], t: number) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i];
    const [b, vb] = keys[i + 1];
    if (t < b) return va + (vb - va) * smooth((t - a) / (b - a));
  }
  return keys[keys.length - 1][1];
};

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1: câu hỏi mở đầu
  acid1: W(1, 'Axit'),
  ph1: W(1, 'pH'),
  range1: W(1, 'một'),
  vay: W(1, 'Vậy'),
  why: W(1, 'Vì'),
  engineer: W(1, 'Hôm'),
  six: W(1, '6'),
  // s2: Bản 1, túi cơ
  b1: W(2, 'Bản'),
  wall: W(2, 'Thành'),
  four: W(2, 'bốn'),
  muscle2: W(2, 'cơ', 1),
  three2: W(2, 'ba'),
  obl: W(2, 'chéo'),
  circ: W(2, 'vòng'),
  lon: W(2, 'dọc'),
  squeeze: W(2, 'ép'),
  mix: W(2, 'nhào'),
  // s3: Bản 2, tuyến axit
  b2: W(3, 'Bản'),
  inner3: W(3, 'Mặt'),
  gland: W(3, 'tuyến', 1),
  parietal: W(3, 'Tế'),
  hcl: W(3, 'axit', 1),
  ph3: W(3, 'pH'),
  range3: W(3, 'một'),
  // s4: Bản 3, lớp chắn nhầy
  b3: W(4, 'Bản'),
  surface4: W(4, 'bề'),
  mucus4: W(4, 'chất'),
  cling4: W(4, 'bám'),
  bic4: W(4, 'bicarbonat'),
  shield4: W(4, 'Nhờ'),
  near4: W(4, 'sát', 1),
  neutral4: W(4, 'trung'),
  seven4: W(4, 'bảy'),
  lumen4: W(4, 'lòng'),
  range4: W(4, 'một'),
  // s5: Bản 4, mối nối kín
  b4: W(5, 'Bản'),
  join5: W(5, 'nối', 1),
  tight5: W(5, 'mối', 1),
  acid5: W(5, 'axit'),
  gap5: W(5, 'kẽ'),
  // s6: Bản 5, lớp lót thay mới
  b5: W(6, 'Bản'),
  stem6: W(6, 'mầm'),
  born6: W(6, 'sinh'),
  push6: W(6, 'đẩy'),
  fast6: W(6, 'nhanh'),
  about6: W(6, 'khoảng'),
  days6: W(6, 'ngày'),
  // s7: Bản 6, prostaglandin
  b6: W(7, 'Bản'),
  body7: W(7, 'chính'),
  help7: W(7, 'giúp'),
  mucus7: W(7, 'nhầy'),
  bic7: W(7, 'bicarbonat'),
  blood7: W(7, 'dòng'),
  // s8: xong
  done: W(8, 'Xong'),
  muscle8: W(8, 'cơ'),
  gland8: W(8, 'tuyến'),
  four8: W(8, 'bốn'),
  mucus8: W(8, 'nhầy'),
  tight8: W(8, 'mối'),
  renew8: W(8, 'lót'),
  pg8: W(8, 'prostaglandin'),
  // s9: lá chắn yếu đi
  weaken9: W(9, 'yếu'),
  two9: W(9, 'Hai'),
  hp9: W(9, 'HP'),
  drug9: W(9, 'thuốc'),
  // s10: cơ chế làm yếu
  hp10: W(10, 'HP'),
  reduce10: W(10, 'giảm'),
  drug10: W(10, 'thuốc'),
  block10: W(10, 'chặn'),
  pg10: W(10, 'prostaglandin'),
  weak10: W(10, 'suy'),
  // s11: loét
  weak11: W(11, 'yếu'),
  acid11: W(11, 'axit'),
  hurt11: W(11, 'tổn'),
  ulcer11: W(11, 'vết'),
  stomachW: W(11, 'dạ'),
  duodenum: W(11, 'tá'),
  // s12: đi khám
  see12: W(12, 'khám', 1),
  pain12: W(12, 'đau'),
  indig12: W(12, 'khó'),
  full12: W(12, 'mau'),
  bloat12: W(12, 'đầy'),
  // s13: cấp cứu
  blood13: W(13, 'máu'),
  coffee13: W(13, 'bã'),
  stool13: W(13, 'phân'),
  severe13: W(13, 'dữ'),
  er13: W(13, 'cấp'),
  // s14: hỏi bác sĩ
  doc14: W(14, 'bác'),
  stop14: W(14, 'đừng'),
  // s15: quay lại câu hỏi
  back15: W(15, 'Quay'),
  mucus15: W(15, 'nhầy'),
  tight15: W(15, 'mối'),
  renew15: W(15, 'lót'),
  pg15: W(15, 'prostaglandin'),
  // s16
  fin: S(16),
  follow: W(16, 'Follow'),
  end: E(16),
};
