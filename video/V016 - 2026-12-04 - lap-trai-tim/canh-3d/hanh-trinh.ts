/* Nhịp tim, độ trong suốt của vỏ tim, và hành trình của "Hồng-hồng" (một hồng cầu nhỏ, mạch xuyên suốt): đứng cạnh mô hình, nhảy mừng mỗi khi có bộ phận mới,
   rồi đi theo dòng máu qua từng buồng và từng van (xanh, nghèo oxy, lên phổi; đỏ lên rồi đi khắp cơ thể), quay lại nhảy mừng lúc chúc mừng.
   Mọi hàm thuần theo thời gian t, tính từ mốc lời đọc (moc.ts). */
import * as THREE from 'three';
import {FLOW, HEART_POS, VALVES, V, heartToWorld} from './giai-phau';
import {S, E, T, clamp01, kf, sm, smooth, win} from './moc';
import {cameraAt} from './may-quay';

export const PERIOD = 0.9;
const P_DEMO = 1.8;
const fr = (x: number) => x - Math.floor(x);
const w01 = (p: number, a: number, b: number, f: number) => smooth(clamp01((p - a) / f)) * (1 - smooth(clamp01((p - b) / f)));

/* ---------- nhịp tim ---------- */
/** Mức phồng theo nhịp "tùm - tùm" (0..1): đập nhẹ ở đoạn mở đầu, nghỉ lúc lắp, đập thật từ lúc nút xoang phát tín hiệu xong */
export const thump = (t: number) => {
  const hook = t < S(2) - 0.35;
  if (!hook && t < T.beat) return 0;
  const ramp = hook ? 1 : sm(t, T.beat - 0.05, 0.25);
  const p = fr((hook ? t : t - T.beat) / PERIOD);
  const lub = Math.exp(-(((p - 0.1) / 0.07) ** 2));
  const dub = 0.55 * Math.exp(-(((p - 0.4) / 0.07) ** 2));
  return ramp * (lub + dub);
};

/** Pha chu kỳ của van: trước lúc tim đập thật, van mở đóng chậm (1,8 giây) để minh họa; sau đó theo nhịp 0,9 giây */
const phaseAt = (t: number) => {
  const t0 = T.tri - 0.6;
  return t < T.beat ? (t - t0) / P_DEMO : (T.beat - t0) / P_DEMO + (t - T.beat) / PERIOD;
};
/** Độ mở của van nhĩ - thất (av) và van ở cửa ra (sl): tâm thất co thì van cửa ra mở, van nhĩ - thất đóng */
export const cycleAt = (t: number) => {
  const p = fr(phaseAt(t));
  return {p, sl: w01(p, 0.08, 0.45, 0.06), av: 1 - w01(p, 0.04, 0.47, 0.05)};
};

/* ---------- vỏ tim trong suốt (để thấy buồng, van, dòng máu) hay đặc (để thấy ống lớn, mạch vành) ---------- */
export const ghostAt = (t: number) => Math.max(win(t, T.oneCavity - 0.5, S(10) - 0.2, 0.5), win(t, S(13) - 0.35, S(15) - 0.2, 0.5));
/** Cảnh bổ ngang để thấy thành dày - mỏng */
export const cutAt = (t: number) => win(t, T.thickQ - 0.35, S(7) - 0.15, 0.45);
/** Dòng máu chảy qua các buồng */
export const flowAt = (t: number) => win(t, T.beat - 0.2, S(15) - 0.25, 0.5);

/* ---------- Hồng-hồng ---------- */
/** Chỗ đứng của nhân vật cố định trên màn hình (góc dưới trái, trên phụ đề; nâng lên lúc tim thu nhỏ nhường chỗ cho bảng), đổi ra toạ độ thế giới theo camera */
const REST_X = 150;
const REST_DIST = 23;
const restX = (t: number) => kf([[S(15) - 0.3, REST_X], [S(15) + 0.3, 150], [T.party - 0.8, 150], [T.party - 0.2, REST_X]], t);
const restScale = (t: number) => kf([[S(15) - 0.3, 1], [S(15) + 0.3, 0.82], [T.party - 0.8, 0.82], [T.party - 0.2, 1]], t);
const restY = (t: number) => kf([[S(15) - 0.3, 1000], [S(15) + 0.3, 790], [T.party - 0.8, 790], [T.party - 0.2, 1000]], t);
const HEART_MID = heartToWorld(V(0, 1.2, 0));
/** Khi camera áp sát tim, nhân vật đứng gần camera hơn (trước tim, không lọt ra sau vỏ trong suốt) và thu nhỏ lại theo để cỡ trên màn hình giữ nguyên */
const restDist = (t: number) => Math.min(REST_DIST, cameraAt(t).eye.distanceTo(HEART_MID) * 0.62);
export const restAt = (t: number) => {
  const c = cameraAt(t);
  const th = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
  const nx = (restX(t) / 1080) * 2 - 1;
  const ny = 1 - (restY(t) / 1920) * 2;
  const d = restDist(t);
  return c.eye.clone().add(V(nx * th * (1080 / 1920) * d, ny * th * d, -d).applyQuaternion(c.quat));
};

