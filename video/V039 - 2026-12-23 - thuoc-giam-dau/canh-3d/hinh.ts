/* Hình học vẽ bằng code của V039 (không tải mô hình ngoài). Lưới tham số Luoi và khung dọc đường cong lấy từ V035 (cùng khuôn);
   ở đây thêm ống có bán kính phụ thuộc (vị trí, góc), thân người, quả thận, lá gan, tim. Mọi lưới dựng một lần; khung nào cũng dựng độc lập. */
import * as THREE from 'three';
import {curveOf} from './giai-phau';

/* ---------- phần dùng chung với khuôn V035: số ngẫu nhiên có hạt giống, khung dọc đường cong, lưới đỉnh cập nhật được ---------- */
export const mulberry = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* ---------- khung tham chiếu dọc một đường cong (parallel transport, ổn định giữa các khung hình) ---------- */
export type Frames = {T: THREE.Vector3[]; N: THREE.Vector3[]; B: THREE.Vector3[]};
const REF = new THREE.Vector3(0, 0, 1);
const REF2 = new THREE.Vector3(1, 0, 0);
export const makeFrames = (pts: THREE.Vector3[], out?: Frames): Frames => {
  const n = pts.length;
  const f = out ?? {T: Array.from({length: n}, () => new THREE.Vector3()), N: Array.from({length: n}, () => new THREE.Vector3()), B: Array.from({length: n}, () => new THREE.Vector3())};
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    f.T[i].subVectors(b, a).normalize();
  }
  // pháp tuyến đầu: hướng tham chiếu cố định bị gỡ thành phần dọc ống
  const ref = Math.abs(f.T[0].dot(REF)) > 0.9 ? REF2 : REF;
  f.N[0].copy(ref).addScaledVector(f.T[0], -ref.dot(f.T[0])).normalize();
  f.B[0].crossVectors(f.T[0], f.N[0]);
  for (let i = 1; i < n; i++) {
    // quay khung trước theo góc giữa hai tiếp tuyến liên tiếp
    const axis = new THREE.Vector3().crossVectors(f.T[i - 1], f.T[i]);
    const s = axis.length();
    f.N[i].copy(f.N[i - 1]);
    if (s > 1e-6) {
      axis.divideScalar(s);
      const ang = Math.atan2(s, f.T[i - 1].dot(f.T[i]));
      f.N[i].applyAxisAngle(axis, ang);
    }
    f.N[i].addScaledVector(f.T[i], -f.N[i].dot(f.T[i])).normalize();
    f.B[i].crossVectors(f.T[i], f.N[i]);
  }
  return f;
};

/* ---------- lưới (rows × cols) có thể cập nhật đỉnh, tự tính pháp tuyến ---------- */
export class Luoi {
  geo = new THREE.BufferGeometry();
  pos: Float32Array;
  nor: Float32Array;
  col?: Float32Array;
  constructor(public rows: number, public cols: number, withColor = false) {
    const n = rows * cols;
    this.pos = new Float32Array(n * 3);
    this.nor = new Float32Array(n * 3);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3));
    if (withColor) {
      this.col = new Float32Array(n * 3).fill(1);
      this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    }
    const idx: number[] = [];
    for (let i = 0; i < rows - 1; i++)
      for (let j = 0; j < cols - 1; j++) {
        const a = i * cols + j;
        const b = a + 1;
        const c = a + cols;
        const d = c + 1;
        idx.push(a, b, c, b, d, c); // mặt trước hướng ra ngoài, khớp pháp tuyến tính trong finish()
      }
    this.geo.setIndex(idx);
    // lưới thay đổi từng khung: không cắt theo khung nhìn
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 40, 0), 1000);
  }
  set(i: number, j: number, p: THREE.Vector3) {
    const k = (i * this.cols + j) * 3;
    this.pos[k] = p.x;
    this.pos[k + 1] = p.y;
    this.pos[k + 2] = p.z;
  }
  setColor(i: number, j: number, r: number, g: number, b: number) {
    const k = (i * this.cols + j) * 3;
    this.col![k] = r;
    this.col![k + 1] = g;
    this.col![k + 2] = b;
  }
  /** Gọi sau khi đặt hết đỉnh: tính lại pháp tuyến theo sai phân hai chiều */
  finish(flip = false) {
    const {rows, cols, pos, nor} = this;
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    const g = (i: number, j: number, out: THREE.Vector3) => out.set(pos[(i * cols + j) * 3], pos[(i * cols + j) * 3 + 1], pos[(i * cols + j) * 3 + 2]);
    const n = new THREE.Vector3();
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        g(Math.min(rows - 1, i + 1), j, a).sub(g(Math.max(0, i - 1), j, c));
        g(i, Math.min(cols - 1, j + 1), b).sub(g(i, Math.max(0, j - 1), c));
        n.crossVectors(b, a).normalize();
        if (flip) n.negate();
        const k = (i * cols + j) * 3;
        nor[k] = n.x;
        nor[k + 1] = n.y;
        nor[k + 2] = n.z;
      }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.normal.needsUpdate = true;
    if (this.col) this.geo.attributes.color.needsUpdate = true;
  }
}

