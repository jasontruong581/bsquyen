/* Hình học vẽ bằng code của V036 (không tải mô hình ngoài, trừ não): lưới tham số có thể cập nhật đỉnh từng khung
   (ống mạch cắt dọc), tế bào máu hai mặt lõm, tiểu cầu hình đĩa và hình gai, khối gồ ghề. Mọi thứ là hàm thuần của t. */
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const mulberry = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Lưới (rows × cols) cập nhật đỉnh được, tự tính pháp tuyến */
export class Luoi {
  geo = new THREE.BufferGeometry();
  pos: Float32Array;
  nor: Float32Array;
  col: Float32Array;
  constructor(public rows: number, public cols: number) {
    const n = rows * cols;
    this.pos = new Float32Array(n * 3);
    this.nor = new Float32Array(n * 3);
    this.col = new Float32Array(n * 3).fill(1);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    const idx: number[] = [];
    for (let i = 0; i < rows - 1; i++)
      for (let j = 0; j < cols - 1; j++) {
        const a = i * cols + j;
        idx.push(a, a + 1, a + cols, a + 1, a + cols + 1, a + cols);
      }
    this.geo.setIndex(idx);
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1000);
  }
  set(i: number, j: number, x: number, y: number, z: number) {
    const k = (i * this.cols + j) * 3;
    this.pos[k] = x;
    this.pos[k + 1] = y;
    this.pos[k + 2] = z;
  }
  setColor(i: number, j: number, r: number, g: number, b: number) {
    const k = (i * this.cols + j) * 3;
    this.col[k] = r;
    this.col[k + 1] = g;
    this.col[k + 2] = b;
  }
  finish() {
    const {rows, cols, pos, nor} = this;
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    const n = new THREE.Vector3();
    const g = (i: number, j: number, out: THREE.Vector3) => out.set(pos[(i * cols + j) * 3], pos[(i * cols + j) * 3 + 1], pos[(i * cols + j) * 3 + 2]);
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        g(Math.min(rows - 1, i + 1), j, a).sub(g(Math.max(0, i - 1), j, c));
        g(i, Math.min(cols - 1, j + 1), b).sub(g(i, Math.max(0, j - 1), c));
        n.crossVectors(b, a).normalize();
        const k = (i * cols + j) * 3;
        nor[k] = n.x;
        nor[k + 1] = n.y;
        nor[k + 2] = n.z;
      }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.normal.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
  }
}

/** Hồng cầu hai mặt lõm (công thức Evans–Fung), đường kính d; trục dẹt là Y */
export const buildRbc = (d = 1) => {
  const pts: THREE.Vector2[] = [];
  const f = (r: number) => {
    const s = (2 * r) / d;
    const q = Math.max(0, 1 - s * s);
    return 0.5 * d * Math.sqrt(q) * (0.207 + 2.003 * s * s - 1.123 * s * s * s * s) * 0.5;
  };
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const r = ((d / 2) * i) / N;
    pts.push(new THREE.Vector2(r, -f(r) - 0.02 * d * (1 - i / N)));
  }
  for (let i = N; i >= 0; i--) {
    const r = ((d / 2) * i) / N;
    pts.push(new THREE.Vector2(r, f(r) + 0.02 * d * (1 - i / N)));
  }
  const g = new THREE.LatheGeometry(pts, 20);
  g.computeVertexNormals();
  return g;
};

/** Tiểu cầu lúc nghỉ: đĩa nhỏ hơi dẹt (đường kính d) */
export const buildDisc = (d = 1) => {
  const g = new THREE.SphereGeometry(d / 2, 14, 10);
  g.scale(1, 0.34, 1);
  g.computeVertexNormals();
  return g;
};

/** Tiểu cầu hoạt hoá: thân tròn mọc nhiều gai ngắn (chân giả) */
export const buildSpiky = (d = 1, seed = 5) => {
  const rnd = mulberry(seed);
  const parts: THREE.BufferGeometry[] = [new THREE.IcosahedronGeometry(d * 0.3, 1).toNonIndexed()];
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 14; i++) {
    const dir = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize();
    const len = d * (0.26 + rnd() * 0.2);
    const c = new THREE.ConeGeometry(d * 0.075, len, 6, 1).toNonIndexed();
    c.translate(0, len / 2 + d * 0.22, 0);
    c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, dir));
    parts.push(c);
  }
  const g = mergeGeometries(parts, false)!;
  g.computeVertexNormals();
  return g;
};

/** Khối tròn gồ ghề (mảng bám, tiểu não...): cầu đơn vị giãn rx,ry,rz, thêm gợn nhờ sóng sin */
export const buildBlob = (rx: number, ry: number, rz: number, bump = 0, freq = 3, seed = 3, seg = 32) => {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.65));
  const p = g.attributes.position as THREE.BufferAttribute;
  const rnd = mulberry(seed);
  const ph = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const k = 1 + bump * (0.55 * Math.sin(x * freq + ph[0]) * Math.cos(z * freq * 0.8 + ph[1]) + 0.3 * Math.sin(y * freq * 1.3 + z * freq + ph[2]) + 0.2 * Math.sin((x + y) * freq * 1.7 + ph[3]));
    p.setXYZ(i, x * rx * k, y * ry * k, z * rz * k);
  }
  g.computeVertexNormals();
  return g;
};
