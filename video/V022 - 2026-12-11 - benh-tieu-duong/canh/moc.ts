/* Mốc thời gian của V022: tra theo giờ đọc thật của từng chữ (public/benh-tieu-duong/timeline.json, sinh bằng npm run voice -- V022). */
import {spring} from 'remotion';
import data from '../../public/benh-tieu-duong/timeline.json';
import {FPS, makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.3) => sm(t, a, f) * (1 - sm(t, b - f, f));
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
/** Nảy vào kiểu lò xo của Remotion: 0 trước mốc a, vọt nhẹ quá 1 rồi về 1 */
export const pop = (t: number, a: number) =>
  t <= a ? 0 : spring({frame: Math.round((t - a) * FPS), fps: FPS, config: {damping: 13, stiffness: 150, mass: 0.6}});

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1: bữa ăn tan thành glucose, đi vào máu
  start: S(1),
  plate: W(1, 'lúc'),
  eat: W(1, 'ăn'),
  break: W(1, 'phân'),
  glucose: W(1, 'glucose'),
  toBlood: W(1, 'rồi'),
  blood: W(1, 'máu'),
  // s2: glucose là năng lượng, nhưng chưa dùng được, phải vào tế bào
  energy: W(2, 'năng'),
  but: W(2, 'Nhưng'),
  cannotUse: W(2, 'chưa'),
  mustEnter: W(2, 'Nó'),
  cell: W(2, 'tế'),
  // s3: insulin do tuỵ tạo ra, như chìa khoá mở cửa tế bào
  insulin: W(3, 'insulin'),
  hormone: W(3, 'một'),
  pancreas: W(3, 'tuỵ'),
  made: W(3, 'tạo'),
  key: W(3, 'chìa'),
  open: W(3, 'mở'),
  // s4: thiếu insulin, tế bào không đáp ứng, đường ứ lại, tiểu đường
  lack: W(4, 'thiếu'),
  respond: W(4, 'đáp'),
  pile: W(4, 'ứ'),
  thatIs: W(4, 'Đó'),
  tooHigh: W(4, 'quá'),
  // s5: ba dạng, hơn 90% là type 2
  three: W(5, 'ba'),
  type1: W(5, 'type', 0),
  type2: W(5, 'type', 1),
  gest: W(5, 'thai'),
  more: W(5, 'Hơn'),
  n90: W(5, '90'),
  end1: E(5),
  // s6: Banting, Best, Collip, Macleod ở Toronto
  chapter2: S(6),
  year21: W(6, '1921'),
  john: W(6, 'John'),
  giao: W(6, 'giáo'),
  frederick: W(6, 'Frederick'),
  charles: W(6, 'Charles'),
  dogs: W(6, 'thử'),
  doctor: W(6, 'Nhà'),
  james: W(6, 'James'),
  end6: E(6),
  // s7: 11/01/1922, Leonard Thompson, hạ nhẹ
  day: W(7, 'Ngày'),
  d11: W(7, '11'),
  leonard: W(7, 'Leonard'),
  n14: W(7, '14'),
  shot: W(7, 'nhận'),
  little: W(7, 'Lần'),
  lowered: W(7, 'hạ'),
  // s8: 23/01, Collip tinh chế tốt hơn, bình thường, ceton biến mất
  day2: W(8, 'Ngày'),
  d23: W(8, '23'),
  better: W(8, 'Collip'),
  normal: W(8, 'bình'),
  oneDay: W(8, 'một'),
  ketone: W(8, 'ceton'),
  gone: W(8, 'biến'),
  end8: E(8),
};
