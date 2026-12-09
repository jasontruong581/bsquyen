/* Trạng thái theo thời gian của V018, tính từ mốc lời đọc (moc.ts): đốt sống rơi vào chồng, khe đĩa đệm mở ra, đường cong chữ S (kappa), gù lưng (sigma),
   độ trong suốt, các vùng được tô nhấn, và hành trình của "Đốt-đốt", nhân vật là một đốt sống nhỏ có mặt. Mọi hàm thuần theo t. */
import * as THREE from 'three';
import {SPECS, V} from './cot-song';
import {S, E, T, clamp01, kf, sm, smooth, win} from './moc';
import {cameraAt} from './may-quay';

/* ---------- chồng 24 đốt: rơi từ trên xuống, từ đốt thấp nhất lên ---------- */
export const STACK0 = T.n24 - 0.6;
export const STACK_STEP = 0.085;
export const stackT = (i: number) => STACK0 + (23 - i) * STACK_STEP;
export const dropOffset = (t: number, i: number) => {
  const p = clamp01((t - stackT(i)) / 0.5);
  return 11 * (1 - smooth(p)) ** 2;
};

/* ---------- khe đĩa đệm: các đốt đang dính sát nhau, rồi tách ra cho đĩa chèn vào (g: 0 = sát, 1 = có đĩa) ---------- */
export const DISC0 = T.disc - 2.4;
export const gapAt = (t: number) => sm(t, DISC0 - 0.3, 1.4);
export const discPopAt = (i: number) => DISC0 + 0.12 + i * 0.045;
/** Dịch lên của đốt i khi các khe chưa mở hết (đỉnh C1 đứng yên) */
export const CUM_DH = SPECS.map((_, i) => SPECS.slice(0, i).reduce((s, x) => s + x.dh, 0));
export const CUM_DH_ALL = SPECS.reduce((s, x) => s + x.dh, 0);

/* ---------- đường cong và gù lưng ---------- */
export const kappaAt = (t: number) => {
  const k = sm(t, T.curve - 0.3, 1.9);
  const wob = t > T.curve + 1.6 && t < T.lig - 0.4 ? 0.03 * Math.sin((t - T.curve - 1.6) * 7) * Math.exp(-(t - T.curve - 1.6) * 1.4) : 0;
  return t >= T.lig - 0.4 ? 1 : k + wob;
};
export const sigmaAt = (t: number) => sm(t, T.badPosture - 0.2, 1.8) * (1 - sm(t, T.standUp - 0.1, 1.4));

/* ---------- trong suốt để nhìn xuyên thấy dây chằng và tủy sống ---------- */
export const ghostAt = (t: number) => Math.max(win(t, S(8) - 0.2, S(9) + 0.1, 0.5), win(t, S(10) - 0.3, S(13) + 0.1, 0.5));
/** Cơ bao ngoài hiện trong s9 rồi lui đi để thấy ống sống */
export const musclesAt = (t: number) => win(t, T.muscles - 0.3, S(10) - 0.15, 0.5);
/** Cột sống chỉ còn xương và đĩa ở cảnh ngồi sai tư thế */
export const bareAt = (t: number) => sm(t, S(13) - 0.1, 0.5) * (1 - sm(t, T.party - 0.8, 0.5));

/* ---------- tô nhấn ---------- */
const inW = (t: number, a: number, b: number) => (t >= a && t < b ? 1 : 0);
/** Vùng đốt đang được đếm ở s3 (7 cổ - 12 ngực - 5 thắt lưng) */
export const regionHi = (t: number, reg: 'c' | 't' | 'l') => {
  if (reg === 'c') return inW(t, T.n7 - 0.1, T.n12 - 0.2);
  if (reg === 't') return inW(t, T.n12 - 0.1, T.n5 - 0.3);
  return inW(t, T.n5 - 0.1, S(4) - 0.2);
};
export const discHi = (t: number, reg: 'c' | 't' | 'l') => (reg === 'l' ? inW(t, T.thick - 0.3, T.neckDisc - 0.1) : reg === 'c' ? inW(t, T.neckDisc - 0.1, E(5) + 0.3) : 0);
export const l1Hi = (t: number) => inW(t, T.endL1 + 0.8, S(11));
/** Xương cọ vào xương: mức tím 0..1 và độ rung */
export const rubAt = (t: number) => win(t, T.rub - 0.2, DISC0 + 0.05, 0.3);

