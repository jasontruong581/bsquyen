/* Hình dựng bằng code của V029 (hình minh hoạ): bao phổi vẽ quanh cây phế quản thật (BodyParts3D không có mô phổi), nhánh tiểu phế quản và cụm túi khí ở đầu cây,
   đường tâm đường thở, và các hàm cho cảnh phóng to (phế nang, màng phổi, lông chuyển). Toạ độ cm theo hệ trục của file .glb (xem chuyen-doi-phoi.mjs):
   X sang trái người, Y lên, Z ra trước, gốc giữa ngực. */
import * as THREE from 'three';
import {ConvexHull} from 'three/examples/jsm/math/ConvexHull.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type V3 = [number, number, number];

export const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ---------- độ cao mặt trên cơ hoành (để đáy phổi nằm trên vòm cơ hoành) ---------- */
export type Heights = (x: number, z: number) => number | null;
export const diaphragmHeights = (dia: THREE.BufferGeometry): Heights => {
  const pos = dia.getAttribute('position') as THREE.BufferAttribute;
  const CELL = 0.6;
  const map = new Map<string, number>();
  const key = (i: number, j: number) => `${i},${j}`;
  for (let k = 0; k < pos.count; k++) {
    const i = Math.floor(pos.getX(k) / CELL);
    const j = Math.floor(pos.getZ(k) / CELL);
    const kk = key(i, j);
    const y = pos.getY(k);
    if (!map.has(kk) || (map.get(kk) as number) < y) map.set(kk, y);
  }
  return (x, z) => {
    const i = Math.floor(x / CELL);
    const j = Math.floor(z / CELL);
    let best: number | null = null;
    for (let r = 0; r <= 3 && best === null; r++) {
      for (let di = -r; di <= r; di++) for (let dj = -r; dj <= r; dj++) {
        const v = map.get(key(i + di, j + dj));
        if (v !== undefined && (best === null || v > best)) best = v;
      }
    }
    return best;
  };
};

