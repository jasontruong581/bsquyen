/* Hình học của V034, sinh hoàn toàn bằng code (không tải mô hình ngoài), dựng một lần khi nạp module.
   - HP: thân xoắn (ống chạy theo đường xoắn ốc, hai đầu bo tròn) và 5 sợi roi (dựng lại mỗi khung theo sóng).
   - Mặt trong dạ dày: lớp tế bào lót (instanced, xếp lục giác), lớp nhầy trong mờ, nếp gấp niêm mạc trên sàn khoang, vòm khoang.
   - Thực quản: ống đứng có nếp dọc và gờ ngang. Mâm cơm: mặt bàn gỗ, chén nước chấm, bát cơm, đĩa rau, đôi đũa. */
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {MUCUS_TOP, TABLE_Y, SAUCE_Y} from './nhan-vat';

export const mulberry = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const sstep = (a: number, b: number, x: number) => {
  const p = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return p * p * (3 - 2 * p);
};

/* ---------------- vi khuẩn HP ---------------- */
export const HP_LEN = 4.6;
export const HP_R = 0.44;
class Helix extends THREE.Curve<THREE.Vector3> {
  constructor(private len: number, private amp: number, private turns: number) {
    super();
  }
  getPoint(u: number, out = new THREE.Vector3()) {
    const x = (u - 0.5) * this.len;
    const a = u * this.turns * Math.PI * 2;
    // biên độ nhỏ dần ở hai đầu cho thân thon
    const k = 0.55 + 0.45 * Math.sin(Math.PI * u);
    return out.set(x, Math.cos(a) * this.amp * k, Math.sin(a) * this.amp * k);
  }
}
const HELIX = new Helix(HP_LEN, 0.34, 2.2);
/** Thân HP: trục dài theo +x (đầu ở +x, roi mọc ra ở -x) */
export const buildHpBody = () => {
  const tube = new THREE.TubeGeometry(HELIX, 160, HP_R, 22, false);
  const capA = new THREE.SphereGeometry(HP_R, 22, 14);
  capA.translate(...HELIX.getPoint(0).toArray());
  const capB = new THREE.SphereGeometry(HP_R, 22, 14);
  capB.translate(...HELIX.getPoint(1).toArray());
  // giữ pháp tuyến gốc của ống (tính lại trên hình đã gộp sẽ ra mặt phẳng gãy khúc)
  return mergeGeometries([tube, capA, capB]);
};
export const HP_TAIL = HELIX.getPoint(0);

/** Một sợi roi ở pha `ph`, góc mọc `ang` quanh trục; toạ độ theo hệ của thân */
export const buildFlagellum = (ph: number, ang: number, len = 4.2) => {
  const pts: THREE.Vector3[] = [];
  const n = 14;
  const spread = 0.45;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const x = HP_TAIL.x - u * len;
    const wave = Math.sin(u * 7 - ph) * 0.32 * u;
    const r = spread * u + wave;
    pts.push(new THREE.Vector3(x, HP_TAIL.y + Math.cos(ang) * r + Math.cos(ang + 1.6) * wave * 0.6, HP_TAIL.z + Math.sin(ang) * r + Math.sin(ang + 1.6) * wave * 0.6));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.055, 6, false);
};

/* ---------------- vi khuẩn khác (hình que) ---------------- */
export const buildRod = () => new THREE.CapsuleGeometry(0.5, 2.2, 8, 16).rotateZ(Math.PI / 2);

/** Nửa viên thuốc con nhộng: trụ dài 1.3 từ y 0 lên, đầu bo tròn; ghép hai nửa khác màu */
export const buildPillHalf = (r = 0.7, len = 1.9) => {
  const cyl = new THREE.CylinderGeometry(r, r, len, 24, 1, true).translate(0, len / 2, 0);
  const cap = new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, len, 0);
  return mergeGeometries([cyl, cap]);
};

/* ---------------- tế bào lót: xếp lục giác trong hình tròn bán kính CELL_R ---------------- */
export const CELL_R = 24;
export const CELL_STEP = 1.02;
export type Cell = {x: number; z: number; h: number; tint: number; ph: number};
export const CELLS: Cell[] = (() => {
  const rnd = mulberry(34);
  const out: Cell[] = [];
  const rowH = CELL_STEP * 0.866;
  for (let r = -Math.ceil(CELL_R / rowH); r <= Math.ceil(CELL_R / rowH); r++) {
    for (let c = -Math.ceil(CELL_R / CELL_STEP) - 1; c <= Math.ceil(CELL_R / CELL_STEP) + 1; c++) {
      const x = (c + (r & 1 ? 0.5 : 0)) * CELL_STEP + (rnd() - 0.5) * 0.12;
      const z = r * rowH + (rnd() - 0.5) * 0.12;
      if (x * x + z * z > CELL_R * CELL_R) continue;
      out.push({x, z, h: 0.9 + rnd() * 0.25, tint: rnd(), ph: rnd() * Math.PI * 2});
    }
  }
  return out;
})();
/** Một tế bào: trụ bo tròn đầu, đỉnh ở y = 0 khi scale 1 */
export const buildCell = () => new THREE.CapsuleGeometry(0.47, 1.1, 6, 14).translate(0, -0.55 - 0.47 + 0.2, 0);

