/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): bộ phận nào đã được lắp, sóng âm, tín hiệu đi dọc đường dẫn,
   sóng trong ốc tai, mô hình phóng to tế bào lông, đầu xoay. Toạ độ cm theo hệ mô hình (xem hinh.ts); cả mô hình xoay quanh Z một góc PHI để đường dẫn chạy chéo xuống. */
import * as THREE from 'three';
import {S, E, T, kf, sm, win, clamp01} from './moc';
import {CANAL_PTS, COCH_C, DRUM_C, FOOT, INC_BODY, INC_TIP, MAL_HEAD, NERVE_PTS, BRAIN_C, VEST, cochPoint, nervePath, sampleCurve} from './hinh';

export const PHI = (-58 * Math.PI) / 180;
/** Vị trí của sân khấu phóng to (thế giới), xa mô hình chính */
export const STAGE = new THREE.Vector3(0, -16, 0);
const rotZ = new THREE.Matrix4().makeRotationZ(PHI);
/** Điểm trong hệ mô hình -> hệ thế giới */
export const toWorld = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z).applyMatrix4(rotZ);

/** Hiện trong mở đầu (cả chiếc tai đã lắp, nhìn trước) rồi tháo ra trước Bản 1 */
export const hookAt = (t: number) => 1 - sm(t, T.b1 - 0.55, 0.45);
/** Bộ phận hiện dần tại mốc t0 và ở lại */
const appear = (t: number, t0: number, d = 0.6) => Math.max(hookAt(t), sm(t, t0 - 0.1, d));
export const canalAt = (t: number) => appear(t, T.canal);
export const drumAt = (t: number) => appear(t, T.drum);
export const cavityAt = (t: number) => appear(t, T.mid, 0.8);
export const malleusAt = (t: number) => appear(t, T.malleus, 0.5);
export const incusAt = (t: number) => appear(t, T.incus, 0.5);
export const stapesAt = (t: number) => appear(t, T.stapes, 0.5);
export const cochAt = (t: number) => appear(t, T.coch, 0.7);
/** Mực dịch trong ốc tai (0..1, đổ đầy từ đáy tới đỉnh) */
export const fluidAt = (t: number) => Math.max(hookAt(t), sm(t, T.fluid - 0.1, 1.5));
export const vestAt = (t: number) => appear(t, T.loops, 0.5);
export const loopsAt = (t: number, i: number) => appear(t, T.loops + 0.25 + i * 0.4, 0.6);
export const nerveAt = (t: number) => appear(t, T.nerve, 0.8);
export const brainAt = (t: number) => appear(t, T.brain - 0.4, 0.9);

/** Nhấp nháy sáng nhẹ khi một bộ phận vừa được lắp */
export const flash = (t: number, t0: number) => (t < t0 || t > t0 + 1.6 ? 0 : Math.sin(((t - t0) / 1.6) * Math.PI) * (0.6 + 0.4 * Math.sin((t - t0) * 9)));

/* ---------- sân khấu phóng to: tế bào lông trên màng đáy ---------- */
export const stage1 = (t: number) => win(t, T.hair - 0.9, E(6) + 0.5, 0.2);
export const stage2 = (t: number) => win(t, S(10) - 0.2, S(11) - 0.15, 0.2);
/** Khoảng thời gian máy quay đang ở sân khấu: [bắt đầu bay đến, bay về xong] */
export const STAGE_WINDOWS: [number, number][] = [
  [T.hair - 0.9, E(6) + 0.65],
  [S(10) - 0.15, S(11) - 0.1],
];
export const onStage = (t: number) => STAGE_WINDOWS.some(([a, b]) => t >= a + 0.9 && t <= b - 0.9);
/** Biên độ sóng trên màng đáy: nhẹ ở Bản 5, mạnh khi nói về âm thanh quá lớn */
export const stageAmp = (t: number) => {
  if (t < S(8)) return 0.06 + 0.07 * sm(t, T.ride - 0.2, 0.6);
  return kf([[S(10), 0.07], [T.loud + 0.6, 0.3]], t);
};
/** Mức tế bào lông bị tổn thương (0..1) */
export const stageDamage = (t: number) => sm(t, T.die - 0.3, 2.2);
/** Mức tế bào lông "bật" tín hiệu điện ở Bản 5 */
export const stageSignal = (t: number) => sm(t, T.convert - 0.2, 0.6) * (1 - sm(t, E(6) + 0.1, 0.4));

/* ---------- sóng âm bên ngoài và trong ống tai ---------- */
/** Độ lớn của âm thanh (0..1) quyết định kích cỡ, màu và độ dày các vòng sóng */
export const loudAt = (t: number) => {
  if (t >= S(11) - 0.1 && t < T.longer - 0.1) return 0.25;
  if (t >= T.longer - 0.1 && t < S(12)) return 1;
  if (t >= S(12) && t < S(14)) return 0.6;
  return 0.45;
};
export const ringsK = (t: number) =>
  win(t, 0.15, T.b1 - 0.5, 0.35) +
  win(t, T.enter - 0.5, E(3) + 0.4, 0.4) +
  win(t, S(9) - 0.2, T.pCanal + 1.2, 0.4) +
  win(t, S(11) - 0.15, E(13) + 0.3, 0.4);

