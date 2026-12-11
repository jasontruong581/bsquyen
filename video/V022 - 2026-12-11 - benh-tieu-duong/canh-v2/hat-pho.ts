/* Chuyển động các hạt glucose của "Phố tế bào" (hàm thuần theo giây t, không React): bữa ăn vỡ thành hạt, xếp hàng trước cửa mạch, vào lòng mạch,
   trôi tới cửa tế bào xếp hàng (cuối s2), rồi đường ứ kín sông (s4). Máy quay (may-quay.ts) cũng dùng hàm này để đi theo hạt đầu tiên. */
import {hinhThang, lerp, smooth, type Pt} from '../../src/dai/the-gioi/the-gioi-math';
import {T} from '../canh/moc';

export const R_HAT = 32;
/** mặt trên thành mạch = mặt đất bên trái (bàn ăn đặt trên đó) */
export const MAT_DAT = 680;
export const GY = MAT_DAT - R_HAT; // tâm hạt khi đứng trên đất
/** cửa mạch: lỗ trên thành mạch, hạt nhảy xuống đây */
export const LO_VAO = {x: -640, y: MAT_DAT + 6};
export const DOOR_X = 2500;

export const yLan = (lane: number) => (lane === 0 ? 1000 : 932);
export const xHang = (col: number) => 2450 - 76 * col;

export type HatHang = {i: number; col: number; lane: number};
export const HANG: HatHang[] = Array.from({length: 14}, (_, i) => ({i, col: i >> 1, lane: i & 1}));
/** sáu hạt đầu tách ra từ bữa ăn; tám hạt sau là đường trôi sẵn trong máu từ thượng nguồn */
export const SO_HAT_BUA = 6;

/** điểm xuất phát trên đĩa (khớp bố cục bữa ăn trong bua-an.tsx) */
export const NGUON_BUA = (i: number): Pt => ({x: -1600 + 42 * i, y: 500 + 8 * (i % 2)});
const spotX = (i: number) => -800 - 66 * i;
const tL = (i: number) => T.break + 0.05 * i;
const D_BAY = 1.3;
const tGo = (i: number) => T.toBlood + 0.18 * i;
const nHop = (i: number) => Math.max(2, Math.ceil((LO_VAO.x - spotX(i)) / 190));
const dHop = (i: number) => 0.3 * nHop(i);
const tF = (i: number) => tGo(i) + dHop(i);
/** giây hạt tới đúng chỗ trong hàng trước cửa nhà */
export const tToiHang = (i: number) => (i < SO_HAT_BUA ? 10.7 + 0.12 * i : 11.3 + 0.07 * (i - SO_HAT_BUA));
const bobHang = (t: number, i: number) => 2.5 * Math.sin((2 * Math.PI * t) / 2.6 + i);

export type ViTri = {x: number; y: number; s: number; nhin: Pt; bay: boolean} | null;

/** Vị trí hạt hàng chờ từ lúc vỡ khỏi bữa ăn tới khi nằm yên trong hàng trước cửa nhà (sau đó cảnh s3 tự tính khi cửa mở) */
export const viTriHat = (g: HatHang, t: number): ViTri => {
  const i = g.i;
  const xf = xHang(g.col);
  const yf = yLan(g.lane);
  const toi = tToiHang(i);
  if (t >= toi) {
    const knock = g.col === 0 ? 7 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * (t * 0.7 + g.lane * 0.31))), 6) : 0;
    return {x: xf + knock, y: yf + bobHang(t, i), s: 1, nhin: {x: 1, y: -0.25}, bay: false};
  }
  if (i < SO_HAT_BUA) {
    if (t < tL(i)) return null;
    const S = NGUON_BUA(i);
    const spot = spotX(i);
    if (t < tL(i) + D_BAY) {
      const u = (t - tL(i)) / D_BAY;
      const ease = u * (2 - u) * 0.35 + u * 0.65; // đi nhanh lúc đầu rồi chậm dần
      return {x: lerp(S.x, spot, ease), y: lerp(S.y, GY, u) - 190 * 4 * u * (1 - u), s: 0.3 + 0.7 * smooth((t - tL(i)) / 0.25), nhin: {x: 1, y: -0.5}, bay: true};
    }
    if (t < tGo(i)) return {x: spot, y: GY - 9 * Math.abs(Math.sin(Math.PI * (t * 1.4 + i * 0.3))), s: 1, nhin: {x: 1, y: -0.3}, bay: false};
    if (t < tF(i)) {
      const p = (t - tGo(i)) / dHop(i);
      return {x: lerp(spot, LO_VAO.x, p), y: GY - 62 * Math.abs(Math.sin(Math.PI * nHop(i) * p)), s: 1, nhin: {x: 1, y: 0}, bay: true};
    }
    const p = (t - tF(i)) / (toi - tF(i));
    const x0 = LO_VAO.x + 20;
    const x = x0 + (xf - x0) * hinhThang(p, 0.12, 0.2);
    const roi = smooth((t - tF(i)) / 0.6);
    return {x, y: lerp(GY, yf, roi) + 3 * Math.sin(t * 2.2 + i) * roi, s: 1, nhin: {x: 1, y: 0}, bay: true};
  }
  // thượng nguồn: đã chạy từ xa, chuyển làn ở 1,6 giây cuối
  const xs = xf - 4300;
  const x = xs + (xf - xs) * hinhThang(t / toi, 0.05, 0.2);
  const yUp = g.lane ? 800 : 862;
  const m = smooth((t - (toi - 1.1)) / 0.8);
  return {x, y: lerp(yUp, yf, m) + 4 * Math.sin(t * 1.7 + i), s: 1, nhin: {x: 1, y: 0}, bay: true};
};

/** hạt đầu tiên (hạt được máy quay đi theo) */
export const viTriHatDau = (t: number): Pt => {
  const v = viTriHat(HANG[0], t);
  return v ? {x: v.x, y: v.y} : NGUON_BUA(0);
};

/* ---------- đường ứ kín sông (s4) ---------- */
export const SO_COT_U = 30;
export const SO_HANG_U = 5;
export type HatU = {n: number; c: number; r: number};
export const HAT_U: HatU[] = Array.from({length: SO_COT_U * SO_HANG_U}, (_, n) => ({n, c: Math.floor(n / SO_HANG_U), r: n % SO_HANG_U}));
export const T_U = {tu: 25.9, buoc: 0.09};
const D_U = 2.0;
const QUANG_U = 1500;
export const xU = (h: HatU) => 2440 - 66 * h.c - (h.r % 2) * 33;
export const yU = (h: HatU) => 760 + 62 * h.r;
const tToiU = (h: HatU) => T_U.tu + T_U.buoc * h.c + 0.03 * h.r;

/** vị trí hạt ứ tại giây t; null khi chưa tới; op là độ hiện (hiện dần lúc mới vào khung) */
export const viTriHatU = (h: HatU, t: number) => {
  const toi = tToiU(h);
  const t0 = toi - D_U;
  if (t < t0) return null;
  const xf = xU(h);
  const x = t >= toi ? xf : xf - QUANG_U + QUANG_U * hinhThang((t - t0) / D_U, 0.03, 0.25);
  return {x, y: yU(h) + 3 * Math.sin(t * 2 + h.n), op: smooth((t - t0) / 0.4)};
};

/** mức nước ngả hổ phách 0..1 */
export const moHoPhach = (t: number) => smooth((t - 26.4) / 2.6);
