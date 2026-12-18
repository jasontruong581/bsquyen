/* Chuyển động theo thời gian của V017: một dải ngang gồm các "sân khấu" 1080 rộng, máy quay trượt từ sân khấu này sang sân khấu kế khi hết lời đọc,
   rồi trôi nhẹ và phóng thu quanh sân khấu hiện tại. Mốc xuất hiện các vật bám theo từ trong lời đọc. */
import {E, S, W} from './timeline';

export const smooth = (p: number) => p * p * (3 - 2 * p);
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** Tiến độ 0..1 làm mượt từ mốc a, kéo dài d giây */
export const ramp = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));

/* ---------- sân khấu ---------- */
export const STAGE_W = 1200;
/** Sân khấu của từng cảnh (đánh số từ 0): s8 và s9 dùng chung nền, hai thẻ nằm trên màn hình */
export const STAGE_OF = [0, 1, 2, 3, 4, 5, 6, 7, 7, 8, 9, 10];
export const stageX = (scene1: number) => STAGE_OF[scene1 - 1] * STAGE_W;

const TRAVEL = 0.85;
const travelStart = (k: number) => E(k) - 0.15;

export type Cam = {x: number; y: number; z: number};
export const camera = (t: number): Cam => {
  let x = 0;
  for (let k = 1; k < STAGE_OF.length; k++) x += (stageX(k + 1) - stageX(k)) * ramp(t, travelStart(k), TRAVEL);
  // phóng thu: theo cảnh đang đọc, 0 ở hai đầu cảnh nên liên tục khi trượt
  let z = 1;
  for (let k = 1; k <= STAGE_OF.length; k++) {
    const a = S(k);
    const b = E(k) + 0.3;
    if (t >= a && t < b) z = 1 + 0.045 * Math.sin((Math.PI * (t - a)) / (b - a));
  }
  return {x: x + 26 * Math.sin(t * 0.5), y: 12 * Math.sin(t * 0.37 + 1), z};
};

/* ---------- mốc xuất hiện ---------- */
export const T = {
  // s1: bình gas, dấu hỏi
  ask: S(1) + 0.9,
  // s2: ba điều cấm
  noSwitch: W(2, 'không', 0) - 0.1,
  noFlame: W(2, 'không', 1) - 0.1,
  noPhone: W(2, 'không', 2) - 0.1,
  // s3: khoá van, mở cửa
  valve: W(3, 'khoá') - 0.1,
  window: W(3, 'mở') - 0.1,
  // s4: ra ngoài rồi mới gọi
  out: W(4, 'ra') - 0.1,
  p114: W(4, '114') - 0.35,
  p115: W(4, '115') - 0.35,
  // s5: nước mát, 20 phút, không đá
  stream: S(5) + 0.15,
  timer: W(5, '20') - 0.3,
  ice: W(5, 'Không') - 0.1,
  // s6: tháo nhẫn, đồng hồ, quần áo dính
  ring: W(6, 'nhẫn') - 0.15,
  watch: W(6, 'đồng') - 0.15,
  cloth: W(6, 'Quần') - 0.15,
  keep: W(6, 'gỡ') - 0.5,
  // s7: không bôi, không chọc, phủ gạc
  tube: W(7, 'kem') - 0.15,
  butter: W(7, 'bơ') - 0.15,
  jar: W(7, 'bất') - 0.15,
  blister: W(7, 'chọc') - 0.4,
  cover: W(7, 'Phủ') - 0.15,
  // s8: thẻ đi cấp cứu khi bỏng
  c1: S(8) - 0.05,
  c1Tiles: [W(8, 'lớn') - 0.15, W(8, 'sâu') - 0.15, W(8, 'mặt') - 0.15, W(8, 'tay') - 0.15, W(8, 'chân') - 0.15, W(8, 'vùng') - 0.15],
  // s9: thẻ hít khói
  c2: S(9) - 0.05,
  c2Tiles: [W(9, 'ho') - 0.15, W(9, 'khàn') - 0.15, W(9, 'khó', 1) - 0.15, W(9, 'cháy') - 0.15, W(9, 'đờm') - 0.15],
  c2Go: W(9, 'cấp') - 0.2,
  c2Even: W(9, 'Kể') - 0.15,
  // s10: khoá van rồi tắt bếp, bình đứng, nơi thoáng
  shut: W(10, 'khoá') - 0.1,
  burnerOff: W(10, 'tắt') - 0.15,
  upright: W(10, 'Đặt') - 0.15,
  airy: W(10, 'thoáng') - 0.4,
  // s11: dây nứt, thử xà phòng, không lửa
  hose: S(11) + 0.1,
  replace: W(11, 'thay') - 0.5,
  spray: W(11, 'Thử') - 0.1,
  bubbles: W(11, 'xà') - 0.1,
  noFlame2: W(11, 'không') - 0.1,
  // s12: lưu, gửi, dặn dò
  save: W(12, 'Lưu') - 0.1,
  share: W(12, 'gửi') - 0.1,
  note: W(12, 'Đây') - 0.1,
};