/* ---------- Đốt-đốt: nhân vật ---------- */
export const MASC0 = V(0, -13.4, 1.2);
const REST_X = 810;
const REST_DIST = 23;
const restX = (t: number) => kf([[S(12) - 0.3, REST_X], [S(12) + 0.3, 810], [S(13) - 0.3, 810], [S(13) + 0.3, REST_X], [S(14) - 0.3, REST_X], [S(14) + 0.3, 810], [T.party - 0.6, 810], [T.party - 0.1, REST_X]], t);
const restY = (t: number) => kf([[S(12) - 0.3, 1000], [S(12) + 0.3, 780], [S(13) - 0.3, 780], [S(13) + 0.3, 1000], [S(14) - 0.3, 1000], [S(14) + 0.3, 780], [T.party - 0.6, 780], [T.party - 0.1, 1000]], t);
const restDist = (t: number) => REST_DIST + 0 * t;
export const restAt = (t: number) => {
  const c = cameraAt(t);
  const th = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
  const nx = (restX(t) / 1080) * 2 - 1;
  const ny = 1 - (restY(t) / 1920) * 2;
  const d = restDist(t);
  return c.eye.clone().add(V(nx * th * (1080 / 1920) * d, ny * th * d, -d).applyQuaternion(c.quat));
};

const hop = (a: THREE.Vector3, b: THREE.Vector3, f: number, h: number) => a.clone().lerp(b, smooth(f)).add(V(0, h * Math.sin(Math.PI * f), 0.3 * Math.sin(Math.PI * f)));
const JUMPS = [T.n24 - 0.5, T.n7 - 0.2, T.n12 - 0.2, T.n5 - 0.2, T.disc - 0.3, T.thick - 0.3, T.sacrum - 0.3, T.curve - 0.2, T.lig - 0.3, T.muscles - 0.3, T.cord - 0.3, T.n31 - 0.3, T.standUp - 0.2];

export type MascState = {p: THREE.Vector3; s: number; mood: 'vui' | 'tinh' | 'ngac' | 'lo' | 'mung'; rotX: number; rotY: number; squash: number};
const MS_HOOK = 1.25;
const MS_REST = 0.5;

export const mascAt = (t: number): MascState => {
  const c = cameraAt(t);
  const o: MascState = {p: MASC0.clone(), s: MS_HOOK, mood: 'vui', rotX: 0, rotY: 0, squash: 1};
  if (t < S(3)) {
    // rơi xuống nảy vài nhịp
    const f = clamp01((t - 0.15) / 0.7);
    const bounce = f < 1 ? 11 * (1 - smooth(f)) ** 2 : 0.18 * Math.abs(Math.sin((t - 0.85) * 2.4)) * Math.exp(-(t - 0.85) * 0.35);
    o.p.y += bounce;
    o.squash = 1 + 0.12 * Math.exp(-(t - 0.85) * 5) * Math.sin((t - 0.85) * 18) * (t > 0.85 ? 1 : 0);
    if (t < 0.15) o.s = 0;
    // s2: cố cúi, cố xoay mà không được
    const a = T.cannot;
    const env = win(t, a, S(3) - 0.2, 0.2);
    if (env > 0) {
      const tt = t - a;
      o.rotX = 0.22 * env * Math.sin(tt * 6) * (t < T.cannot + 1.5 ? 1 : 0.3);
      o.rotY += 0.28 * env * Math.sin(tt * 4.6 + 1.2) * (t > T.cannot + 1.4 ? 1 : 0.3);
      o.mood = 'lo';
    }
    if (t > T.vertebra - 0.3 && t < T.cannot) o.mood = 'tinh';
    if (t >= S(3) - 0.5) o.mood = 'vui';
    return o;
  }
  const REST = restAt(t);
  const f = clamp01((t - S(3) - 0.1) / 0.9);
  if (f < 1) {
    o.p = hop(MASC0, REST, f, 2.6);
    o.s = MS_HOOK + (MS_REST - MS_HOOK) * smooth(f);
    o.rotX = 0;
    o.rotY = 0;
    return o;
  }
  let j = 0;
  for (const a of JUMPS) j += 0.34 * Math.sin(Math.PI * clamp01((t - a) / 0.5));
  o.p = REST.clone().add(V(0, 0.06 * Math.abs(Math.sin(t * 2.8)) + j, 0));
  o.s = MS_REST;
  o.rotY = 0;
  if (t >= T.party) {
    o.p = REST.clone().add(V(0.5, 0.6 * Math.abs(Math.sin((t - T.party) * 4)), 0.3));
    o.s = MS_REST * 1.15;
    o.mood = 'mung';
  } else if (t >= T.badPosture && t < T.standUp) o.mood = 'lo';
  else if (t >= T.standUp && t < T.standUp + 2.5) o.mood = 'mung';
  return o;
};
