/* Mốc thời gian của V016: tra theo giờ đọc thật của từng chữ (public/lap-trai-tim/timeline.json, sinh bằng npm run voice -- V016). */
import data from '../../public/lap-trai-tim/timeline.json';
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
  beats: W(1, 'trăm'),
  build: W(1, 'lắp'),
  // s2: khối cơ rỗng, một khoang
  block: W(2, 'khối'),
  fist: W(2, 'nắm'),
  oneCavity: W(2, 'khoang'),
  mix: W(2, 'trộn'),
  // s3: vách
  septum: W(3, 'vách'),
  right: W(3, 'Bên'),
  rightSide: W(3, 'phải'),
  lungs: W(3, 'phổi'),
  left: W(3, 'Bên', 1),
  leftSide: W(3, 'trái'),
  body3: W(3, 'khắp'),
  // s4: tâm nhĩ
  wait: W(4, 'chờ'),
  atria: W(4, 'tâm'),
  // s5: tâm thất, bốn ngăn
  below: W(5, 'Dưới'),
  vent: W(5, 'thất'),
  four: W(5, 'bốn'),
  // s6: thành cơ dày
  thickQ: W(6, 'phải'),
  thick: W(6, 'dày'),
  // s7: van ba lá
  backflow: W(7, 'chảy'),
  tri: W(7, 'ba'),
  // s8: van hai lá
  mitral: W(8, 'hai'),
  oneWay: W(8, 'một'),
  closes: W(8, 'đóng'),
  // s9: hai van ở cửa ra
  exits: W(9, 'canh'),
  pulValve: W(9, 'phổi'),
  aorValve: W(9, 'chủ'),
  fourValves: W(9, 'bốn'),
  // s10: ống lớn
  pipes: W(10, 'ống'),
  pulArtery: W(10, 'động'),
  aorta: W(10, 'động', 1),
  venaCava: W(10, 'tĩnh'),
  // s11: mạch vành
  coronary: W(11, 'vành'),
  feed: W(11, 'nuôi'),
  // s12: nút xoang, tim đập
  node: W(12, 'xoang'),
  signal: W(12, 'tín'),
  contract: W(12, 'co'),
  beat: W(12, 'đập'),
  // s13: dòng máu nghèo oxy
  blueBlood: W(13, 'xanh'),
  ra: W(13, 'nhĩ'),
  triFlow: W(13, 'ba'),
  rv: W(13, 'thất'),
  pulFlow: W(13, 'động'),
  toLungs: W(13, 'lên'),
  // s14: dòng máu giàu oxy
  lungO2: W(14, 'phổi'),
  redden: W(14, 'đỏ'),
  la: W(14, 'nhĩ'),
  mitFlow: W(14, 'hai'),
  lv: W(14, 'thất'),
  aorFlow: W(14, 'chủ'),
  bodyFlow: W(14, 'khắp'),
  // s15: bất ngờ
  liters: W(15, 'bảy'),
  grams: W(15, 'vài'),
  // s16: thói quen
  habit: W(16, 'Vận'),
  eat: W(16, 'ăn'),
  sleep: W(16, 'ngủ'),
  doctor: W(16, 'bác'),
  // s17: chúc mừng
  party: S(17),
  end: E(17),
};
