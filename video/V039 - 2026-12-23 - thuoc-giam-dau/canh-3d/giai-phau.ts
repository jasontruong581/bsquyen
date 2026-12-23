/* Giải phẫu và đường đi của V039 (vẽ bằng code, đơn vị cm, trục Y lên, +Z ra phía trước người, +X sang trái của người).
   Người đứng thẳng: đầu y ≈ 78–104, vai y ≈ 66, cơ hoành y ≈ 47, bụng y ≈ 6–46. Gan bên phải người (x âm), dạ dày bên trái (x dương),
   thận hai bên cột sống phía sau. Đây là hình minh hoạ giản lược, tỉ lệ chỉ để dễ nhìn.
   Đường A: viên thuốc đi từ miệng → thực quản → dạ dày → ruột non → tĩnh mạch cửa → gan → tim → động mạch đến chỗ sưng đau ở vai.
   Đường B: chất thuốc đã được gan biến đổi → tim → động mạch chủ → thận → niệu quản. */
import * as THREE from 'three';
import {T, clamp01, keyed, pchip} from './moc';

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const curveOf = (pts: THREE.Vector3[]) => {
  const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  c.arcLengthDivisions = 2000;
  return c;
};

/* ---------- một đường đi gồm các điểm mốc có tên, bán kính để rải hạt, và mốc quãng đường ---------- */
type Way = {n: string; p: THREE.Vector3; r: number};
export class Route {
  curve: THREE.CatmullRomCurve3;
  length: number;
  at: Record<string, number> = {};
  private rs: number[] = [];
  private rr: number[] = [];
  constructor(public ways: Way[]) {
    this.curve = curveOf(ways.map((w) => w.p));
    this.length = this.curve.getLength();
    const N = 6000;
    const sp = this.curve.getSpacedPoints(N);
    for (const w of ways) {
      let best = 0;
      let bd = Infinity;
      for (let i = 0; i <= N; i++) {
        const d = sp[i].distanceToSquared(w.p);
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      this.at[w.n] = (best / N) * this.length;
      this.rs.push(this.at[w.n]);
      this.rr.push(w.r);
    }
  }
  /** Điểm trên đường tại quãng đường s (cm) */
  pos(s: number, out = new THREE.Vector3()) {
    return this.curve.getPointAt(clamp01(s / this.length), out);
  }
  /** Bán kính rải hạt tại quãng đường s */
  rad(s: number) {
    const {rs, rr} = this;
    if (s <= rs[0]) return rr[0];
    for (let i = 1; i < rs.length; i++) {
      if (s <= rs[i]) {
        const k = (s - rs[i - 1]) / Math.max(1e-6, rs[i] - rs[i - 1]);
        return rr[i - 1] + (rr[i] - rr[i - 1]) * k;
      }
    }
    return rr[rr.length - 1];
  }
}

export const ROUTE_A = new Route([
  {n: 'hover', p: V(0, 88.6, 22), r: 0},
  {n: 'mouth', p: V(0, 86.5, 10.4), r: 0.5},
  {n: 'throat', p: V(0, 83, 3.2), r: 0.6},
  {n: 'eso1', p: V(0, 76, 1.0), r: 0.4},
  {n: 'eso2', p: V(0, 66, 0.6), r: 0.4},
  {n: 'eso3', p: V(0, 56, 0.2), r: 0.4},
  {n: 'eso4', p: V(0.6, 49, 0.6), r: 0.4},
  {n: 'cardia', p: V(2.8, 43.6, 1.0), r: 0.5},
  {n: 'st1', p: V(5.6, 40.5, 1.2), r: 2.2},
  {n: 'st2', p: V(6.8, 36, 1.8), r: 2.8},
  {n: 'st3', p: V(4.8, 32.5, 2.2), r: 2.4},
  {n: 'st4', p: V(0.5, 31, 2.4), r: 1.8},
  {n: 'st5', p: V(-3.5, 32, 2.2), r: 1.2},
  {n: 'pylorus', p: V(-6.5, 33, 1.8), r: 0.6},
  {n: 'duo1', p: V(-9.3, 30.5, 1.4), r: 0.6},
  {n: 'duo2', p: V(-10.3, 26.5, 1.0), r: 0.6},
  {n: 'row1a', p: V(-9, 23, 1.0), r: 0.6},
  {n: 'row1b', p: V(-4.5, 23, 1.2), r: 0.6},
  {n: 'abs', p: V(0, 23, 1.0), r: 0.7},
  {n: 'wall', p: V(0.3, 22.0, 0.2), r: 0.18},
  {n: 'smv0', p: V(0.7, 20.6, -1.2), r: 0.12},
  {n: 'smv1', p: V(0.9, 19.0, -1.7), r: 0.2},
  {n: 'smv2', p: V(0.6, 24, -1.95), r: 0.25},
  {n: 'smv3', p: V(-1.0, 29, -1.8), r: 0.25},
  {n: 'portal', p: V(-3.5, 33.5, -1.2), r: 0.25},
  {n: 'hilum', p: V(-6.5, 37, 0.3), r: 0.25},
  {n: 'liv1', p: V(-9.5, 39, 1.6), r: 0.5},
  {n: 'liv2', p: V(-13, 41, 3.0), r: 0.9},
  {n: 'liv3', p: V(-10, 43.5, 2.2), r: 0.6},
  {n: 'hepv', p: V(-6, 45, -1.2), r: 0.3},
  {n: 'ivc1', p: V(-3.4, 47, -3.0), r: 0.35},
  {n: 'ivc2', p: V(-2.5, 51, -3.2), r: 0.4},
  {n: 'heart', p: V(0.6, 55.5, 0.6), r: 0.7},
  {n: 'arch1', p: V(3.2, 58, 0.2), r: 0.4},
  {n: 'arch2', p: V(2.8, 64.5, -0.7), r: 0.4},
  {n: 'sub1', p: V(8, 65.2, -0.4), r: 0.25},
  {n: 'sub2', p: V(14.5, 64.8, 0.2), r: 0.22},
  {n: 'sub3', p: V(20, 63, 1.0), r: 0.2},
  {n: 'sh', p: V(22.0, 60, 2.7), r: 0.14},
  {n: 'tis', p: V(22.7, 58.6, 3.3), r: 0.1},
]);

export const ROUTE_B = new Route([
  {n: 'b0', p: V(-8, 41, 2.2), r: 1.4},
  {n: 'b1', p: V(-5, 45.5, -1.5), r: 0.3},
  {n: 'b2', p: V(-2.5, 50, -3.2), r: 0.35},
  {n: 'heart', p: V(0.6, 55.5, 0.6), r: 0.7},
  {n: 'b4', p: V(3.2, 58, 0.2), r: 0.4},
  {n: 'b5', p: V(2.4, 62.6, -1.2), r: 0.4},
  {n: 'b6', p: V(1.3, 54, -3.0), r: 0.4},
  {n: 'b7', p: V(1.2, 44, -3.6), r: 0.4},
  {n: 'b8', p: V(1.2, 37, -3.7), r: 0.4},
  {n: 'b9', p: V(4.8, 35, -4.1), r: 0.15},
  {n: 'kid', p: V(7.2, 34, -4.5), r: 1.0},
  {n: 'b11', p: V(5.6, 28, -3.6), r: 0.1},
  {n: 'b12', p: V(5.8, 18, -3.3), r: 0.1},
  {n: 'b13', p: V(4.6, 8, -2.7), r: 0.1},
  {n: 'b14', p: V(3.5, 1, -1.6), r: 0.1},
]);

/* ---------- dòng thời gian của viên thuốc dọc đường A: [giây, mốc] ---------- */
const A_TIME: [number, string][] = [
  [0, 'hover'],
  [0.7, 'hover'],
  [1.9, 'mouth'],
  [T.uc + 0.1, 'throat'],
  [T.uc + 1.5, 'eso2'],
  [T.thu + 1.1, 'eso3'],
  [T.daday - 0.1, 'cardia'],
  [T.daday + 0.9, 'st1'],
  [T.tan + 0.3, 'st2'],
  [T.hoa + 0.5, 'st3'],
  [T.ruot - 0.5, 'pylorus'],
  [T.ruot + 0.6, 'duo2'],
  [T.dien + 0.2, 'row1b'],
  [T.tham - 0.3, 'abs'],
  [T.tham + 0.45, 'wall'],
  [T.tham + 1.1, 'smv1'],
  [T.tinh - 0.1, 'smv2'],
  [T.tinh + 0.7, 'portal'],
  [T.ghe + 0.35, 'hilum'],
  [T.gan6 + 1.7, 'liv2'],
  [T.con - 0.3, 'hepv'],
  [T.dong + 0.3, 'ivc2'],
  [T.khap + 0.1, 'heart'],
  [T.khap + 0.75, 'arch2'],
  [T.theoMau + 0.95, 'sub2'],
  [T.sung + 0.1, 'sh'],
  [T.sung + 0.45, 'tis'],
];
const aS = A_TIME.map(([t, n]) => [t, ROUTE_A.at[n]] as [number, number]);
/** Quãng đường (cm) mà viên thuốc/đoàn hạt đã đi trên đường A lúc t */
export const sA = (t: number) => pchip(t, aS);

/* ---------- đoàn hạt chất đã biến đổi, đường B ---------- */
const B_TIME: [number, string][] = [
  [0, 'b0'],
  [T.gan10 - 0.3, 'b0'],
  [T.gan10 + 0.35, 'b1'],
  [T.gan10 + 0.9, 'heart'],
  [T.than10 - 0.55, 'b5'],
  [T.than10 + 0.1, 'b8'],
  [T.than10 + 0.55, 'b9'],
  [T.than10 + 1.0, 'kid'],
  [T.than10 + 1.9, 'b11'],
  [T.than10 + 3.6, 'b13'],
  [T.than10 + 5.2, 'b14'],
];
const bS = B_TIME.map(([t, n]) => [t, ROUTE_B.at[n]] as [number, number]);
export const sB = (t: number) => pchip(t, bS);

/* ---------- ruột non: các quai ruột xếp hàng ngang trong ổ bụng ---------- */
export const coilPoints = () => {
  const pts: THREE.Vector3[] = [V(-6.6, 33.2, 1.9), V(-9.3, 30.5, 1.4), V(-10.3, 26.5, 1.0), V(-9.4, 23.6, 1.0)];
  const rows = [23, 19, 15, 11, 7.5];
  rows.forEach((y, r) => {
    const dir = r % 2 === 0 ? 1 : -1;
    const x0 = dir > 0 ? -9 : 10.2;
    const x1 = dir > 0 ? 10.2 : -9.6;
    const n = 14;
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * (i / n);
      pts.push(r === 0 ? V(x, y, 1.0) : V(x, y + 0.35 * Math.sin(i * 1.3 + r), 1.2 + 0.7 * Math.sin(i * 0.9 + r * 2)));
    }
    if (r < rows.length - 1) {
      const xe = dir > 0 ? 11.4 : -10.8;
      pts.push(V(xe, y - 2, 1.4), V(xe, y - 4 + 0.4, 1.2));
    }
  });
  pts.push(V(4, 5, 1.0), V(6, 2.5, 0.6));
  return pts;
};