/* ---------- bao phổi: bao lồi quanh cây phế quản, làm trơn, cắt theo trung thất, thành ngực và cơ hoành ---------- */
export const LUNG_MARGIN = 1.15;
export type LungSide = -1 | 1; // -1 = phổi phải (x âm), 1 = phổi trái
export const lungShell = (tree: THREE.BufferGeometry, heights: Heights, side: LungSide, grow = 0): THREE.BufferGeometry => {
  const pos = tree.getAttribute('position') as THREE.BufferAttribute;
  const pts: THREE.Vector3[] = [];
  const lo = new THREE.Vector3(1e9, 1e9, 1e9);
  const hi = new THREE.Vector3(-1e9, -1e9, -1e9);
  for (let i = 0; i < pos.count; i += 2) {
    const p = new THREE.Vector3().fromBufferAttribute(pos, i);
    pts.push(p);
    lo.min(p);
    hi.max(p);
  }
  const hull = new ConvexHull().setFromPoints(pts);
  const c = lo.clone().add(hi).multiplyScalar(0.5);
  c.y += 1.5;
  const NU = 96;
  const NV = 64;
  const rad = new Float32Array((NU + 1) * (NV + 1));
  const dirs: THREE.Vector3[] = [];
  for (let j = 0; j <= NV; j++) {
    const phi = (j / NV) * Math.PI;
    for (let i = 0; i <= NU; i++) {
      const th = (i / NU) * Math.PI * 2;
      const d = new THREE.Vector3(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th));
      dirs.push(d);
      let r = 1e9;
      for (const f of hull.faces) {
        const nd = f.normal.dot(d);
        if (nd > 1e-6) r = Math.min(r, (f.constant - f.normal.dot(c)) / nd);
      }
      rad[j * (NU + 1) + i] = r > 1e8 ? 5 : r;
    }
  }
  // làm trơn (trung bình 3x3, vòng quanh theo kinh độ)
  const tmp = new Float32Array(rad.length);
  for (let pass = 0; pass < 7; pass++) {
    for (let j = 0; j <= NV; j++) {
      for (let i = 0; i <= NU; i++) {
        let s = 0;
        let n = 0;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          const jj = j + dj;
          if (jj < 0 || jj > NV) continue;
          const ii = i === NU ? (di + NU) % NU : (i + di + NU) % NU;
          s += rad[jj * (NU + 1) + ii];
          n++;
        }
        tmp[j * (NU + 1) + i] = s / n;
      }
      tmp[j * (NU + 1) + NU] = tmp[j * (NU + 1)];
    }
    rad.set(tmp);
  }
  const margin = LUNG_MARGIN + grow;
  const medial = (side === -1 ? 1.6 : 2.3) - grow;
  const outer = 11.9 + grow;
  const verts = new Float32Array((NU + 1) * (NV + 1) * 3);
  for (let k = 0; k < dirs.length; k++) {
    const d = dirs[k];
    const r = rad[k] + margin;
    let x = c.x + d.x * r;
    let y = c.y + d.y * r;
    const z = c.z + d.z * r;
    // trung thất: mặt trong gần phẳng; thành ngực: không vượt khung sườn
    x = side === -1 ? Math.min(x, -medial) : Math.max(x, medial);
    x = Math.max(-outer, Math.min(outer, x));
    const h = heights(x, z);
    if (h !== null) y = Math.max(y, h + 0.15 + grow * 0.5);
    verts[k * 3] = x;
    verts[k * 3 + 1] = y;
    verts[k * 3 + 2] = z;
  }
  const idx: number[] = [];
  for (let j = 0; j < NV; j++) {
    for (let i = 0; i < NU; i++) {
      const a = j * (NU + 1) + i;
      const b = a + 1;
      const cc = a + (NU + 1);
      const dd = cc + 1;
      idx.push(a, cc, b, b, cc, dd);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
export const lungCenter = (side: LungSide): V3 => (side === -1 ? [-6.3, -1.8, 0.8] : [6.6, -1.8, 0.8]);

/* ---------- nhánh tiểu phế quản và cụm túi khí ở đầu cây (vẽ thêm) ---------- */
const CARINA = new THREE.Vector3(0, 3, 0.2);
export const twigs = (trees: THREE.BufferGeometry[], lungCs: V3[]): {wood: THREE.BufferGeometry; sacs: THREE.BufferGeometry} => {
  const wood: THREE.BufferGeometry[] = [];
  const sacs: THREE.BufferGeometry[] = [];
  let seed = 7;
  const up = new THREE.Vector3(0, 1, 0);
  const grow = (start: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, level: number, lc: THREE.Vector3) => {
    const end = start.clone().addScaledVector(dir, len);
    const g = new THREE.CylinderGeometry(r * 0.78, r, len, 5, 1, true);
    g.translate(0, len / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, dir));
    g.translate(start.x, start.y, start.z);
    wood.push(g);
    if (level >= 2) {
      for (let s = 0; s < 3; s++) {
        const sp = new THREE.IcosahedronGeometry(0.13 + 0.04 * hash(seed++), 1);
        const o = new THREE.Vector3(hash(seed++) - 0.5, hash(seed++) - 0.5, hash(seed++) - 0.5).multiplyScalar(0.3);
        sp.translate(end.x + o.x, end.y + o.y, end.z + o.z);
        sacs.push(sp);
      }
      return;
    }
    for (let b = 0; b < 2; b++) {
      const ax = new THREE.Vector3(hash(seed++) - 0.5, hash(seed++) - 0.5, hash(seed++) - 0.5).normalize();
      const nd = dir.clone().applyAxisAngle(ax, 0.5 + 0.35 * hash(seed++)).normalize();
      // không cho nhánh quay vào trong phổi quá xa
      nd.addScaledVector(end.clone().sub(lc).normalize(), 0.35).normalize();
      grow(end, nd, len * 0.72, r * 0.74, level + 1, lc);
    }
  };
  trees.forEach((tree, ti) => {
    const pos = tree.getAttribute('position') as THREE.BufferAttribute;
    const lc = new THREE.Vector3(...lungCs[ti]);
    const cand: {p: THREE.Vector3; d: number}[] = [];
    for (let i = 0; i < pos.count; i += 3) {
      const p = new THREE.Vector3().fromBufferAttribute(pos, i);
      cand.push({p, d: p.distanceTo(CARINA)});
    }
    cand.sort((a, b) => b.d - a.d);
    const picked: THREE.Vector3[] = [];
    for (const c of cand) {
      if (picked.length >= 34) break;
      if (picked.every((q) => q.distanceTo(c.p) > 2.3)) picked.push(c.p);
    }
    for (const tip of picked) {
      const dir = tip.clone().sub(lc).normalize();
      dir.x += (hash(seed++) - 0.5) * 0.4;
      dir.y += (hash(seed++) - 0.5) * 0.4;
      dir.z += (hash(seed++) - 0.5) * 0.4;
      grow(tip, dir.normalize(), 0.55, 0.06, 0, lc);
    }
  });
  return {wood: mergeGeometries(wood, false), sacs: mergeGeometries(sacs, false)};
};

/* ---------- đường tâm đường thở (cm), để hạt khí chạy dọc ---------- */
export const TRACHEA_PATH: V3[] = [[0, 15.5, 1.2], [0, 13, 0.6], [0, 9, 0.4], [0, 5.5, 0.3], [0, 3.0, 0.2]];
export const BRONCH_R: V3[] = [[0, 3.0, 0.2], [-1.3, 1.6, -0.3], [-2.6, -0.2, -0.8], [-3.6, -2.6, -1.4], [-4.5, -5.0, -2.0]];
export const BRONCH_L: V3[] = [[0, 3.0, 0.2], [2.0, 1.4, -0.2], [4.3, -0.4, -0.6], [5.8, -2.4, -1.2], [6.8, -3.6, -1.6]];
export const curve = (pts: V3[]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.5);

/* ---------- cảnh phóng to: hệ toạ độ cục bộ, 1 đơn vị = 0,1 cm (nhóm thu nhỏ STAGE_SCALE khi đặt vào cảnh) ---------- */
export const STAGE_SCALE = 0.1;
export const tube = (c: THREE.Curve<THREE.Vector3>, radius: number, seg = 60, radial = 8) => new THREE.TubeGeometry(c, seg, radius, radial, false);
const v3 = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);

