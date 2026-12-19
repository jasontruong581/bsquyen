/* Mốc thời gian của V033: tra theo giờ đọc thật của từng chữ (public/lap-ban-tay/timeline.json, sinh bằng npm run voice -- V033). */
import data from '../../public/lap-ban-tay/timeline.json';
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
  // s1: thử ngay, mở đầu
  try: W(1, 'Thử'),
  up: W(1, 'Úp'),
  fold: W(1, 'gập'),
  lift: W(1, 'nhấc'),
  hard: W(1, 'Khó'),
  design: W(1, 'Hôm'),
  seven: W(1, '7'),
  // s2: Bản 1, cổ tay
  b1: W(2, 'Bản'),
  wrist: W(2, 'cổ'),
  eight: W(2, 'Tám'),
  rows: W(2, 'hai'),
  base: W(2, 'nền'),
  // s3: Bản 2, xương bàn tay
  b2: W(3, 'Bản'),
  five: W(3, 'Năm'),
  shape: W(3, 'hình'),
  // s4: Bản 3, xương ngón
  b3: W(4, 'Bản'),
  n14w: W(4, 'Mười'),
  thumb2: W(4, 'riêng'),
  // s5: Bản 4, ngón cái đối diện
  b4: W(5, 'Bản'),
  cmc: W(5, 'Khớp'),
  swivel: W(5, 'xoay'),
  touch: W(5, 'chạm'),
  grip: W(5, 'cầm'),
  // s6: Bản 5, gân gấp
  b5: W(6, 'Bản'),
  cable: W(6, 'dây'),
  curl: W(6, 'co'),
  cross: W(6, 'chạy'),
  // s7: Bản 6, gân duỗi
  b6: W(7, 'Bản'),
  straight: W(7, 'thẳng'),
  common: W(7, 'Một'),
  four: W(7, 'bốn'),
  index7: W(7, 'trỏ'),
  little7: W(7, 'út'),
  // s8: cơ duỗi riêng
  index8: W(8, 'trỏ'),
  little8: W(8, 'út'),
  ring8: W(8, 'áp'),
  // s9: dải nối
  between: W(9, 'Giữa'),
  bands: W(9, 'dải'),
  hard9: W(9, 'khó'),
  // s10: Bản 7, ống cổ tay
  b7: W(10, 'Bản'),
  tunnel: W(10, 'ống'),
  nerve: W(10, 'Dây'),
  thumb10: W(10, 'cái'),
  index10: W(10, 'trỏ'),
  middle10: W(10, 'giữa', 1),
  half: W(10, 'nửa'),
  // s11: xong
  done: W(11, 'Xong'),
  pCarpal: W(11, 'Xương', 0),
  pMeta: W(11, 'xương', 1),
  pFinger: W(11, 'xương', 2),
  pFlex: W(11, 'gấp'),
  pExt: W(11, 'duỗi'),
  pNerve: W(11, 'dây'),
  // s12: quay lại trò ban đầu
  back: W(12, 'Quay'),
  noOwn: W(12, 'không'),
  joined: W(12, 'nối'),
  when: W(12, 'Khi'),
  pulled: W(12, 'níu'),
  hardLift: W(12, 'khó'),
  notWeak: W(12, 'Đó'),
  // s13: 27 xương
  know: W(13, 'biết'),
  n27: W(13, '27'),
  n8: W(13, '8'),
  n5: W(13, '5'),
  n14: W(13, '14'),
  // s14: cơ ở cẳng tay
  most: W(14, 'phần'),
  forearm: W(14, 'cẳng'),
  notHand: W(14, 'không'),
  pull: W(14, 'kéo'),
  // s15: đi khám
  numb: W(15, 'tê'),
  tingle: W(15, 'ngứa'),
  night: W(15, 'đêm'),
  weak: W(15, 'yếu'),
  see: W(15, 'khám'),
  worse: W(15, 'nặng'),
  maybe: W(15, 'Có'),
  onlyDoc: W(15, 'bác'),
  // s16
  fin: S(16),
  follow: W(16, 'Follow'),
  end: E(16),
};
