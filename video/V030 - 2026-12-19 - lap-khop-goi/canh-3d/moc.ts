/* Mốc thời gian của V030: tra theo giờ đọc thật của từng chữ (public/lap-khop-goi/timeline.json, sinh bằng npm run voice -- V030). */
import data from '../../public/lap-khop-goi/timeline.json';
import {makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
/** Nội suy trơn qua các mốc [t, giá trị] */
export const kf = (raw: [number, number][], t: number) => {
  // mốc lấy từ lời đọc có thể sát nhau hơn dự kiến: ép tăng dần để không bao giờ nội suy ngược
  const keys: [number, number][] = [];
  for (const [a, v] of raw) keys.push([keys.length ? Math.max(a, keys[keys.length - 1][0] + 0.05) : a, v]);
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i];
    const [b, vb] = keys[i + 1];
    if (t < b) return va + (vb - va) * smooth((t - a) / Math.max(1e-6, b - a));
  }
  return keys[keys.length - 1][1];
};
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.25) => sm(t, a, f) * (1 - sm(t, b - f, f));

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1: mở đầu, lực qua gối khi đi bộ
  step: W(1, 'bước'),
  force: W(1, 'lực'),
  two: W(1, '2'),
  design: W(1, 'Hôm'),
  seven: W(1, '7'),
  // s2: Bản 1, hai khúc xương lớn
  b1: W(2, 'Bản'),
  twoBones: W(2, 'hai'),
  femur: W(2, 'đùi'),
  tibia: W(2, 'chày'),
  but: W(2, 'Nhưng'),
  bare: W(2, 'trần'),
  rub: W(2, 'cọ'),
  // s3: Bản 2, sụn khớp
  b2: W(3, 'Bản'),
  cart: W(3, 'sụn'),
  layer: W(3, 'lớp'),
  healthy: W(3, 'khỏe'),
  friction: W(3, 'ma'),
  skate: W(3, 'giày'),
  ice: W(3, 'băng', 1),
  // s4: Bản 3, sụn chêm
  b3: W(4, 'Bản'),
  menisc: W(4, 'chêm'),
  each: W(4, 'Mỗi'),
  cshape: W(4, 'chữ'),
  between: W(4, 'nằm'),
  cushion: W(4, 'đệm'),
  // s5: Bản 4, dây chằng chéo
  b4: W(5, 'Bản'),
  acl: W(5, 'dây'),
  cross: W(5, 'bắt'),
  xshape: W(5, 'X'),
  control: W(5, 'kiểm'),
  frontBack: W(5, 'trước'),
  back: W(5, 'sau'),
  // s6: Bản 5, dây chằng bên
  b5: W(6, 'Bản'),
  lig: W(6, 'dây'),
  inside: W(6, 'trong'),
  outside: W(6, 'ngoài'),
  sway: W(6, 'lắc'),
  // s7: Bản 6, xương bánh chè và gân
  b6: W(7, 'Bản'),
  patella: W(7, 'bánh'),
  third: W(7, 'thứ'),
  protect: W(7, 'che'),
  quadTendon: W(7, 'Gân'),
  thighMuscles: W(7, 'các'),
  intoPatella: W(7, 'vào'),
  pTendon: W(7, 'gân', 1),
  down: W(7, 'xuống'),
  // s8: Bản 7, màng hoạt dịch
  b7: W(8, 'Bản'),
  membrane: W(8, 'màng'),
  lined: W(8, 'lót'),
  protect7: W(8, 'bảo'),
  lube: W(8, 'bôi'),
  film: W(8, 'lớp'),
  thin: W(8, 'mỏng'),
  // s9: xong rồi
  done: W(9, 'Xong'),
  d1: W(9, 'Hai'),
  d2: W(9, 'sụn'),
  d3: W(9, 'sụn', 1),
  d4: W(9, 'dây'),
  d5: W(9, 'bánh'),
  d6: W(9, 'màng'),
  // s10: khớp lớn nhất, xuống cầu thang
  know: W(10, 'biết'),
  biggest: W(10, 'lớn'),
  stairs: W(10, 'cầu'),
  n3: W(10, '3'),
  replaced: W(10, 'thay'),
  // s11: sụn không có mạch máu
  noVessel: W(11, 'mạch'),
  hard: W(11, 'khó'),
  // s12: tiếng lục cục
  sound: W(12, 'lục'),
  gasWord: W(12, 'khí'),
  pressure: W(12, 'áp'),
  pockets: W(12, 'túi'),
  noise: W(12, 'kêu'),
  painless: W(12, 'Không'),
  fine: W(12, 'thường'),
  // s13: khi nào đi khám
  pain: W(13, 'đau'),
  swell: W(13, 'sưng'),
  lock: W(13, 'kẹt'),
  giveWay: W(13, 'khuỵu'),
  see: W(13, 'khám'),
  askDoc: W(13, 'hỏi'),
  badSwell: W(13, 'sưng', 1),
  shape: W(13, 'biến'),
  weight: W(13, 'đặt'),
  weeks: W(13, 'vài'),
  // s14: việc làm được
  train: W(14, 'tập'),
  support: W(14, 'nâng'),
  relieve: W(14, 'giảm'),
  ifPain: W(14, 'đau'),
  stop: W(14, 'dừng'),
  askDoc14: W(14, 'hỏi'),
  // s15
  fin: S(15),
  follow: W(15, 'Follow'),
  end: E(15),
};
