/* Mốc thời gian của V015: tra theo giờ đọc thật của từng chữ (public/lap-bo-nao/timeline.json, sinh bằng npm run voice -- V015). */
import data from '../../public/lap-bo-nao/timeline.json';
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
  sleepQ: W(1, 'ngủ'),
  build: W(1, 'lắp'),
  skull: W(2, 'hộp'),
  empty: W(2, 'rỗng'),
  cerebrum: W(3, 'đại'),
  hemi: W(3, 'bán'),
  fourLobes: W(4, 'bốn'),
  frontal: W(4, 'trán'),
  parietal: W(4, 'đỉnh'),
  temporal: W(5, 'thái'),
  occipital: W(5, 'chẩm'),
  cerebellum: W(6, 'tiểu'),
  balance: W(6, 'thăng'),
  stem: W(7, 'Thân'),
  cord: W(7, 'tủy'),
  auto: W(7, 'tự'),
  sleepWake: W(7, 'thức'),
  hippo: W(8, 'hồi'),
  learn: W(8, 'học'),
  billions: W(8, 'tám'),
  cells: W(8, 'tế'),
  soft: W(9, 'mềm'),
  meninges: W(9, 'bọc'),
  csf: W(9, 'dịch'),
  weight: W(10, 'hai'),
  energy: W(10, 'dùng'),
  vessels: W(10, 'mạch'),
  done: W(11, 'xong'),
  dark: W(11, 'tối'),
  notOff: W(11, 'tắt'),
  modes: W(11, 'chế'),
  cycles: W(12, 'chu'),
  minutes: W(12, 'tám'),
  deep: W(12, 'sâu'),
  early: W(12, 'đầu'),
  rem: W(13, 'REM'),
  eyes: W(13, 'mắt'),
  active: W(13, 'hoạt'),
  awake: W(13, 'thức'),
  dream: W(13, 'Giấc'),
  memory: W(14, 'ghi'),
  study: W(14, 'Nghiên'),
  replay: W(14, 'kích'),
  longTerm: W(14, 'lâu'),
  glym: W(15, 'glymphatic'),
  clear: W(15, 'dọn'),
  deep15: W(15, 'sâu'),
  fresh: W(15, 'mới'),
  hours: W(16, 'bảy'),
  kids: W(16, 'trẻ'),
  nine: W(16, 'chín'),
  habit: W(17, 'thói'),
  sameTime: W(17, 'cùng'),
  room: W(17, 'phòng'),
  screens: W(17, 'tắt'),
  thirty: W(17, 'ba'),
  doctor: W(18, 'bác'),
  notWaste: W(18, 'lãng'),
  party: S(19),
  end: E(19),
};
