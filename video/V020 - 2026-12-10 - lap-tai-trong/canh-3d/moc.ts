/* Mốc thời gian của V020: tra theo giờ đọc thật của từng chữ (public/lap-tai-trong/timeline.json, sinh bằng npm run voice -- V020). */
import data from '../../public/lap-tai-trong/timeline.json';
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
  sound: W(1, 'sóng'),
  design: W(1, 'Hôm'),
  seven: W(1, '7'),
  // s2: Bản 1, vành tai và ống tai
  b1: W(2, 'Bản'),
  pinna: W(2, 'vành'),
  canal: W(2, 'ống'),
  enter: W(2, 'Sóng'),
  nothing: W(2, 'nhận'),
  // s3: Bản 2, màng nhĩ
  b2: W(3, 'Bản'),
  drum: W(3, 'màng'),
  wave2: W(3, 'Sóng'),
  vib: W(3, 'rung'),
  // s4: Bản 3, ba xương nhỏ
  b3: W(4, 'Bản'),
  mid: W(4, 'giữa'),
  malleus: W(4, 'búa'),
  incus: W(4, 'đe'),
  stapes: W(4, 'bàn'),
  chain: W(4, 'Chúng'),
  // s5: Bản 4, ốc tai
  b4: W(5, 'Bản'),
  coch: W(5, 'ốc'),
  fluid: W(5, 'chứa'),
  ripple: W(5, 'Rung'),
  // s6: Bản 5, tế bào lông (mô hình phóng to)
  b5: W(6, 'Bản'),
  hair: W(6, 'tế'),
  ride: W(6, 'lướt'),
  convert: W(6, 'biến'),
  elec: W(6, 'điện'),
  // s7: Bản 6, ống bán khuyên
  b6: W(7, 'Bản'),
  loops: W(7, 'ống'),
  inner: W(7, 'cũng'),
  rotate: W(7, 'xoay'),
  tell: W(7, 'báo'),
  balance: W(7, 'thăng'),
  // s8: Bản 7, dây thần kinh
  b7: W(8, 'Bản'),
  nerve: W(8, 'dây'),
  carry: W(8, 'mang'),
  brain: W(8, 'não'),
  // s9: xong, mọi thứ vào chỗ, một tín hiệu đi hết đường
  done: W(9, 'Xong'),
  pCanal: W(9, 'ống'),
  pDrum: W(9, 'màng'),
  pBones: W(9, 'ba'),
  pCoch: W(9, 'ốc'),
  pBrain: W(9, 'về'),
  hear: W(9, 'nghe'),
  // s10: tế bào lông và tiếng ồn lớn
  know: W(10, 'biết'),
  loud: W(10, 'lớn'),
  die: W(10, 'chết'),
  regrow: W(10, 'mọc'),
  // s11: 70 và 85 đề-xi-ben
  n70: W(11, '70'),
  n85: W(11, '85'),
  longer: W(11, 'Còn'),
  // s12: hơn 1 tỷ người trẻ
  n1: W(12, '1'),
  ages: W(12, '12'),
  // s13: quy tắc
  avoid: W(13, 'tránh'),
  close: W(13, 'gần'),
  longTime: W(13, 'kéo'),
  plug: W(13, 'đeo'),
  // s14, s15: khi nào đi khám
  tinnitus: W(14, 'ù'),
  dizzy: W(14, 'chóng'),
  see: W(14, 'đi'),
  sudden: W(15, 'đột'),
  now: W(15, 'ngay'),
  // s16
  fin: S(16),
  follow: W(16, 'Follow'),
  end: E(16),
};