/* ---------- các mạch (điểm đường tâm) ---------- */
export const PT_TISSUE = V(22.7, 58.6, 3.3);
export const PT_NORMAL = V(0.34, 0.2, 0.92).normalize();
/** Tế bào chính ở mô sưng đau (toạ độ riêng của mô): nơi quay cận cảnh, phía dưới đầu mạch để mạch không xuyên qua tế bào */
export const HERO = {p: V(0.2, -0.95, 0), r: 0.62};

export const AORTA = [V(3.2, 57, 0.2), V(3.4, 61.5, -0.2), V(2.4, 65, -1.0), V(1.2, 64.2, -2.0), V(1.0, 59, -2.8), V(1.2, 50, -3.4), V(1.2, 36, -3.7), V(1.0, 22, -3.5), V(0.6, 8, -3.0)];
export const IVC = [V(-2.4, 7, -3.6), V(-2.5, 24, -3.7), V(-2.5, 40, -3.4), V(-2.5, 51, -3.2), V(-1.0, 54, -1.2), V(0.4, 54.8, 0.2)];
export const PORTAL = [V(-0.8, 26.5, -1.9), V(-1.0, 29, -1.8), V(-3.5, 33.5, -1.2), V(-6.5, 37, 0.3)];
export const SMV = [V(2.6, 9, -1.3), V(1.8, 14, -1.7), V(0.9, 19, -1.7), V(0.6, 24, -1.95), V(-0.8, 26.5, -1.9)];
export const BRANCHES = [
  [V(-8.5, 23, 1.0), V(-5, 21.5, -0.5), V(-1.5, 20.2, -1.5), V(0.9, 19.6, -1.7)],
  [V(8.5, 19, 1.0), V(6, 17.5, -0.2), V(3, 16.5, -1.2), V(1.7, 16.2, -1.7)],
  [V(-8, 15, 1.2), V(-4, 15.2, -0.5), V(-1, 15.4, -1.3), V(1.5, 15.4, -1.7)],
  [V(8, 11, 1.2), V(5, 11.4, -0.3), V(3, 11.4, -1.0), V(2.2, 11.2, -1.4)],
  [V(0, 23, 1.0), V(0.3, 22.0, 0.2), V(0.7, 20.6, -1.2), V(0.9, 19.2, -1.7)],
];
export const URETER_L = [V(5.0, 31.6, -4.0), V(5.8, 28, -3.6), V(5.8, 18, -3.3), V(4.6, 8, -2.7), V(3.5, 1, -1.6)];
export const URETER_R = URETER_L.map((p) => V(-p.x - 0.4, p.y + 0.8, p.z));
export const RENAL_A_L = [V(1.2, 36.5, -3.7), V(3.2, 35.8, -3.9), V(5.0, 34.8, -4.2)];
export const RENAL_A_R = [V(1.2, 36.0, -3.7), V(-1.5, 35.2, -4.0), V(-4.2, 34.2, -4.4)];
export const ARM_ARTERY = [V(2.8, 64.5, -0.7), V(8, 65.2, -0.4), V(14.5, 64.8, 0.2), V(20, 63, 1.0), V(22.0, 60, 2.7), V(22.7, 58.6, 3.3)];