/* ---------------- lớp nhầy: mặt trên gợn sóng, mờ dần ra rìa ---------------- */
export const buildMucusTop = () => {
  const g = new THREE.CircleGeometry(CELL_R + 2, 96, 0, Math.PI * 2);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    p.setY(i, MUCUS_TOP + 0.35 * Math.sin(x * 0.45 + z * 0.2) + 0.25 * Math.cos(z * 0.55 - x * 0.15));
  }
  g.computeVertexNormals();
  return g;
};
/** Ảnh alpha tròn mờ dần ở rìa, dùng cho lớp nhầy */
export const radialAlpha = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const gr = ctx.createRadialGradient(128, 128, 60, 128, 128, 128);
  gr.addColorStop(0, '#fff');
  gr.addColorStop(0.8, '#bbb');
  gr.addColorStop(1, '#000');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
};

/* ---------------- sàn khoang dạ dày: nếp gấp niêm mạc (phẳng dần về tâm để đặt mảng tế bào) ---------------- */
export const DOME_C = new THREE.Vector3(0, 40, 0);
export const DOME_R = 140;
export const FLOOR_Y = -1.0;
export const floorHeight = (x: number, z: number) => {
  const r = Math.hypot(x, z);
  const ridge = 2.2 * Math.pow(Math.abs(Math.sin(x * 0.16 + 0.9 * Math.sin(z * 0.045))), 0.6) + 0.6 * Math.sin(z * 0.21 + x * 0.05);
  return FLOOR_Y + ridge * sstep(CELL_R - 2, CELL_R + 14, r);
};
export const buildFloor = () => {
  const g = new THREE.PlaneGeometry(2 * DOME_R, 2 * DOME_R, 240, 240);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setY(i, floorHeight(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  return g;
};
/** Vòm khoang: mặt cầu nhìn từ trong, có lỗ ở đỉnh cho thực quản, gồ ghề nhẹ */
export const buildDome = () => {
  const hole = Math.asin(7.6 / DOME_R);
  const g = new THREE.SphereGeometry(DOME_R, 120, 80, 0, Math.PI * 2, hole, Math.PI - hole);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = v.clone().normalize();
    const top = sstep(0.93, 0.99, n.y); // gần lỗ đỉnh thì không gồ để khít với thực quản
    const bump = (4 * Math.sin(n.x * 9 + n.y * 4) * Math.cos(n.z * 7 - n.y * 3) + 2 * Math.sin(n.y * 23 + n.x * 5)) * (1 - top);
    v.addScaledVector(n, -bump);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.translate(DOME_C.x, DOME_C.y, DOME_C.z);
  g.computeVertexNormals();
  return g;
};

/* ---------------- thực quản: ống đứng từ đỉnh vòm lên mặt bàn ---------------- */
export const ESO_Y0 = DOME_C.y + DOME_R - 4;
export const ESO_Y1 = TABLE_Y - 0.5;
export const ESO_R = 7.2;
export const buildEsophagus = () => {
  const h = ESO_Y1 - ESO_Y0;
  const g = new THREE.CylinderGeometry(1, 1, h, 64, 160, true);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const th = Math.atan2(z, x);
    const r = ESO_R + 0.55 * Math.sin(th * 9 + y * 0.03) + 0.35 * Math.sin(y * 0.9) - 0.9 * sstep(-0.2, 0.5, (y - h / 2 + 3) / 6);
    p.setXYZ(i, Math.cos(th) * r, y, Math.sin(th) * r);
  }
  g.translate(0, ESO_Y0 + h / 2, 0);
  g.computeVertexNormals();
  return g;
};

/* ---------------- mâm cơm ---------------- */
const lathe = (pts: [number, number][], seg = 64) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
/** Chén nước chấm: miệng bán kính 8, cao 4.4 */
export const buildSauceBowl = () =>
  lathe([[0, 0], [3.6, 0], [3.8, 0.4], [4.2, 0.6], [6.4, 2], [7.8, 3.9], [8.1, 4.4], [7.6, 4.45], [7.2, 3.9], [5.8, 2.1], [3.6, 1.1], [0, 1.0]]);
export const SAUCE_R = 7.25;
export const SAUCE_TOP = SAUCE_Y;
/** Bát cơm: miệng bán kính 9 */
export const buildRiceBowl = () =>
  lathe([[0, 0], [4, 0], [4.2, 0.5], [4.6, 0.8], [7.4, 3], [9, 6.2], [9.2, 6.8], [8.7, 6.85], [8.4, 6.2], [6.8, 3.2], [4.2, 1.4], [0, 1.3]]);
export const buildRice = () => {
  const g = new THREE.SphereGeometry(8.3, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  const rnd = mulberry(7);
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    p.setY(i, y * 0.42 + (rnd() - 0.5) * 0.25);
  }
  g.translate(0, 5.6, 0);
  g.computeVertexNormals();
  return g;
};
export const buildPlate = () => lathe([[0, 0], [9, 0], [12.5, 1.4], [13, 1.8], [12.6, 1.9], [9, 0.6], [0, 0.6]]);
/** Đũa: thon dần, dài 26, gốc ở gốc toạ độ, chạy theo +z */
export const buildChopstick = () => new THREE.CylinderGeometry(0.22, 0.42, 26, 10).rotateX(Math.PI / 2).translate(0, 0, 13);
/** Vân gỗ cho mặt bàn */
export const woodTexture = () => {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(0, 0, 512, 512);
  const rnd = mulberry(11);
  for (let i = 0; i < 140; i++) {
    const y = rnd() * 512;
    ctx.strokeStyle = `rgba(${rnd() > 0.5 ? '60,34,18' : '170,118,74'},${0.12 + rnd() * 0.2})`;
    ctx.lineWidth = 1 + rnd() * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) ctx.lineTo(x, y + Math.sin(x * 0.02 + i) * 4);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};
