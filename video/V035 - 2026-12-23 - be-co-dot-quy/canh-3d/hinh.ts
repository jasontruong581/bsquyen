/* Hình học vẽ bằng code của V035 (không tải mô hình ngoài): lưới tham số dùng để vẽ ống động mạch, các lớp thành mạch
   cắt hé, mặt cắt ngang, khớp, bọt khí. Mọi lưới cập nhật vị trí đỉnh ở từng khung (hàm thuần của t), nên khung nào cũng dựng độc lập. */
import * as THREE from 'three';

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
  /** Gọi sau khi đặt hết đỉnh: tính lại pháp tuyến theo sai phân hai chiều. closed: cột đầu và cột cuối trùng nhau (vòng kín), nên lấy láng giềng vòng quanh để không hiện đường nối */
  finish(flip = false, closed = false) {
    const {rows, cols, pos, nor} = this;
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    const g = (i: number, j: number, out: THREE.Vector3) => out.set(pos[(i * cols + j) * 3], pos[(i * cols + j) * 3 + 1], pos[(i * cols + j) * 3 + 2]);
    const n = new THREE.Vector3();
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        g(Math.min(rows - 1, i + 1), j, a).sub(g(Math.max(0, i - 1), j, c));
        const jn = closed && j === cols - 1 ? 1 : Math.min(cols - 1, j + 1);
        const jp = closed && j === 0 ? cols - 2 : Math.max(0, j - 1);
        g(i, jn, b).sub(g(i, jp, c));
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

/** Ống đặc (kín 360°) chạy dọc cả đường cong `pts`; bán kính theo hàng */
export class OngDay {
  mesh: Luoi;
  constructor(public n: number, public radial = 14) {
    this.mesh = new Luoi(n, radial + 1);
  }
  update(pts: THREE.Vector3[], f: Frames, radius: (i: number) => number, from = 0, to = this.n - 1) {
    for (let i = 0; i < this.n; i++) {
      const ii = Math.min(Math.max(i, from), to);
      const r = radius(ii);
      for (let j = 0; j <= this.radial; j++) this.mesh.set(i, j, ringPoint(pts, f, ii, (j / this.radial) * Math.PI * 2, r, tmp));
    }
    this.mesh.finish(false, true);
  }
  /** Lưới con dùng chung đỉnh và pháp tuyến với ống nhưng chỉ vẽ các hàng [r0, r1] (để chừa cửa sổ cắt mà không có chỗ nối) */
  slice(r0: number, r1: number) {
    const cols = this.mesh.cols;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', this.mesh.geo.getAttribute('position'));
    g.setAttribute('normal', this.mesh.geo.getAttribute('normal'));
    const idx: number[] = [];
    for (let i = r0; i < r1; i++)
      for (let j = 0; j < cols - 1; j++) {
        const a = i * cols + j;
        idx.push(a, a + 1, a + cols, a + 1, a + cols + 1, a + cols);
      }
    g.setIndex(idx);
    g.boundingSphere = this.mesh.geo.boundingSphere;
    return g;
  }
}

/** Một lớp thành mạch cắt hé: cung góc [c - h, c + 2π - h], chỉ trên các hàng [i0, i1]; bán kính phụ thuộc (hàng, góc) để có chỗ phồng vào */
export class LopCat {
  mesh: Luoi;
  constructor(public rows: number, public cols = 28, withColor = false) {
    this.mesh = new Luoi(rows, cols, withColor);
  }
  update(pts: THREE.Vector3[], f: Frames, i0: number, theta0: (i: number) => number, half: number, radius: (i: number, th: number) => number) {
    const {rows, cols} = this;
    for (let a = 0; a < rows; a++) {
      const i = i0 + a;
      const c = theta0(i);
      for (let j = 0; j < cols; j++) {
        const th = c + half + (j / (cols - 1)) * (Math.PI * 2 - 2 * half);
        this.mesh.set(a, j, ringPoint(pts, f, i, th, radius(i, th), tmp));
      }
    }
    this.mesh.finish();
  }
}

/** Mặt cắt ngang (vành quạt): từ r0 đến r1, cung [c - h, c + h], tại hàng i */
export class VanhQuat {
  mesh: Luoi;
  constructor(public cols = 16) {
    this.mesh = new Luoi(2, cols);
  }
  update(pts: THREE.Vector3[], f: Frames, i: number, c: number, h: number, r0: number, r1: number) {
    for (let j = 0; j < this.cols; j++) {
      const th = c - h + (j / (this.cols - 1)) * 2 * h;
      this.mesh.set(0, j, ringPoint(pts, f, i, th, r0, tmp));
      this.mesh.set(1, j, ringPoint(pts, f, i, th, r1, tmp));
    }
    this.mesh.finish();
  }
}

/** Ellipsoid gợn sóng (tiểu não, khối dịch khớp): đỉnh sinh từ cầu đơn vị, `bump` thêm nếp */
export const buildBlob = (rx: number, ry: number, rz: number, bump = 0, freq = 9, seed = 3, seg = 40) => {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.6));
  const p = g.attributes.position as THREE.BufferAttribute;
  const rnd = mulberry(seed);
  const ph = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    // nếp nằm ngang (tiểu não): sóng theo y, cộng nhiễu thấp theo x,z
    const k = 1 + bump * (0.6 * Math.sin(y * freq + ph[0]) + 0.25 * Math.sin(x * 5 + z * 4 + ph[1]) + 0.15 * Math.sin(z * 7 + ph[2]));
    p.setXYZ(i, x * rx * k, y * ry * k, z * rz * k);
  }
  g.computeVertexNormals();
  return g;
};
