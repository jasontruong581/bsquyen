/* Hình vẽ bằng code của tai giữa, tai trong và đường dẫn tới não (hình minh hoạ, không phải giải phẫu chính xác): ống tai, màng nhĩ, ba xương nhỏ, ốc tai,
   tiền đình và ba ống bán khuyên, dây thần kinh thính giác, não, và mô hình phóng to "tế bào lông trên màng đáy".
   Toạ độ cm, X = từ vành tai vào trong đầu, Y = lên, Z = ra phía trước; gốc ở tâm hộp bao của vành tai phải thật (BodyParts3D). */
import * as THREE from 'three';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/* ---------- ống có bán kính đổi dọc đường (dùng cho ống tai, ốc tai, dây thần kinh...) ---------- */
export type TubeOpts = {radial?: number; a0?: number; a1?: number; up?: THREE.Vector3; caps?: boolean};

/** Quét tiết diện tròn dọc các điểm pts với bán kính radii[i]; a0..a1 là cung góc quanh trục (mặc định kín); up định hướng góc 0 */
export const buildTube = (pts: THREE.Vector3[], radii: number[], o: TubeOpts = {}) => {
  const radial = o.radial ?? 14;
  const a0 = o.a0 ?? 0;
  const a1 = o.a1 ?? Math.PI * 2;
  const closed = Math.abs(a1 - a0 - Math.PI * 2) < 1e-6;
  const n = pts.length;
  const pos: number[] = [];
  const idx: number[] = [];
  let ref = (o.up ?? V(0, 0, 1)).clone().normalize();
  const cols = closed ? radial : radial + 1;
  for (let i = 0; i < n; i++) {
    const tan = pts[Math.min(n - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize();
    // chiếu ref vuông góc tan (vận chuyển song song)
    const nrm = ref.clone().sub(tan.clone().multiplyScalar(ref.dot(tan)));
    if (nrm.lengthSq() < 1e-8) nrm.copy(Math.abs(tan.y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0)).sub(tan.clone().multiplyScalar(tan.y));
    nrm.normalize();
    ref = nrm.clone();
    const bin = new THREE.Vector3().crossVectors(tan, nrm).normalize();
    for (let k = 0; k < cols; k++) {
      const a = a0 + ((a1 - a0) * k) / radial;
      const r = radii[i];
      pos.push(pts[i].x + r * (Math.cos(a) * nrm.x + Math.sin(a) * bin.x), pts[i].y + r * (Math.cos(a) * nrm.y + Math.sin(a) * bin.y), pts[i].z + r * (Math.cos(a) * nrm.z + Math.sin(a) * bin.z));
    }
  }
  for (let i = 0; i < n - 1; i++) {
    for (let k = 0; k < (closed ? radial : radial); k++) {
      const k2 = closed ? (k + 1) % radial : k + 1;
      const a = i * cols + k;
      const b = i * cols + k2;
      const c = (i + 1) * cols + k;
      const d = (i + 1) * cols + k2;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return {geometry: g, cols};
};

const smoothstep = (a: number, b: number, x: number) => {
  const p = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return p * p * (3 - 2 * p);
};
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Lấy mẫu đều một đường cong Catmull-Rom qua các điểm */
export const sampleCurve = (pts: THREE.Vector3[], n: number) => new THREE.CatmullRomCurve3(pts, false, 'centripetal').getSpacedPoints(n);

/* ---------- ống tai ---------- */
export const CANAL_PTS = [V(0.95, -0.12, -0.16), V(1.7, -0.08, -0.12), V(2.55, -0.18, -0.06), V(3.5, -0.36, 0)];
export const CANAL_R = (u: number) => lerp(0.4, 0.3, smoothstep(0, 0.35, u)) + 0.26 * smoothstep(0.8, 1, u);
export const makeCanal = () => {
  const pts = sampleCurve(CANAL_PTS, 40);
  const radii = pts.map((_, i) => CANAL_R(i / (pts.length - 1)));
  // cửa sổ cắt mở về phía +Z (người xem) để nhìn vào bên trong lòng ống
  return buildTube(pts, radii, {radial: 24, a0: 0.85, a1: Math.PI * 2 - 0.85, up: V(0, 0, 1)}).geometry;
};

/* ---------- màng nhĩ ---------- */
export const DRUM_C = V(3.5, -0.36, 0);
const DRUM_TILT = (40 * Math.PI) / 180;
/** Pháp tuyến màng nhĩ (hướng ra ngoài, xuống dưới) */
export const DRUM_N = V(-Math.cos(DRUM_TILT), -Math.sin(DRUM_TILT), 0);
export const DRUM_R = 0.6;
export const makeDrum = () => {
  const prof: THREE.Vector2[] = [];
  for (let i = 0; i <= 14; i++) {
    const u = i / 14;
    prof.push(new THREE.Vector2(DRUM_R * u, -0.14 * (1 - u * u) * (1 - 0.35 * u)));
  }
  return new THREE.LatheGeometry(prof, 40);
};
export const drumQuat = () => new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), DRUM_N);
export const makeDrumRim = () => new THREE.TorusGeometry(DRUM_R, 0.045, 10, 44);
export const makeUmbo = () => new THREE.SphereGeometry(0.06, 12, 10);

/* ---------- ba xương nhỏ (toạ độ cm trên mặt phẳng ảnh, hơi phóng to cho dễ nhìn) ---------- */
const MAL_PTS = [V(3.52, -0.5, 0), V(3.44, -0.18, 0.01), V(3.46, 0.12, 0.02), V(3.58, 0.4, 0.02)];
export const MAL_HEAD = V(3.66, 0.56, 0.02);
export const makeMalleus = () => {
  const pts = sampleCurve(MAL_PTS, 16);
  const radii = pts.map((_, i) => lerp(0.075, 0.05, smoothstep(0, 0.35, i / 15)) + 0.03 * smoothstep(0.7, 1, i / 15));
  return buildTube(pts, radii, {radial: 12}).geometry;
};
export const INC_BODY = V(4.02, 0.52, 0.02);
const INC_LONG = [V(4.0, 0.4, 0.02), V(4.08, 0.1, 0.02), V(4.14, -0.2, 0.02), V(4.2, -0.36, 0.02)];
const INC_SHORT = [V(4.06, 0.58, 0.02), V(4.2, 0.72, 0), V(4.32, 0.82, -0.02)];
export const makeIncusLong = () => {
  const pts = sampleCurve(INC_LONG, 12);
  return buildTube(pts, pts.map((_, i) => lerp(0.075, 0.045, i / 11)), {radial: 12}).geometry;
};
export const makeIncusShort = () => {
  const pts = sampleCurve(INC_SHORT, 8);
  return buildTube(pts, pts.map((_, i) => lerp(0.08, 0.05, i / 7)), {radial: 12}).geometry;
};
export const INC_TIP = V(4.22, -0.38, 0.02);
export const STAPES_HEAD = V(4.32, -0.38, 0.02);
export const FOOT = V(4.92, -0.4, 0.02);
const crus = (z: number) => sampleCurve([STAPES_HEAD.clone(), V(4.5, -0.38 + (z > 0 ? 0.04 : -0.04), z * 0.5), V(4.86, -0.4 + z * 0.35, z)], 10);
export const makeStapesCrus = (z: number) => {
  const pts = crus(z);
  return buildTube(pts, pts.map(() => 0.032), {radial: 8}).geometry;
};
export const makeFootplate = () => new THREE.SphereGeometry(1, 20, 14);

/* ---------- ốc tai: xoắn ốc, trục hướng ra phía người xem (+Z), đáy sát cửa sổ bầu dục ---------- */
export const COCH_C = V(5.95, -0.28, -0.12);
const COCH_TURNS = 2.6;
const COCH_R0 = 0.66;
const COCH_R1 = 0.14;
const COCH_H = 0.95;
export const cochPoint = (u: number) => {
  const th = Math.PI + u * COCH_TURNS * Math.PI * 2;
  const r = COCH_R0 * Math.pow(COCH_R1 / COCH_R0, u);
  return V(COCH_C.x + r * Math.cos(th), COCH_C.y + r * Math.sin(th), COCH_C.z + COCH_H * u * u * 0.6 + COCH_H * u * 0.4);
};
export const COCH_N = 150;
export const cochTubeR = (u: number) => lerp(0.25, 0.085, Math.pow(u, 0.8));
export const makeCochlea = (scale = 1) => {
  const pts = Array.from({length: COCH_N + 1}, (_, i) => cochPoint(i / COCH_N));
  return buildTube(pts, pts.map((_, i) => cochTubeR(i / COCH_N) * scale), {radial: 14, up: V(0, 0, 1)});
};

/* ---------- tiền đình và ba ống bán khuyên ---------- */
export const VEST = V(5.35, 0.58, -0.12);
const CANAL_BASIS: {e1: THREE.Vector3; e2: THREE.Vector3; r: number}[] = [
  {e1: V(Math.cos(0.7), 0, -Math.sin(0.7)), e2: V(0, 1, 0), r: 0.46},
  {e1: V(Math.cos(-0.88), 0, -Math.sin(-0.88)), e2: V(0, 1, 0), r: 0.5},
  {e1: V(0.62, 0, -0.78), e2: V(-0.3, 0.38, 0.88).normalize(), r: 0.4},
];
export const SC_COUNT = CANAL_BASIS.length;
const scPoint = (i: number, phi: number) => {
  const b = CANAL_BASIS[i];
  const c = VEST.clone().addScaledVector(b.e2, b.r * 0.92);
  return c.addScaledVector(b.e1, b.r * Math.cos(phi)).addScaledVector(b.e2, b.r * Math.sin(phi));
};
/** Điểm trên ống bán khuyên i, u = 0..1 dọc vòng */
export const scAt = (i: number, u: number) => scPoint(i, -Math.PI / 2 + 0.38 + u * (Math.PI * 2 - 0.76));
export const makeCanalLoop = (i: number, tubeR = 0.085) => {
  const n = 60;
  const pts = Array.from({length: n + 1}, (_, k) => scAt(i, k / n));
  return buildTube(pts, pts.map((_, k) => tubeR * (1 + 0.55 * smoothstep(0.0, 0.06, k / n) * (1 - smoothstep(0.06, 0.16, k / n)))), {radial: 12}).geometry;
};
export const ampullaPos = (i: number) => scAt(i, 0.03);

/* ---------- dây thần kinh thính giác và não ---------- */
export const NERVE_PTS = [V(5.95, -0.28, -0.3), V(6.5, -0.42, -0.34), V(7.5, -0.6, -0.24), V(8.7, -0.7, -0.08), V(10.5, -0.4, -0.05)];
export const nervePath = () => sampleCurve(NERVE_PTS, 60);
export const makeNerve = () => {
  const pts = nervePath();
  return buildTube(pts, pts.map((_, i) => lerp(0.12, 0.2, smoothstep(0, 1, i / 60))), {radial: 14}).geometry;
};
export const BRAIN_C = V(11.5, 1.1, -0.2);
export const makeBrain = () => {
  const ico = new THREE.IcosahedronGeometry(1, 22);
  ico.deleteAttribute('normal');
  ico.deleteAttribute('uv');
  const g = mergeVertices(ico);
  const p = g.getAttribute('position') as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const x = v.x;
    const y = v.y;
    const z = v.z;
    // nếp cuộn: tích các sóng sin theo ba hướng, kèm rãnh dọc giữa hai bán cầu
    const fold = Math.abs(Math.sin(5.2 * x + 2.1 * z) * Math.cos(4.4 * y - 1.3 * x)) + Math.abs(Math.sin(6.3 * z - 3.1 * y) * Math.sin(5.0 * x + y));
    const groove = -0.07 * Math.exp(-Math.pow(z / 0.07, 2)) * smoothstep(-0.2, 0.7, y);
    const k = 1 - 0.065 * fold + groove;
    v.set(x * 2.3 * k, y * 1.85 * k * (y < 0 ? 0.78 : 1), z * 2.0 * k);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
};
export const makeBrainstem = () => buildTube([V(0, 0.2, 0), V(0.05, -0.8, 0), V(0.0, -1.9, 0.05)], [0.5, 0.42, 0.34], {radial: 18}).geometry;

/* ---------- mô hình phóng to: tế bào lông trên màng đáy ---------- */
export const STAGE_LEN = 3.6;
export const STAGE_ROWS = [-0.2, 0.05, 0.3];
export const STAGE_N = 15;
/** Sóng chạy dọc màng đáy: độ lệch tại x (−L/2..L/2), thời gian t, biên độ amp */
export const waveAt = (x: number, t: number, amp: number) => amp * Math.sin(3.4 * x - 5.2 * t) * (0.5 + 0.5 * Math.sin(1.1 * x + 0.9));
export const makeMembrane = () => {
  const nx = 60;
  const g = new THREE.PlaneGeometry(STAGE_LEN, 1.15, nx, 1);
  g.rotateX(-Math.PI / 2);
  return g;
};