const uNear = (c: THREE.Curve<THREE.Vector3>, p: THREE.Vector3) => {
  let best = 0;
  let bd = Infinity;
  for (let i = 0; i <= 400; i++) {
    const d = c.getPointAt(i / 400).distanceTo(p);
    if (d < bd) {
      bd = d;
      best = i / 400;
    }
  }
  return best;
};
const BLUE = FLOW.blueSvc;
const RED = FLOW.redRight;
const UB = {ra: uNear(BLUE, V(-1.85, 1.95, 0)), tri: uNear(BLUE, VALVES.tri.c), rv: uNear(BLUE, V(-1.35, 0.3, 0.55)), pul: uNear(BLUE, VALVES.pul.c), pa: uNear(BLUE, V(0.05, 3.9, 0.3))};
const UR = {la: uNear(RED, V(0.95, 1.9, -1.05)), mit: uNear(RED, VALVES.mit.c), lv: uNear(RED, V(0.8, 0.0, -0.15)), aor: uNear(RED, VALVES.aor.c), arch: uNear(RED, V(1.8, 4.6, -0.85))};

const BLUE_T0 = T.blueBlood - 0.1;
const BLUE_T1 = T.toLungs + 0.9;
const RED_T0 = T.lungO2 + 0.55;
const RED_T1 = E(14) + 0.1;
const RIDE_SCALE = 0.62;

const hop = (a: THREE.Vector3, b: THREE.Vector3, f: number, h: number) => a.clone().lerp(b, smooth(f)).add(V(0, h * Math.sin(Math.PI * f), 0.3 * Math.sin(Math.PI * f)));

export type CellState = {p: THREE.Vector3; s: number; mood: 'vui' | 'tinh' | 'ngac' | 'lo' | 'mung'; /** 1 = đỏ (giàu oxy), 0 = xanh (nghèo oxy) */ oxy: number; squash: number; tilt: number};

/** Các lúc có bộ phận mới nảy vào: Hồng-hồng nhảy mừng theo */
const JUMPS = [T.block - 0.3, T.septum - 0.2, T.atria - 0.5, T.vent - 0.3, T.thick - 0.4, T.tri - 0.2, T.mitral - 0.1, T.exits - 0.1, T.pipes, T.coronary - 0.2, T.node - 0.3];

export const cellAt = (t: number): CellState => {
  const REST = restAt(t);
  const OFF = REST.clone().add(V(-5, -0.6, 0.3));
  const K = (restDist(t) / REST_DIST) * restScale(t);
  const o: CellState = {p: REST.clone(), s: 0.95 * K, mood: 'vui', oxy: 1, squash: 1, tilt: 0};
  const in0 = T.build + 0.35;
  const in1 = T.build + 1.35;
  if (t < in0) {
    o.s = 0;
    return o;
  }
  if (t < in1) {
    const f = clamp01((t - in0) / (in1 - in0));
    o.p = hop(OFF, REST, f, 1.8);
    o.tilt = 0.5 * (1 - f) * Math.sin(f * 9);
    return o;
  }
  // đi theo dòng máu
  const h0 = S(13) + 0.1;
  const startBlue = heartToWorld(BLUE.getPointAt(0));
  if (t >= h0 && t < BLUE_T0) {
    o.p = hop(REST, startBlue, clamp01((t - h0) / (BLUE_T0 - h0)), 1.4);
    o.s = 0.95 * K - (0.95 * K - RIDE_SCALE) * smooth(clamp01((t - h0) / (BLUE_T0 - h0)));
    o.oxy = 1 - sm(t, T.blueBlood - 0.3, 0.5);
    return o;
  }
  if (t >= BLUE_T0 && t < BLUE_T1) {
    const u = kf([[BLUE_T0, 0], [T.ra, UB.ra], [T.triFlow, UB.tri], [T.rv, UB.rv], [T.pulFlow, UB.pul], [T.toLungs, UB.pa], [BLUE_T1, 1]], t);
    o.p = heartToWorld(BLUE.getPointAt(clamp01(u)));
    o.s = RIDE_SCALE * (1 - 0.7 * sm(t, BLUE_T1 - 0.35, 0.35));
    o.oxy = 0;
    o.squash = 1 + 0.06 * Math.sin(t * 7);
    return o;
  }
  if (t >= BLUE_T1 && t < RED_T0) {
    o.s = 0;
    return o;
  }
  if (t >= RED_T0 && t < RED_T1) {
    const u = kf([[RED_T0, 0], [T.la, UR.la], [T.mitFlow, UR.mit], [T.lv, UR.lv], [T.aorFlow, UR.aor], [T.bodyFlow, UR.arch], [RED_T1, 1]], t);
    o.p = heartToWorld(RED.getPointAt(clamp01(u)));
    o.s = RIDE_SCALE * (0.3 + 0.7 * sm(t, RED_T0, 0.35)) * (1 - 0.7 * sm(t, RED_T1 - 0.3, 0.3));
    o.oxy = sm(t, T.redden - 0.15, 0.5);
    o.squash = 1 + 0.06 * Math.sin(t * 7);
    return o;
  }
  if (t >= RED_T1 && t < S(15) + 0.9) {
    const f = clamp01((t - RED_T1) / (S(15) + 0.9 - RED_T1));
    o.p = hop(heartToWorld(RED.getPointAt(1)).add(V(0.6, 0.3, 1.0)), REST, f, 1.2);
    o.s = 0.95 * K * smooth(clamp01(f * 1.6));
    o.mood = 'mung';
    return o;
  }
  let j = 0;
  for (const a of JUMPS) j += 0.32 * Math.sin(Math.PI * clamp01((t - a) / 0.5));
  const bob = 0.06 * Math.abs(Math.sin(t * 2.8));
  o.p = REST.clone().add(V(0, bob + j, 0));
  if (t >= T.party) {
    o.p = REST.clone().add(V(0.4, 0.55 * Math.abs(Math.sin((t - T.party) * 4)), 0.3));
    o.s = 1.0 * K;
    o.mood = 'mung';
  }
  return o;
};

export const WORLD_HEART = HEART_POS;
