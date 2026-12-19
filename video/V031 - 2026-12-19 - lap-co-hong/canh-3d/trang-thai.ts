/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): bộ phận nào đã được lắp, lúc nào đang nuốt (nắp thanh quản lật, thanh quản nâng,
   dây thanh khép), miếng ăn đi tới đâu, luồng không khí, sóng nhu động, cú ho. Toạ độ cm theo hệ trục của file .glb (xem hinh.ts). */
import {S, E, T, sm, win, kf} from './moc';
import {FOOD_U, AIR} from './hinh';

/** Hiện trong mở đầu (cả cổ họng đã lắp) rồi tháo ra trước Bản 1 */
export const hookAt = (t: number) => 1 - sm(t, T.b1 - 0.55, 0.45);
/** Từ cảnh "Xong rồi!" trở đi mọi thứ đều có mặt */
export const allAt = (t: number) => sm(t, T.done - 0.3, 0.6);
const on = (t: number, a: number, d = 0.6) => Math.max(hookAt(t), sm(t, a, d), allAt(t));

export const jawAt = (t: number) => on(t, T.mouth - 0.1);
export const tongueAt = (t: number) => on(t, T.tongue - 0.1);
export const palateAt = (t: number) => on(t, T.palate - 0.1);
export const pharynxAt = (t: number) => on(t, T.pharynx - 0.1);
export const spineAt = (t: number) => on(t, T.pharynx + 0.3);
export const epiAt = (t: number) => on(t, T.epi - 0.1);
export const larynxAt = (t: number) => on(t, T.larynx - 0.1);
export const cordsAt = (t: number) => on(t, T.cords - 0.1, 0.5);
/** Khí quản và thực quản hiện mờ (làm mốc) từ lúc lời nhắc "ngay trên khí quản và thực quản", rồi rõ dần ở bản của chúng */
export const tracheaGhost = (t: number) => 0.28 * sm(t, T.above - 0.1, 0.5);
export const esophGhost = (t: number) => 0.28 * sm(t, T.above + 0.6, 0.5);
export const tracheaAt = (t: number) => Math.max(tracheaGhost(t), on(t, T.trachea - 0.1));
export const bronchiAt = (t: number) => on(t, T.lungs - 0.1);
export const esophAt = (t: number) => Math.max(esophGhost(t), on(t, T.esoph - 0.1));
export const stomachAt = (t: number) => on(t, T.stomach - 0.2);
/** Vòng sụn C vẽ thêm trong Bản 5 */
export const ringsAt = (t: number) => win(t, T.rings - 0.3, E(6) + 0.1, 0.4);

/** Nắp thanh quản, thanh quản và dây thanh khi nuốt: 1 = đang nuốt */
export const SWALLOWS: [number, number][] = [
  [T.flip - 0.35, T.notEnter + 1.9],
  [T.swallow4 - 0.1, T.layer + 1.6],
  [T.shut - 0.2, T.foodDown + 1.5],
  [T.pause - 0.2, E(11) + 0.3],
];
export const swallowAt = (t: number) => SWALLOWS.reduce((m, [a, b]) => Math.max(m, win(t, a, b, 0.5)), 0);
/** Góc lật của nắp thanh quản (độ, âm = lật ra sau) */
export const EPI_DEG = -68;
export const RAISE = 0.8;
export const cordsClosed = (t: number) => swallowAt(t);

/* ---------- miếng ăn: tiến độ u dọc đường FOOD (0..1) và độ hiện ---------- */
export type Bolus = {u: number; k: number; color: string};
const FOOD_COLOR = '#FFC94D';
const WATER_COLOR = '#7FD0FF';
export const bolusAt = (t: number): Bolus => {
  const {mouthEnd, pharEnd} = FOOD_U;
  // s1: một vòng đi từ miệng xuống cổ
  if (t < T.b1) return {u: kf([[1.0, 0], [3.4, mouthEnd], [4.6, pharEnd], [6.8, 0.5], [7.9, 0.56]], t), k: win(t, 0.7, 8.4, 0.5) * hookAt(t), color: FOOD_COLOR};
  // Bản 1: nằm trên lưỡi, bị đẩy dần ra sau, tới họng
  if (t < T.b2) {
    return {u: kf([[T.food, 0], [T.push - 0.2, 0.01], [T.throat1 + 0.4, mouthEnd * 1.12]], t), k: win(t, T.food - 0.2, T.auto - 0.6, 0.35), color: FOOD_COLOR};
  }
  // Bản 2: đi xuống họng
  if (t < T.b3) return {u: kf([[T.eat - 0.4, mouthEnd * 0.9], [T.eat + 1.9, pharEnd]], t), k: win(t, T.eat - 0.5, E(3) - 0.1, 0.35), color: FOOD_COLOR};
  // Bản 3: lướt qua nắp thanh quản đã lật, sang thực quản
  if (t < T.b4) return {u: kf([[T.swallow, mouthEnd * 0.9], [T.notEnter + 0.9, pharEnd], [T.notEnter + 2.1, pharEnd + 0.04]], t), k: win(t, T.swallow - 0.1, E(4) + 0.3, 0.3), color: WATER_COLOR};
  // Bản 4: chỉ nói về dây thanh, không có miếng ăn trong hình
  if (t < T.b5) return {u: 0, k: 0, color: FOOD_COLOR};
  // Bản 6, cảnh 8: sóng nhu động đưa miếng ăn xuống thực quản
  if (t >= T.b6 && t < T.b7) {
    return {u: kf([[T.wave - 0.4, pharEnd + 0.03], [T.closeRing - 0.15, 0.985]], t), k: t >= S(8) ? win(t, S(8) + 0.1, T.closeRing + 0.2, 0.3) : 0, color: FOOD_COLOR};
  }
  // cảnh 10: thức ăn xuống thực quản
  if (t >= S(10) && t < S(11)) return {u: kf([[T.foodDown - 0.9, mouthEnd * 0.9], [T.foodDown + 0.4, pharEnd + 0.04], [E(10) - 0.2, 0.6]], t), k: win(t, T.foodDown - 1.0, E(10) + 0.2, 0.3), color: FOOD_COLOR};
  // cảnh 11: một ngụm nước
  if (t >= S(11) && t < S(12)) return {u: kf([[T.pause + 0.3, mouthEnd * 0.9], [E(11) - 0.3, pharEnd + 0.04]], t), k: win(t, T.pause + 0.3, E(11) + 0.1, 0.3), color: WATER_COLOR};
  return {u: 0, k: 0, color: FOOD_COLOR};
};

