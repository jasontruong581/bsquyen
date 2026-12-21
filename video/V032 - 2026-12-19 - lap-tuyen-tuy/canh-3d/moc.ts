/* Mốc thời gian của V032: tra theo giờ đọc thật của từng chữ (public/lap-tuyen-tuy/timeline.json, sinh bằng npm run voice -- V032). */
import data from '../../public/lap-tuyen-tuy/timeline.json';
import {makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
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
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.25) => sm(t, a, f) * (1 - sm(t, b - f, f));

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1: mở đầu
  sugar: W(1, 'máu'),
  ask: W(1, 'Ai'),
  organ: W(1, 'Một'),
  behind: W(1, 'dạ'),
  design: W(1, 'Hôm'),
  seven: W(1, '7'),
  // s2: Bản 1, thân tuỵ
  b1: W(2, 'Bản'),
  body: W(2, 'thân'),
  fish: W(2, 'Hình'),
  cm15: W(2, '15'),
  behindStomach: W(2, 'sau'),
  stomach: W(2, 'dạ'),
  spine: W(2, 'cột'),
  // s3: đầu và đuôi tuỵ
  head: W(3, 'Đầu'),
  duodenum: W(3, 'tá'),
  tail: W(3, 'Đuôi'),
  spleen: W(3, 'lách'),
  // s4: Bản 2, ống tuỵ
  b2: W(4, 'Bản'),
  duct: W(4, 'ống', 1),
  bile: W(4, 'mật'),
  both: W(4, 'cả'),
  pour: W(4, 'đổ'),
  digest: W(4, 'tiêu'),
  // s5: Bản 3, men tiêu hoá
  b3: W(5, 'Bản'),
  perDay: W(5, 'Mỗi'),
  n1: W(5, '1'),
  n4: W(5, '4'),
  liters: W(5, 'lít'),
  enzyme: W(5, 'Men', 2),
  cut: W(5, 'cắt'),
  carb: W(5, 'bột'),
  fat: W(5, 'béo'),
  protein: W(5, 'đạm'),
  // s6: Bản 4, tiểu đảo
  b4: W(6, 'Bản'),
  scatter: W(6, 'Rải'),
  million: W(6, 'triệu'),
  cluster: W(6, 'cụm'),
  hormone: W(6, 'hoóc'),
  // s7: Bản 5, tế bào beta
  b5: W(7, 'Bản'),
  beta: W(7, 'Tế', 1),
  makeInsulin: W(7, 'insulin'),
  meal: W(7, 'Ăn'),
  toBlood: W(7, 'vào'),
  rise: W(7, 'tăng'),
  signal: W(7, 'báo'),
  // s8: chìa khoá
  key: W(8, 'chìa'),
  open: W(8, 'mở'),
  door: W(8, 'cửa'),
  glucoseIn: W(8, 'chui'),
  energy: W(8, 'năng'),
  // s9: Bản 6, tế bào an-pha
  b6: W(9, 'Bản'),
  low: W(9, 'xuống'),
  makeGlucagon: W(9, 'glucagon'),
  tellLiver: W(9, 'nhắn'),
  store: W(9, 'dự'),
  use: W(9, 'dùng'),
  // s10: Bản 7, vòng điều hoà
  b7: W(10, 'Bản'),
  loop: W(10, 'vòng'),
  insDown: W(10, 'hạ'),
  glucUp: W(10, 'nâng'),
  balance: W(10, 'cân'),
  keep: W(10, 'giữ'),
  range: W(10, 'ngưỡng'),
  // s11: xong
  done: W(11, 'Xong'),
  enzymeDone: W(11, 'Men'),
  steady: W(11, 'ổn'),
  // s12: bạn có biết, 1 triệu tiểu đảo, 1 gam
  know: W(12, 'Bạn'),
  m1: W(12, '1', 0),
  gram: W(12, 'nặng'),
  pct1: W(12, '1', 2),
  pct2: W(12, '2'),
  rest: W(12, 'Phần'),
  // s13: không triệu chứng
  noSym: W(13, 'không'),
  bloodTest: W(13, 'xét'),
  // s14: dấu hiệu
  urine: W(14, 'tiểu'),
  thirst: W(14, 'khát'),
  hungry: W(14, 'đói'),
  blur: W(14, 'nhìn'),
  tired: W(14, 'mệt'),
  sore: W(14, 'vết'),
  infect: W(14, 'nhiễm'),
  doctor: W(14, 'bác'),
  // s15: ai nên hỏi bác sĩ
  age35: W(15, '35'),
  over: W(15, 'thừa'),
  risk: W(15, 'yếu'),
  askDoc: W(15, 'hỏi'),
  retest: W(15, 'Kết'),
  y3: W(15, '3', 1),
  // s16
  fin: S(16),
  follow: W(16, 'Follow'),
  end: E(16),
};