const tmp = new THREE.Vector3();
/** Điểm trên mặt ống: tâm hàng i + bán kính r theo góc th (đo từ N về B) */
export const ringPoint = (pts: THREE.Vector3[], f: Frames, i: number, th: number, r: number, out = new THREE.Vector3()) =>
  out.copy(pts[i]).addScaledVector(f.N[i], Math.cos(th) * r).addScaledVector(f.B[i], Math.sin(th) * r);


/** `n` điểm cách đều theo quãng đường dọc đường cong qua các điểm `pts` */
export const sampleLine = (pts: THREE.Vector3[], n: number) => curveOf(pts).getSpacedPoints(n - 1);

/** Ống mịn dọc `pts`; bán kính theo (u dọc 0..1, góc th, hàng i) */
export const buildTube = (pts: THREE.Vector3[], radial: number, rad: (u: number, th: number, i: number) => number) => {
  const n = pts.length;
  const f = makeFrames(pts);
  const g = new Luoi(n, radial + 1);
  const p = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    for (let j = 0; j <= radial; j++) {
      const th = (j / radial) * Math.PI * 2;
      g.set(i, j, ringPoint(pts, f, i, th, rad(u, th, i), p));
    }
  }
  g.finish();
  return {g, f, pts};
};

/** Nội suy tuyến tính theo bảng [u, giá trị] */
export const lerpTable = (u: number, tab: number[]) => {
  const x = Math.min(Math.max(u, 0), 1) * (tab.length - 1);
  const i = Math.min(tab.length - 2, Math.floor(x));
  return tab[i] + (tab[i + 1] - tab[i]) * (x - i);
};

/** Thân người dạng bóng mờ: mặt cắt elip (nửa rộng a, nửa sâu b) theo độ cao y, từ đỉnh đầu xuống chậu */
const BODY: [number, number, number][] = [
  [104.4, 0.4, 0.4],
  [103, 4.2, 5.0],
  [100, 7.6, 8.8],
  [96, 9.2, 10.6],
  [91, 9.6, 11.2],
  [86, 8.8, 10.4],
  [82, 6.4, 7.0],
  [78, 5.3, 5.6],
  [74, 5.5, 5.9],
  [70.5, 9.5, 7.4],
  [67, 17.5, 8.8],
  [62, 19.2, 10.2],
  [54, 17.6, 11.0],
  [46, 15.8, 10.6],
  [36, 14.4, 9.8],
  [26, 14.8, 9.6],
  [14, 16.0, 10.0],
  [2, 16.2, 9.6],
  [-4, 15.4, 9.0],
];
export const buildBody = (rows = 120, cols = 48) => {
  const g = new Luoi(rows, cols + 1);
  const p = new THREE.Vector3();
  const prof = (y: number) => {
    for (let i = 1; i < BODY.length; i++) {
      if (y >= BODY[i][0]) {
        const k = (y - BODY[i][0]) / (BODY[i - 1][0] - BODY[i][0]);
        const s = k * k * (3 - 2 * k);
        return [BODY[i][1] + (BODY[i - 1][1] - BODY[i][1]) * s, BODY[i][2] + (BODY[i - 1][2] - BODY[i][2]) * s];
      }
    }
    return [BODY[BODY.length - 1][1], BODY[BODY.length - 1][2]];
  };
  for (let i = 0; i < rows; i++) {
    const y = BODY[0][0] + (BODY[BODY.length - 1][0] - BODY[0][0]) * (i / (rows - 1));
    const [a, b] = prof(y);
    for (let j = 0; j <= cols; j++) {
      const th = (j / cols) * Math.PI * 2;
      g.set(i, j, p.set(a * Math.sin(th), y, b * Math.cos(th)));
    }
  }
  g.finish();
  return g.geo;
};

/** Lá gan: nêm dài nằm ngang, thuỳ phải (x âm) dày, thuỳ trái (x dương) mỏng dần; hơi lõm mặt dưới */
export const buildLiver = () => {
  const g = new THREE.SphereGeometry(1, 56, 36);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const rnd = mulberry(5);
  const ph = [rnd() * 6.28, rnd() * 6.28];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const u = x; // -1 (thuỳ phải) .. 1 (đầu thuỳ trái)
    const thick = u < 0.05 ? 1 : 1 - 0.68 * Math.pow((u - 0.05) / 0.95, 1.15);
    const depth = u < 0 ? 1 : 1 - 0.5 * u;
    const wob = 1 + 0.03 * Math.sin(x * 7 + ph[0]) + 0.025 * Math.sin(z * 6 + ph[1]);
    const lowDent = y < 0 ? 1 - 0.18 * Math.exp(-((u + 0.35) ** 2) / 0.12) * -y : 1;
    pos.setXYZ(i, x * 12.2 - 6.8, y * 5.6 * thick * lowDent * wob, z * 7.2 * depth * wob);
  }
  g.computeVertexNormals();
  return g;
};

/** Quả thận hình hạt đậu: lõm ở rốn thận phía trong (x âm trong hệ riêng); dùng scale.x = -1 cho bên còn lại */
export const buildKidney = () => {
  const g = new THREE.SphereGeometry(1, 40, 28);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (x < 0) x += 0.62 * Math.exp(-((y / 0.36) ** 2)) * Math.exp(-((z / 0.7) ** 2)) * -x;
    pos.setXYZ(i, x * 2.3, y * 5.0, z * 2.8);
  }
  g.computeVertexNormals();
  return g;
};
