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
  hookEnd: S(2) - 0.2,
  // s2: một đốt sống, không cúi không xoay được
  bone: W(2, 'khúc'),
  vertebra: W(2, 'đốt'),
  cannot: W(2, 'không'),
  // s3: 24 khúc, ba nhóm 7 - 12 - 5
  n24: W(3, '24'),
  n7: W(3, '7'),
  n12: W(3, '12'),
  n5: W(3, '5'),
  lumbar: W(3, 'thắt'),
  // s4: đĩa đệm
  rub: W(4, 'cọ'),
  disc: W(4, 'đĩa'),
  outer: W(4, 'Vỏ'),
  core: W(4, 'lõi'),
  // s5: đĩa dày mỏng
  lumbarDisc: W(5, 'thắt'),
  thick: W(5, 'dày'),
  neckDisc: W(5, 'cổ'),
  // s6: xương cùng, xương cụt
  sacrum: W(6, 'cùng'),
  five: W(6, '5'),
  coccyx: W(6, 'cụt'),
  four: W(6, '4'),
  base: W(6, 'nền'),
  // s7: đường cong chữ S
  straight: W(7, 'thẳng'),
  curve: W(7, 'uốn'),
  letterS: W(7, 'chữ'),
  // s8: dây chằng
  lig: W(8, 'dây'),
  front: W(8, 'trước'),
  back: W(8, 'sau,'),
  // s9: cơ lưng, cơ bụng
  muscles: W(9, 'Cơ'),
  abs: W(9, 'bụng'),
  hug: W(9, 'ôm'),
  // s10: ống rỗng, tủy sống
  canal: W(10, 'ống'),
  cord: W(10, 'tủy'),
  main: W(10, 'chính'),
  endL1: W(10, 'Tủy', 1),
  l1: W(10, 'thắt'),
  // s11: 31 cặp thần kinh
  n31: W(11, '31'),
  gap: W(11, 'khe'),
  // s12: bất ngờ
  know: W(12, 'biết?'),
  n619: W(12, '619'),
  common: W(12, 'phổ'),
  // s13: ngồi lâu
  sit: W(13, 'Ngồi'),
  desk: W(13, 'bàn'),
  badPosture: W(13, 'sai'),
  standUp: W(13, 'đứng'),
  goodForBack: W(13, 'cách'),
  // s14: đi khám
  doctor: W(14, 'khám'),
  // s15: chúc mừng
  party: S(15),
  end: E(15),
};
