/* Mốc thời gian của V019: tra theo giờ đọc thật của từng chữ (public/lap-con-mat/timeline.json, sinh bằng npm run voice -- V019). */
import data from '../../public/lap-con-mat/timeline.json';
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
  hook: W(1, 'Hôm'),
  design: W(1, 'thiết'),
  seven: W(1, '7'),
  // s2: Bản 1, quả cầu kín
  b1: W(2, 'Bản'),
  closed: W(2, 'kín'),
  light: W(2, 'ánh'),
  nothing: W(2, 'chẳng'),
  // s3: Bản 2, giác mạc
  b2: W(3, 'Bản'),
  cornea: W(3, 'giác'),
  clear: W(3, 'trong'),
  enter: W(3, 'Giờ'),
  // s4: Bản 3, mống mắt, đồng tử
  b3: W(4, 'Bản'),
  iris: W(4, 'mống'),
  color: W(4, 'màu'),
  pupil: W(4, 'đồng'),
  adjust: W(4, 'chỉnh'),
  // s5: Bản 4, thủy tinh thể
  spread: W(5, 'tỏa'),
  b4: W(5, 'Bản'),
  lens: W(5, 'thủy'),
  converge: W(5, 'hội'),
  // s6: linh hoạt, cứng dần
  thick: W(6, 'linh'),
  thin: W(6, 'cứng'),
  // s7: Bản 5, dịch trong
  b5: W(7, 'Bản'),
  gel: W(7, 'gel'),
  round: W(7, 'hình'),
  // s8: Bản 6, võng mạc
  b6: W(8, 'Bản'),
  retina: W(8, 'võng'),
  signal: W(8, 'tín'),
  // s9: Bản 7, dây thần kinh
  b7: W(9, 'Bản'),
  nerve: W(9, 'thần'),
  brain: W(9, 'não'),
  // s10: xong, mắt bình thường
  done: W(10, 'Xong'),
  normal: W(10, 'bình'),
  exact: W(10, 'đúng'),
  // s11: mắt cận
  longer: W(11, 'dài'),
  focusFront: W(11, 'hội'),
  blur: W(11, 'mờ'),
  myopia: W(11, 'cận'),
  // s12: số liệu Đông, Đông Nam Á
  know: W(12, 'biết?'),
  region: W(12, 'nước'),
  n80: W(12, '80'),
  n90: W(12, '90'),
  // s13: ngoài trời, CLEERE
  study: W(13, 'nghiên'),
  n1200: W(13, '1.200'),
  outdoor: W(13, 'ngoài'),
  notSure: W(13, 'chưa'),
  // s14: đã cận rồi
  already: W(14, 'đã'),
  // s15: đi khám
  squint: W(15, 'nheo'),
  tv: W(15, 'tivi'),
  far: W(15, 'xa'),
  exam: W(15, 'khám'),
  regular: W(15, 'định'),
  // s16: kết
  fin: S(16),
  follow: W(16, 'Follow'),
  end: E(16),
};