/* ---------- đường dẫn của một tín hiệu: sóng âm (xanh) rồi tín hiệu điện (vàng) ---------- */
const outside = new THREE.Vector3(-3.6, -0.1, -0.16);
const bones = [new THREE.Vector3(3.5, -0.46, 0), new THREE.Vector3(3.5, 0.05, 0.01), MAL_HEAD, INC_BODY, INC_TIP, FOOT];
const coch = Array.from({length: 41}, (_, i) => cochPoint(i / 40));
const canal = sampleCurve(CANAL_PTS, 20);
/** Các điểm mốc của đường dẫn; chỉ số liên tục: 0 ngoài tai, 1 miệng ống, 2 màng nhĩ, 3 bàn đạp, 4 đỉnh ốc tai, 5 gốc dây, 6 cuối dây, 7 não */
const segs: THREE.Vector3[][] = [
  [outside, CANAL_PTS[0]],
  canal,
  bones,
  coch,
  [coch[coch.length - 1], NERVE_PTS[0]],
  nervePath(),
  [NERVE_PTS[NERVE_PTS.length - 1], BRAIN_C.clone().add(new THREE.Vector3(-0.7, -0.5, 0))],
];
const segLen = (pts: THREE.Vector3[]) => pts.slice(1).reduce((s, p, i) => s + p.distanceTo(pts[i]), 0);
const segLens = segs.map(segLen);
export const pathPoint = (m: number): THREE.Vector3 => {
  const i = Math.max(0, Math.min(segs.length - 1, Math.floor(m)));
  const f = clamp01(m - i);
  const pts = segs[i];
  let rest = f * segLens[i];
  for (let k = 1; k < pts.length; k++) {
    const l = pts[k].distanceTo(pts[k - 1]);
    if (rest <= l || k === pts.length - 1) return pts[k - 1].clone().lerp(pts[k], l > 0 ? Math.min(1, rest / l) : 0);
    rest -= l;
  }
  return pts[pts.length - 1].clone();
};

type Run = {a: number; b: number; m0: number; m1: number; keys?: [number, number][]};
const RUNS: Run[] = [
  {a: 0.5, b: 5.7, m0: 0, m1: 7},
  {a: T.enter, b: T.nothing + 0.5, m0: 0, m1: 2},
  {a: T.wave2 - 0.1, b: T.vib + 0.1, m0: 0, m1: 2},
  {a: T.chain - 0.2, b: T.chain + 1.9, m0: 2, m1: 3},
  {a: T.ripple - 0.1, b: T.ripple + 2.4, m0: 3, m1: 4},
  {a: T.carry - 0.2, b: T.brain + 0.5, m0: 5, m1: 7},
  {a: T.pCanal - 0.4, b: T.hear + 0.3, m0: 0, m1: 7, keys: [[T.pCanal - 0.4, 0], [T.pCanal + 0.15, 1], [T.pDrum, 2], [T.pCoch - 0.4, 3], [T.pCoch + 0.55, 4], [T.pBrain + 0.1, 5], [T.pBrain + 0.8, 6], [T.hear + 0.3, 7]]},
];
const lin = (keys: [number, number][], t: number) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i];
    const [b, vb] = keys[i + 1];
    if (t < b) return va + ((vb - va) * (t - a)) / (b - a);
  }
  return keys[keys.length - 1][1];
};
export type Orb = {pos: THREE.Vector3; k: number; m: number; gold: number};
/** Hạt sáng chạy dọc đường dẫn lúc t (hoặc null) */
export const orbAt = (t: number): Orb | null => {
  const r = RUNS.find((x) => t >= x.a - 0.1 && t <= x.b + 0.6);
  if (!r) return null;
  const m = r.keys ? lin(r.keys, t) : r.m0 + (r.m1 - r.m0) * sm(t, r.a, r.b - r.a);
  const k = sm(t, r.a - 0.1, 0.2) * (1 - sm(t, r.b + 0.1, 0.45));
  if (k < 0.01) return null;
  return {pos: pathPoint(m), k, m, gold: sm(m, 3.6, 0.9)};
};

/** Sóng chạy trong ốc tai: vị trí u (0 đáy .. 1 đỉnh) và độ mạnh */
const COCH_RUNS: [number, number][] = [[T.ripple, T.ripple + 2.4], [T.pCoch - 0.2, T.pCoch + 0.8]];
export const cochWave = (t: number) => {
  for (const [a, b] of COCH_RUNS) if (t >= a - 0.2 && t <= b + 0.5) return {u: clamp01((t - a) / (b - a)), k: sm(t, a - 0.2, 0.3) * (1 - sm(t, b, 0.5))};
  return {u: 0, k: 0};
};

/** Độ rung của màng nhĩ và ba xương (biên độ 0..1) */
export const vibAmp = (t: number) =>
  Math.max(
    sm(t, T.wave2 + 0.3, 0.3) * (1 - sm(t, T.nothing + 4.6, 0.5)) * (t > T.wave2 ? 1 : 0),
    sm(t, T.chain - 0.2, 0.3) * (1 - sm(t, E(4) + 0.3, 0.5)),
    sm(t, T.pDrum - 0.2, 0.2) * (1 - sm(t, T.pCoch, 0.4)),
    sm(t, T.longer - 0.2, 0.3) * 0.3 * (1 - sm(t, E(12), 0.4)),
  );

/* ---------- đầu xoay (Bản 6) ---------- */
export const yawAt = (t: number) => ((kf([[T.rotate - 0.3, 0], [T.rotate + 0.7, 26], [T.rotate + 1.6, -20], [T.balance + 0.5, 0]], t) * Math.PI) / 180);
export const fluidDots = (t: number) => win(t, T.rotate - 0.1, T.balance + 1.0, 0.3);

export const CAMERA_PIVOT = toWorld(VEST.x, VEST.y, VEST.z);
export const _used = [DRUM_C, COCH_C, S, T];