/* ---------- dòng hạt không khí (vào qua miệng, họng, xuống khí quản) ---------- */
export type AirFlow = {a: number; b: number; cycle: number; n: number; from: number; to: number};
/** Đường AIR đi xuống đều theo trục Y nên tra u theo độ cao Y bằng cách lấy mẫu */
const airU = (y: number) => {
  let best = 0;
  let d = 1e9;
  for (let i = 0; i <= 400; i++) {
    const p = AIR.getPointAt(i / 400);
    const e = Math.abs(p.y - y);
    if (e < d) {
      d = e;
      best = i / 400;
    }
  }
  return best;
};
export const U_GLOTTIS = airU(0.45);
export const U_TRACH_END = airU(-10.5);
/** Mỗi dòng chạy trong [a, b]; hạt đi từ u = from tới u = to của đường AIR */
export const AIR_FLOWS: AirFlow[] = [
  {a: 0.8, b: T.b1 - 0.6, cycle: 2.6, n: 7, from: 0, to: 1},
  {a: T.breathe - 0.3, b: E(3) + 0.3, cycle: 2.6, n: 6, from: 0, to: U_GLOTTIS + 0.1},
  {a: T.breath - 0.4, b: T.swallow4 - 0.2, cycle: 2.2, n: 6, from: 0, to: U_GLOTTIS + 0.14},
  {a: T.trachea + 0.5, b: E(6) + 0.2, cycle: 2.2, n: 7, from: U_GLOTTIS - 0.14, to: 1},
  {a: T.airIn - 0.1, b: E(10) + 0.2, cycle: 2.2, n: 6, from: 0, to: 1},
  {a: S(11) + 0.2, b: T.pause - 0.2, cycle: 2.4, n: 6, from: 0, to: 1},
  {a: E(11) + 0.2, b: E(11) + 3.0, cycle: 2.4, n: 6, from: 0, to: 1},
];
export const airK = (t: number, f: AirFlow) => sm(t, f.a, 0.3) * (1 - sm(t, f.b - 0.3, 0.3));

/* ---------- nhu động và vòng cơ ở cuối thực quản ---------- */
export const peristalsisAt = (t: number) => win(t, T.wave - 0.4, T.closeRing + 0.1, 0.3) * (t >= S(8) ? 1 : 0);
/** Vòng cơ dưới: 1 = đóng chặt */
export const lowerClosed = (t: number) => 1 - 0.85 * win(t, T.closeRing - 1.0, T.closeRing - 0.15, 0.25);
export const sphincterShow = (t: number) => win(t, T.ring - 0.3, E(8) + 0.2, 0.4);
/** Axit dạ dày: hạt vàng nảy lại ở vòng cơ dưới */
export const acidAt = (t: number) => win(t, T.acid - 0.4, E(8) + 0.1, 0.3);

/* ---------- cú ho: vật lọt nhầm trong khí quản được đẩy ra ---------- */
export type Crumb = {u: number; k: number};
export const crumbAt = (t: number): Crumb => {
  const a = airU(-2.0);
  const b = airU(-6.0);
  const mouth = airU(6.4);
  return {u: kf([[T.wrong, a - 0.02], [T.coughOut - 0.2, b], [T.coughOut + 0.1, b], [T.push9 + 1.2, U_GLOTTIS - 0.1], [E(9) - 0.5, mouth]], t), k: win(t, T.wrong - 0.2, E(9) - 0.2, 0.3)};
};
/** Hơi đẩy lên khi ho (hạt chạy ngược đường AIR) */
export const coughAt = (t: number) => win(t, T.coughOut - 0.1, T.coughOut + 1.6, 0.2);
