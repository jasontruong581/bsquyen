/* Mốc thời gian của V021: tra theo giờ đọc thật của từng chữ (public/lap-qua-than/timeline.json, sinh bằng npm run voice -- V021). */
import data from '../../public/lap-qua-than/timeline.json';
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
  two: W(1, 'hai'),
  design: W(1, 'Hôm'),
  seven: W(1, '7'),
  // s2: Bản 1, thân thận
  b1: W(2, 'Bản'),
  body: W(2, 'thân'),
  bean: W(2, 'hình'),
  fist: W(2, 'nắm'),
  both: W(2, 'mỗi'),
  spine: W(2, 'cột'),
  but: W(2, 'Nhưng'),
  noBlood: W(2, 'máu'),
  // s3: Bản 2, động mạch thận
  b2: W(3, 'Bản'),
  artery: W(3, 'động'),
  flow: W(3, 'Máu'),
  branch: W(3, 'chia'),
  // s4: Bản 3, bên trong
  b3: W(4, 'Bản'),
  inside: W(4, 'bên'),
  cortex: W(4, 'vỏ'),
  medulla: W(4, 'tủy'),
  pelvis: W(4, 'bể'),
  gather: W(4, 'gom'),
  ureterWord: W(4, 'niệu'),
  // s5: Bản 4, nephron và cầu thận
  b4: W(5, 'Bản'),
  million: W(5, 'triệu'),
  neph: W(5, 'nephron'),
  glom: W(5, 'cầu'),
  bloodFlows: W(5, 'Máu'),
  waterOut: W(5, 'nước'),
  tubuleIn: W(5, 'ống'),
  // s6: ống thận trả lại
  tubule: W(6, 'ống'),
  giveBack: W(6, 'trả'),
  mineral: W(6, 'khoáng'),
  rest: W(6, 'Phần'),
  urineWord: W(6, 'tiểu'),
  // s7: Bản 5, tĩnh mạch thận
  b5: W(7, 'Bản'),
  vein: W(7, 'tĩnh'),
  filtered: W(7, 'đã'),
  leave: W(7, 'rời'),
  back: W(7, 'quay'),
  // s8: Bản 6, niệu quản
  b6: W(8, 'Bản'),
  ureter: W(8, 'niệu'),
  carry: W(8, 'đưa'),
  toBladder: W(8, 'bàng'),
  // s9: Bản 7, bàng quang
  b7: W(9, 'Bản'),
  bladder: W(9, 'bàng'),
  store: W(9, 'chứa'),
  // s10: xong, một vòng đi hết đường
  done: W(10, 'Xong'),
  pArtery: W(10, 'động'),
  pFilter: W(10, 'lọc'),
  pVein: W(10, 'tĩnh'),
  pUrine: W(10, 'Nước'),
  pBladder: W(10, 'bàng'),
  // s11: 140 lít, 1 đến 2 lít
  know: W(11, 'biết'),
  n140: W(11, '140'),
  n1: W(11, '1', 1),
  n2: W(11, '2'),
  // s12: cân bằng nước và muối khoáng
  balance: W(12, 'cân'),
  water: W(12, 'nước'),
  salt: W(12, 'muối'),
  nerve: W(12, 'dây'),
  // s13: 14% và 87%
  n14: W(13, '14'),
  n87: W(13, '87'),
  // s14: không triệu chứng, xét nghiệm
  noSym: W(14, 'không'),
  test: W(14, 'xét'),
  bloodTest: W(14, 'máu'),
  creat: W(14, 'creatinine'),
  urineTest: W(14, 'nước'),
  album: W(14, 'an-bu-min'),
  // s15: nhóm nguy cơ
  diabetes: W(15, 'đái'),
  hbp: W(15, 'tăng'),
  heart: W(15, 'bệnh'),
  family: W(15, 'người'),
  ask: W(15, 'hỏi'),
  yearly: W(15, 'nên'),
  // s16
  fin: S(16),
  follow: W(16, 'Follow'),
  end: E(16),
};