/** Phế nang: cụm 9 túi quanh một ống phế nang, tiểu phế quản đi vào từ góc trên trái */
export const ALV_R = 1.2;
export const ALVEOLI: THREE.Vector3[] = [
  v3(-2.3, 2.6, 0.3), v3(0.0, 3.9, -0.2), v3(2.5, 2.7, 0.4), v3(3.0, 0.2, 0), v3(2.1, -1.5, 0.6), v3(0.0, -2.1, 0.4), v3(-2.2, -1.2, 0.5), v3(-3.0, 0.9, -0.4), v3(0.0, 0.8, -1.6),
];
export const BRONCHIOLE = new THREE.CatmullRomCurve3([v3(-7.5, 8.4, 0), v3(-5.5, 6.7, 0.1), v3(-3.6, 5.3, 0.2), v3(-1.5, 3.2, 0.1), v3(0, 1.0, 0)], false, 'catmullrom', 0.5);
/** Mao mạch: đi từ trái dưới (máu thiếu ôxy) men theo đáy cụm túi khí rồi lên phải (máu giàu ôxy) */
export const CAPILLARY = new THREE.CatmullRomCurve3(
  [v3(-7.5, -7.0, 0.2), v3(-5.0, -5.2, 0.6), v3(-3.0, -3.3, 1.0), v3(-1.4, -3.5, 1.4), v3(0.2, -3.7, 1.5), v3(1.8, -3.5, 1.3), v3(3.4, -3.3, 1.0), v3(5.2, -3.9, 0.6), v3(7.5, -6.2, 0.2)],
  false,
  'catmullrom',
  0.5,
);
/** Ôxy: từ lòng túi khí đáy xuống mao mạch; khí cacbonic: từ mao mạch lên túi khí rồi ra tiểu phế quản */
export const O2_PATH = new THREE.CatmullRomCurve3([v3(0.1, -0.8, 0.3), v3(0.1, -2.0, 0.9), v3(0.2, -3.5, 1.5)], false, 'catmullrom', 0.5);
export const CO2_PATH = new THREE.CatmullRomCurve3(
  [v3(1.4, -3.4, 1.3), v3(1.0, -1.8, 0.8), v3(0.4, 0.2, 0.3), v3(-0.3, 1.8, 0.1), v3(-2.2, 4.0, 0.2), v3(-4.5, 6.0, 0.1), v3(-7.2, 8.2, 0)],
  false,
  'catmullrom',
  0.5,
);

/* ---------- lông chuyển: một sợi cong theo pha ---------- */
export const CILIA_N = 30;
export const CILIA_X0 = -7.2;
export const CILIA_DX = 0.5;
export const CILIA_BASE_Y = -2.6;
export const CILIA_LEN = 2.3;
/** Đường cong một sợi lông chuyển tại vị trí i: biên độ amp (rad), góc rủ droop (rad, âm = rủ sang phải), chiều dài len, pha ph */
export const ciliumCurve = (i: number, amp: number, droop: number, len: number, ph: number) => {
  const x = CILIA_X0 + i * CILIA_DX;
  const a = amp * Math.sin(ph) - droop;
  const bend = amp * 0.55 * Math.cos(ph) * 0.8;
  const m = v3(x + Math.sin(a * 0.45 + bend * 0.3) * len * 0.5, CILIA_BASE_Y + Math.cos(a * 0.45) * len * 0.5, 0.1);
  const e = v3(x + Math.sin(a + bend) * len, CILIA_BASE_Y + Math.cos(a) * len * (1 - 0.25 * Math.abs(droop)), 0.1);
  return new THREE.QuadraticBezierCurve3(v3(x, CILIA_BASE_Y, 0.1), m, e);
};
