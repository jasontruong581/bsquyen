/* Mốc thời gian của V031: tra theo giờ đọc thật của từng chữ (public/lap-co-hong/timeline.json, sinh bằng npm run voice -- V031). */
import data from '../../public/lap-co-hong/timeline.json';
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
  hookAir: W(1, 'không'),
  hookWord: W(1, 'cổ'),
  design: W(1, 'Hôm'),
  seven: W(1, '7'),
  // s2: Bản 1, miệng và lưỡi
  b1: W(2, 'Bản'),
  mouth: W(2, 'miệng'),
  tongue: W(2, 'lưỡi'),
  press: W(2, 'Lưỡi'),
  food: W(2, 'miếng'),
  palate: W(2, 'vòm'),
  push: W(2, 'đẩy'),
  throat1: W(2, 'họng'),
  volunt: W(2, 'chủ'),
  auto: W(2, 'từ'),
  // s3: Bản 2, họng
  b2: W(3, 'Bản'),
  pharynx: W(3, 'họng'),
  tube: W(3, 'ống'),
  breathe: W(3, 'thở'),
  eat: W(3, 'thức'),
  meet: W(3, 'hai'),
  // s4: Bản 3, nắp thanh quản
  b3: W(4, 'Bản'),
  epi: W(4, 'nắp'),
  leaf: W(4, 'hình'),
  behindTongue: W(4, 'nằm'),
  swallow: W(4, 'nuốt,'),
  flip: W(4, 'lật'),
  cover: W(4, 'che'),
  notEnter: W(4, 'để'),
  // s5: Bản 4, thanh quản và dây thanh
  b4: W(5, 'Bản'),
  larynx: W(5, 'thanh'),
  cords: W(5, 'dây'),
  larynx2: W(5, 'Thanh'),
  above: W(5, 'ngay'),
  breath: W(5, 'thở,'),
  open: W(5, 'mở'),
  swallow4: W(5, 'nuốt,'),
  close: W(5, 'khép'),
  layer: W(5, 'thêm'),
  // s6: Bản 5, khí quản
  b5: W(6, 'Bản'),
  trachea: W(6, 'khí'),
  lungs: W(6, 'phổi'),
  rings: W(6, 'vòng'),
  cShape: W(6, 'nâng'),
  frontOf: W(6, 'phía'),
  // s7: Bản 6, thực quản
  b6: W(7, 'Bản'),
  esoph: W(7, 'thực'),
  behindTr: W(7, 'sau'),
  long: W(7, 'dài'),
  n25: W(7, '25'),
  n33: W(7, '33'),
  linkDown: W(7, 'nối'),
  stomach: W(7, 'dạ'),
  // s8: nhu động
  wave: W(8, 'sóng'),
  perist: W(8, 'nhu'),
  ring: W(8, 'Vòng'),
  closeRing: W(8, 'đóng'),
  acid: W(8, 'axit'),
  // s9: Bản 7, phản xạ ho
  b7: W(9, 'Bản'),
  cough: W(9, 'phản'),
  guard: W(9, 'người'),
  wrong: W(9, 'lọt'),
  coughOut: W(9, 'ho', 1),
  push9: W(9, 'đẩy'),
  // s10: xong
  done: W(10, 'Xong'),
  shut: W(10, 'đóng'),
  foodDown: W(10, 'Thức'),
  airIn: W(10, 'không'),
  // s11: bạn có biết
  know: W(11, 'biết'),
  n500: W(11, '500'),
  n700: W(11, '700'),
  pause: W(11, 'hơi'),
  s1: W(11, 'một'),
  // s12: lời khuyên
  tip1: W(12, 'Nên'),
  cut: W(12, 'cắt'),
  slow: W(12, 'chậm,'),
  upright: W(12, 'ngồi'),
  // s13: đi khám
  hard: W(13, 'khó'),
  see: W(13, 'khám'),
  cough13: W(13, 'ho'),
  pain: W(13, 'đau,'),
  weight: W(13, 'sụt'),
  // s14: cấp cứu
  em: W(14, 'cấp'),
  // s15
  fin: S(15),
  follow: W(15, 'Follow'),
  end: E(15),
};
