/* Mốc thời gian của V029: tra theo giờ đọc thật của từng chữ (public/lap-la-phoi/timeline.json, sinh bằng npm run voice -- V029). */
import data from '../../public/lap-la-phoi/timeline.json';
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
  breathe: W(1, 'hít'),
  n12: W(1, '12'),
  n20: W(1, '20'),
  design: W(1, 'Hôm'),
  seven: W(1, '7'),
  // s2: Bản 1, khí quản
  b1: W(2, 'Bản'),
  trachea: W(2, 'khí'),
  larynx: W(2, 'thanh'),
  enter: W(2, 'vào'),
  but: W(2, 'Nhưng'),
  oneTube: W(2, 'một'),
  // s3: Bản 2, hai phế quản gốc
  b2: W(3, 'Bản'),
  left: W(3, 'Trái'),
  right: W(3, 'phải'),
  join: W(3, 'nối'),
  lead: W(3, 'dẫn'),
  // s4: Bản 3, cây phế quản
  b3: W(4, 'Bản'),
  tree: W(4, 'cây'),
  branch: W(4, 'chia'),
  smallest: W(4, 'nhất'),
  bronchiole: W(4, 'tiểu'),
  // s5: Bản 4, phế nang
  b4: W(5, 'Bản'),
  end: W(5, 'kết'),
  sacs: W(5, 'túi'),
  mesh: W(5, 'mạng'),
  oxy: W(5, 'Ôxy'),
  co2: W(5, 'cacbonic'),
  // s6: Bản 5, màng phổi
  b5: W(6, 'Bản'),
  pleura: W(6, 'màng'),
  twoLayers: W(6, 'hai'),
  wrap: W(6, 'bọc'),
  fluid: W(6, 'Chất'),
  slide: W(6, 'trượt'),
  chestWall: W(6, 'thành'),
  // s7: Bản 6, cơ hoành
  b6: W(7, 'Bản'),
  dia: W(7, 'cơ'),
  lie: W(7, 'nằm'),
  inhale: W(7, 'hít'),
  pull: W(7, 'kéo'),
  space: W(7, 'chỗ'),
  // s8: Bản 7, chất nhầy và lông chuyển
  b7: W(8, 'Bản'),
  mucus: W(8, 'chất'),
  cilia: W(8, 'lông'),
  trap: W(8, 'bẫy'),
  dust: W(8, 'bụi'),
  push: W(8, 'đẩy'),
  // s9: xong
  done: W(9, 'Xong'),
  pTrachea: W(9, 'Khí'),
  pAlv: W(9, 'phế'),
  pPleura: W(9, 'màng'),
  pDia: W(9, 'cơ'),
  pCilia: W(9, 'lông'),
  // s10: 17 nghìn đến gần 29 nghìn
  know: W(10, 'biết'),
  n17: W(10, '17'),
  n29: W(10, '29'),
  // s11: sân tennis
  tennis: W(11, 'tennis'),
  n70: W(11, '70'),
  n140: W(11, '140'),
  notYet: W(11, 'chưa'),
  // s12: khói thuốc
  smoke: W(12, 'Khói'),
  tar: W(12, 'Hắc'),
  cyan: W(12, 'xyanua'),
  paralyze: W(12, 'tê'),
  infect: W(12, 'nhiễm'),
  // s13: bỏ thuốc, lông chuyển mọc lại
  goodNews: W(13, 'Tin'),
  quit: W(13, 'bỏ'),
  regrow: W(13, 'mọc'),
  months: W(13, 'vài'),
  level: W(13, 'Mức'),
  // s14: đi khám
  visit: W(14, 'khám'),
  n3: W(14, '3'),
  blood: W(14, 'máu'),
  weight: W(14, 'sụt'),
  other: W(14, 'Thường'),
  severe: W(14, 'Khó'),
  er: W(14, 'cấp'),
  // s15: tầm soát
  n50: W(15, '50'),
  smoking: W(15, 'hút'),
  n15: W(15, '15'),
  ask: W(15, 'hỏi'),
  screen: W(15, 'tầm'),
  ung: W(15, 'ung'),
  // s16
  fin: S(16),
  follow: W(16, 'Follow'),
  end16: E(16),
};