export const ESO = [V(0, 85, 4.5), V(0, 83, 3.2), V(0, 76, 1.0), V(0, 66, 0.6), V(0, 56, 0.2), V(0.6, 49, 0.6), V(2.8, 43.6, 1.0)];
export const STOMACH = [V(5.2, 46, 0.2), V(7.4, 41, 1.0), V(7.2, 36, 1.8), V(4.8, 32.4, 2.3), V(0.5, 31, 2.5), V(-3.6, 32, 2.3), V(-6.6, 33.2, 1.9)];
export const STOMACH_R = [0.9, 3.4, 4.3, 3.7, 3.0, 2.1, 1.1];

/* ---------- trạng thái chung theo thời gian ---------- */
/** Mức viêm ở vùng mô (đau): 1 = đỏ, sưng; hạ dần khi thuốc kháng viêm tới (s8); lại cao ở s9 (ví dụ paracetamol), dịu ở cuối s9 */
export const viemAt = (t: number) =>
  keyed(t, [
    [0, 0],
    [T.sung - 0.4, 0.15],
    [T.sung + 0.7, 1],
    [T.it - 0.1, 1],
    [T.diu + 0.4, 0.12],
    [T.para - 0.1, 0.12],
    [T.para + 0.9, 0.9],
    [T.ha - 0.2, 0.95],
    [T.ha + 1.7, 0.12],
  ]);
/** Gan quá tải (s11), hạ lại ở s14 */
export const quaTaiAt = (t: number) => keyed(t, [[0, 0], [T.tang - 0.4, 0], [T.tang + 0.7, 0.55], [T.ton - 0.4, 0.65], [T.ton + 0.5, 1], [T.van + 0.5, 0.85], [T.meo + 0.3, 0.45], [T.trung + 0.2, 0.9], [T.loet - 0.3, 0.05]]);

/** Mô sưng đau: hệ toạ độ riêng, gốc ở PT_TISSUE, trục z ra phía mặt da; đổi toạ độ riêng sang thế giới */
export const TISSUE_QUAT = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), PT_NORMAL);
export const tissueToWorld = (p: THREE.Vector3, out = new THREE.Vector3()) => out.copy(p).applyQuaternion(TISSUE_QUAT).add(PT_TISSUE);