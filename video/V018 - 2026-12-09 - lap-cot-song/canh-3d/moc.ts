/* Mốc thời gian của V018: tra theo giờ đọc thật của từng chữ (public/lap-cot-song/timeline.json, sinh bằng npm run voice -- V018). */
import data from '../../public/lap-cot-song/timeline.json';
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
/** Nảy ra: 0 → 1 có vọt quá đà một chút (easeOutBack) */
export const pop = (t: number, a: number, d = 0.5) => {
  const p = clamp01((t - a) / d);
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
};
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.25) => sm(t, a, f) * (1 - sm(t, b - f, f));

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1: mở đầu
  hookDesign: W(1, 'thiết'),
  hookSeven: W(1, '7'),
  // s2: Bản 1, thanh xương dài
  b1: W(2, 'Bản'),
  rod: W(2, 'thanh'),
  stand: W(2, 'Đứng'),
  cannot: W(2, 'Nhưng'),
  bendWord: W(2, 'cúi'),
  twistWord: W(2, 'xoay'),
  // s3: Bản 2, 24 khúc
  b2: W(3, 'Bản'),
  cut: W(3, 'cắt'),
  n24: W(3, '24'),
  vertWord: W(3, 'đốt'),
  n7: W(3, '7'),
  n12: W(3, '12'),
  n5: W(3, '5'),
  // s4: cúi xoay được, nhưng cọ
  flex: W(4, 'cúi'),
  rotate: W(4, 'xoay'),
  rub: W(4, 'Nhưng'),
  rubBone: W(4, 'cọ'),
  // s5: Bản 3, đĩa đệm
  b3: W(5, 'Bản'),
  addDisc: W(5, 'thêm'),
  disc: W(5, 'đĩa'),
  outer: W(5, 'Vỏ'),
  core: W(5, 'lõi'),
  // s6: dày mỏng
  lower: W(6, 'Phần'),
  lumbarThick: W(6, 'thắt'),
  neckThin: W(6, 'cổ'),
  // s7: Bản 4, nền
  b4: W(7, 'Bản'),
  sacrum: W(7, 'cùng'),
  five: W(7, '5'),
  coccyx: W(7, 'cụt'),
  four: W(7, '4'),
  onBase: W(7, 'Cả'),
  // s8: Bản 5, đường cong
  stiff: W(8, 'thẳng'),
  b5: W(8, 'Bản'),
  curve: W(8, 'uốn'),
  letterS: W(8, 'chữ'),
  // s9: Bản 6, dây chằng
  b6: W(9, 'Bản'),
  lig: W(9, 'dây'),
  front: W(9, 'trước'),
  back: W(9, 'sau,'),
  // s10: cơ
  muscles: W(10, 'Cơ'),
  abs: W(10, 'bụng'),
  keepCurve: W(10, 'giữ'),
  // s11: Bản 7, ống sống, tủy
  b7: W(11, 'Bản'),
  canal: W(11, 'ống'),
  cord: W(11, 'tủy'),
  mainLine: W(11, 'chính'),
  endL1: W(11, 'Tủy', 1),
  l1: W(11, 'thắt'),
  // s12: 31 cặp dây thần kinh
  n31: W(12, '31'),
  gap: W(12, 'khe'),
  body: W(12, 'khắp'),
  // s13: xong
  done: W(13, 'Xong'),
  // s14: số liệu
  know: W(14, 'biết?'),
  n619: W(14, '619'),
  leading: W(14, 'hàng'),
  // s15: ngồi lâu, thói quen
  sit: W(15, 'Ngồi'),
  desk: W(15, 'bàn'),
  badPosture: W(15, 'sai'),
  standUp: W(15, 'đứng'),
  walk: W(15, 'đi'),
  moveLight: W(15, 'vận'),
  // s16: đi khám
  doctor: W(16, 'khám'),
  // s17: kết
  fin: S(17),
  follow: W(17, 'Follow'),
  end: E(17),
};
