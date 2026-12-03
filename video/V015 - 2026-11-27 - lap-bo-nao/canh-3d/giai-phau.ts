/* Hình học V015 (lắp bộ não), sinh hoàn toàn bằng code, không tải mô hình ngoài.
   Cách làm: mô tả nửa bán cầu đại não bằng hàm khoảng cách có dấu (SDF: elip bầu dục, thùy thái dương, đáy phẳng) cộng nếp nhăn sinh từ nhiễu
   Perlin (các rãnh là nơi nhiễu gần 0, nên uốn lượn như cuộn não), khoét rãnh bên (Sylvius), rồi dựng mặt bằng marching cubes. Bốn thùy là
   bốn miền cắt từ cùng một trường (rãnh giữa, rãnh bên, rãnh chẩm), nên khớp khít với nhau; bán cầu trái là bản lật gương của bán cầu phải.
   Hệ toạ độ: y hướng lên, z hướng về người xem, phía trước của não là +x; nhìn nghiêng thấy bán cầu phải (z dương). Tiểu não, thân não, hồi hải mã,
   vỏ bọc (màng não, dịch não tủy, hộp sọ), mạch máu bám mặt não và mạng tế bào thần kinh bên trong cũng sinh bằng code. */
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {edgeTable as edgeTableRaw, triTable as triTableRaw} from 'three/examples/jsm/objects/MarchingCubes.js';
import {Pipe, V, mulberry} from '../../V012 - 2026-11-27 - lap-tieu-hoa/canh-3d/giai-phau';

export {Pipe, V, mulberry};

/** Hai bảng marching cubes của three, thực chất là mảng phẳng (256 và 256x16 phần tử); kiểu khai báo của thư viện ghi sai */
const edgeTable = edgeTableRaw as unknown as Int32Array;
const triTable = triTableRaw as unknown as Int32Array;

const sstep = (a: number, b: number, x: number) => {
  const p = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return p * p * (3 - 2 * p);
};
const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);

/* ---------------- nhiễu Perlin 3D ---------------- */
const PERM = (() => {
  const r = mulberry(11);
  const p = Array.from({length: 256}, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return new Uint8Array([...p, ...p]);
})();
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const grad = (h: number, x: number, y: number, z: number) => {
  const u = (h & 15) < 8 ? x : y;
  const v = (h & 15) < 4 ? y : (h & 15) === 12 || (h & 15) === 14 ? x : z;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
};
export const noise3 = (x: number, y: number, z: number) => {
  const X = Math.floor(x) & 255;
  const Y = Math.floor(y) & 255;
  const Z = Math.floor(z) & 255;
  x -= Math.floor(x);
  y -= Math.floor(y);
  z -= Math.floor(z);
  const u = fade(x);
  const v = fade(y);
  const w = fade(z);
  const A = PERM[X] + Y;
  const AA = PERM[A] + Z;
  const AB = PERM[A + 1] + Z;
  const B = PERM[X + 1] + Y;
  const BA = PERM[B] + Z;
  const BB = PERM[B + 1] + Z;
  return lerp(
    lerp(lerp(grad(PERM[AA], x, y, z), grad(PERM[BA], x - 1, y, z), u), lerp(grad(PERM[AB], x, y - 1, z), grad(PERM[BB], x - 1, y - 1, z), u), v),
    lerp(lerp(grad(PERM[AA + 1], x, y, z - 1), grad(PERM[BA + 1], x - 1, y, z - 1), u), lerp(grad(PERM[AB + 1], x, y - 1, z - 1), grad(PERM[BB + 1], x - 1, y - 1, z - 1), u), v),
    w,
  );
};

/* ---------------- khối cơ bản ---------------- */
const ell = (x: number, y: number, z: number, cx: number, cy: number, cz: number, rx: number, ry: number, rz: number) =>
  (Math.hypot((x - cx) / rx, (y - cy) / ry, (z - cz) / rz) - 1) * Math.min(rx, ry, rz);
const capsule = (x: number, y: number, z: number, a: number[], b: number[], r: number) => {
  const bax = b[0] - a[0];
  const bay = b[1] - a[1];
  const baz = b[2] - a[2];
  const pax = x - a[0];
  const pay = y - a[1];
  const paz = z - a[2];
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz)));
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r;
};
/** Khoảng cách trong mặt phẳng (x, y) tới một đoạn thẳng */
const seg2 = (x: number, y: number, ax: number, ay: number, bx: number, by: number) => {
  const dx = bx - ax;
  const dy = by - ay;
  const h = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - dx * h, y - ay - dy * h);
};

/* ---------------- bán cầu đại não (phải) ---------------- */
export const BRAIN_HALF_LEN = 3.2;
/** Phần trơn của đại não, không có nếp nhăn: elip bầu dục, đáy phẳng, thùy thái dương phình xuống dưới. Đối xứng hai bên (dùng |z|) */
const cerebrumOuter = (x: number, y: number, z: number) => {
  z = Math.abs(z);
  let d = ell(x, y, z, 0, 0.45, 0, 3.2, 1.85, 2.75);
  d = smax(d, -1.3 - y, 0.5);
  d = smin(d, capsule(x, y, z, [-0.7, -0.8, 1.75], [2.0, -1.2, 1.45], 0.74), 0.5);
  return d;
};
/** Tiểu não: elip nằm sau và dưới đại não, có gờ ngang mảnh (các nếp tiểu não) */
const CB = {x: -2.15, y: -1.85, rx: 1.3, ry: 0.8, rz: 1.95};
const cerebellumSmooth = (x: number, y: number, z: number) => ell(x, y, z, CB.x, CB.y, 0, CB.rx, CB.ry, CB.rz);
const cerebellumField = (x: number, y: number, z: number) => cerebellumSmooth(x, y, z) + 0.05 * (0.5 + 0.5 * Math.sin(y * 17 + 0.6 * Math.sin(x * 3.3)));
/** Mặt ngoài vỏ não (cả đại não và tiểu não) dùng cho màng não, dịch não tủy */
const wrapOuter = (x: number, y: number, z: number) => smin(cerebrumOuter(x, y, z), cerebellumSmooth(x, y, z), 0.5);

/** Nếp nhăn: rãnh nằm ở nơi hai tầng nhiễu gần 0, nên uốn lượn như cuộn não; mờ dần về phía mặt trong (z nhỏ) */
const folds = (x: number, y: number, z: number) => {
  const n1 = noise3(x * 1.15 + 3.1, y * 1.15 + 1.7, z * 1.15 + 5.3);
  const n2 = noise3(x * 2.3 + 9.1, y * 2.3 + 4.4, z * 2.3 + 0.7);
  return (0.17 * Math.exp(-((n1 / 0.17) ** 2)) + 0.1 * Math.exp(-((n2 / 0.22) ** 2))) * sstep(0.35, 1.3, z);
};

/** Đường rãnh bên (Sylvius): từ cực thái dương lên cao dần về phía sau */
const SYL = {ax: 2.3, ay: -0.35, bx: -1.8, by: 0.6};
const sylY = (x: number) => SYL.ay + ((SYL.by - SYL.ay) / (SYL.bx - SYL.ax)) * (x - SYL.ax);
/** Uốn nhẹ toạ độ (x, y) bằng nhiễu để đường ranh giữa các thùy và rãnh bên lượn như thật, không thẳng như thước kẻ */
const warpX = (x: number, y: number) => x + 0.24 * noise3(x * 0.8 + 1.3, y * 0.8 + 2.1, 7.7);
const warpY = (x: number, y: number) => y + 0.24 * noise3(x * 0.8 + 6.1, y * 0.8 + 3.3, 2.9);

/** Trường của một bán cầu phải có nếp nhăn; âm là bên trong */
export const hemiField = (x: number, y: number, z: number) => {
  let d = cerebrumOuter(x, y, z);
  d = smax(d, 0.07 - z, 0.12);
  d += folds(x, y, z);
  const groove = Math.max(seg2(warpX(x, y), warpY(x, y), SYL.ax, SYL.ay, SYL.bx, SYL.by) - 0.13, 2.15 - z);
  return smax(d, -groove, 0.08);
};

/* ---------------- bốn thùy: miền (dương = bên trong) cắt theo rãnh giữa, rãnh bên, rãnh chẩm ---------------- */
const gC = (x: number, y: number) => (x - 0.2 - 0.4 * (2.0 - y)) / 1.077;
const gO = (x: number, y: number) => x + 2.0 - 0.1 * (y - 0.5);
const sy = (x: number, y: number) => (y - sylY(x)) / 1.027;
/** Biên phía trước của thùy thái dương: cực thái dương tròn (parabol) thay vì cắt thẳng đứng */
const poleX = (y: number) => 2.55 - 0.45 * ((y + 1.0) / 0.9) ** 2;
export type LobeKey = 'frontal' | 'parietal' | 'temporal' | 'occipital';
export const LOBES: LobeKey[] = ['frontal', 'parietal', 'temporal', 'occipital'];
const regionRaw: Record<LobeKey, (x: number, y: number) => number> = {
  frontal: (x, y) => Math.min(gC(x, y), Math.max(sy(x, y), x - poleX(y))),
  parietal: (x, y) => Math.min(-gC(x, y), gO(x, y), sy(x, y)),
  temporal: (x, y) => Math.min(-sy(x, y), poleX(y) - x, gO(x, y)),
  occipital: (x, y) => -gO(x, y),
};
const region = Object.fromEntries(LOBES.map((k) => [k, (x: number, y: number) => regionRaw[k](warpX(x, y), warpY(x, y))])) as Record<LobeKey, (x: number, y: number) => number>;
/** Tâm của từng thùy (bán cầu phải), dùng cho hiệu ứng "bung ra" và đặt nhãn */
export const LOBE_CENTER: Record<LobeKey, THREE.Vector3> = {
  frontal: V(2.0, 0.9, 1.9),
  parietal: V(-0.7, 1.4, 2.0),
  temporal: V(0.2, -0.9, 2.2),
  occipital: V(-2.8, 0.2, 1.4),
};

/* ---------------- lưới lấy mẫu và marching cubes ---------------- */
type Grid = {x0: number; y0: number; z0: number; h: number; nx: number; ny: number; nz: number};
const makeGrid = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, h: number): Grid => ({
  x0,
  y0,
  z0,
  h,
  nx: Math.round((x1 - x0) / h) + 1,
  ny: Math.round((y1 - y0) / h) + 1,
  nz: Math.round((z1 - z0) / h) + 1,
});
const sample = (g: Grid, fn: (x: number, y: number, z: number) => number) => {
  const out = new Float32Array(g.nx * g.ny * g.nz);
  let n = 0;
  for (let k = 0; k < g.nz; k++) {
    const z = g.z0 + k * g.h;
    for (let j = 0; j < g.ny; j++) {
      const y = g.y0 + j * g.h;
      for (let i = 0; i < g.nx; i++) out[n++] = fn(g.x0 + i * g.h, y, z);
    }
  }
  return out;
};
/** Giao trường với một miền theo (x, y): max(f, -miền) */
const intersect = (g: Grid, field: Float32Array, reg: (x: number, y: number) => number) => {
  const out = new Float32Array(field.length);
  let n = 0;
  for (let k = 0; k < g.nz; k++)
    for (let j = 0; j < g.ny; j++) {
      const y = g.y0 + j * g.h;
      for (let i = 0; i < g.nx; i++, n++) out[n] = Math.max(field[n], -reg(g.x0 + i * g.h, y));
    }
  return out;
};

const CORNER = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
const EDGE_LOW = [0, 1, 3, 0, 4, 5, 7, 4, 0, 1, 2, 3];
const EDGE_UP = [1, 2, 2, 3, 5, 6, 6, 7, 4, 5, 6, 7];
const EDGE_AXIS = [0, 1, 0, 1, 0, 1, 0, 1, 2, 2, 2, 2];

/** Dựng mặt từ trường f (âm = bên trong); pháp tuyến lấy từ độ dốc của chính trường đó nên mặt cắt phẳng có pháp tuyến đúng */
const polygonise = (g: Grid, f: Float32Array) => {
  const {nx, ny, nz, h} = g;
  const N = nx * ny * nz;
  const cache = new Int32Array(N * 3).fill(-1);
  const pos: number[] = [];
  const nor: number[] = [];
  const idx: number[] = [];
  const at = (i: number, j: number, k: number) => f[i + nx * (j + ny * k)];
  const gradAt = (i: number, j: number, k: number, out: number[]) => {
    const ia = Math.max(0, i - 1);
    const ib = Math.min(nx - 1, i + 1);
    const ja = Math.max(0, j - 1);
    const jb = Math.min(ny - 1, j + 1);
    const ka = Math.max(0, k - 1);
    const kb = Math.min(nz - 1, k + 1);
    out[0] = at(ib, j, k) - at(ia, j, k);
    out[1] = at(i, jb, k) - at(i, ja, k);
    out[2] = at(i, j, kb) - at(i, j, ka);
  };
  const gl = [0, 0, 0];
  const gu = [0, 0, 0];
  const cv = new Float64Array(8);
  const cn = new Int32Array(8);
  const ids = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let ci = 0;
        for (let c = 0; c < 8; c++) {
          const o = CORNER[c];
          const n = i + o[0] + nx * (j + o[1] + ny * (k + o[2]));
          cn[c] = n;
          cv[c] = f[n];
          if (cv[c] < 0) ci |= 1 << c;
        }
        const bits = edgeTable[ci];
        if (bits === 0) continue;
        for (let e = 0; e < 12; e++) {
          if (!(bits & (1 << e))) continue;
          const lo = EDGE_LOW[e];
          const up = EDGE_UP[e];
          const key = cn[lo] * 3 + EDGE_AXIS[e];
          let id = cache[key];
          if (id < 0) {
            const vl = cv[lo];
            const vu = cv[up];
            const t = Math.abs(vl - vu) < 1e-12 ? 0.5 : vl / (vl - vu);
            const ol = CORNER[lo];
            const ou = CORNER[up];
            pos.push(g.x0 + (i + ol[0] + (ou[0] - ol[0]) * t) * h, g.y0 + (j + ol[1] + (ou[1] - ol[1]) * t) * h, g.z0 + (k + ol[2] + (ou[2] - ol[2]) * t) * h);
            gradAt(i + ol[0], j + ol[1], k + ol[2], gl);
            gradAt(i + ou[0], j + ou[1], k + ou[2], gu);
            const nxv = gl[0] + (gu[0] - gl[0]) * t;
            const nyv = gl[1] + (gu[1] - gl[1]) * t;
            const nzv = gl[2] + (gu[2] - gl[2]) * t;
            const l = Math.hypot(nxv, nyv, nzv) || 1;
            id = nor.length / 3;
            nor.push(nxv / l, nyv / l, nzv / l);
            cache[key] = id;
          }
          ids[e] = id;
        }
        for (let m = 0; triTable[ci * 16 + m] !== -1; m += 3) {
          const a = ids[triTable[ci * 16 + m]];
          const b = ids[triTable[ci * 16 + m + 1]];
          const c = ids[triTable[ci * 16 + m + 2]];
          if (a === b || b === c || a === c) continue;
          const e1x = pos[b * 3] - pos[a * 3];
          const e1y = pos[b * 3 + 1] - pos[a * 3 + 1];
          const e1z = pos[b * 3 + 2] - pos[a * 3 + 2];
          const e2x = pos[c * 3] - pos[a * 3];
          const e2y = pos[c * 3 + 1] - pos[a * 3 + 1];
          const e2z = pos[c * 3 + 2] - pos[a * 3 + 2];
          const fx = e1y * e2z - e1z * e2y;
          const fy = e1z * e2x - e1x * e2z;
          const fz = e1x * e2y - e1y * e2x;
          const d = fx * (nor[a * 3] + nor[b * 3] + nor[c * 3]) + fy * (nor[a * 3 + 1] + nor[b * 3 + 1] + nor[c * 3 + 1]) + fz * (nor[a * 3 + 2] + nor[b * 3 + 2] + nor[c * 3 + 2]);
          if (d >= 0) idx.push(a, b, c);
          else idx.push(a, c, b);
        }
      }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setIndex(idx);
  geo.computeBoundingSphere();
  return geo;
};

/** Bản lật gương qua mặt phẳng z = 0 (bán cầu trái), giữ mặt quay đúng chiều */
const mirrorZ = (src: THREE.BufferGeometry) => {
  const g = src.clone();
  const p = g.getAttribute('position') as THREE.BufferAttribute;
  const n = g.getAttribute('normal') as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    p.setZ(i, -p.getZ(i));
    n.setZ(i, -n.getZ(i));
  }
  const ix = g.getIndex()!;
  for (let i = 0; i < ix.count; i += 3) {
    const b = ix.getX(i + 1);
    ix.setX(i + 1, ix.getX(i + 2));
    ix.setX(i + 2, b);
  }
  g.computeBoundingSphere();
  return g;
};

/* ---------------- các bộ phận ---------------- */
const GRID_HEMI = makeGrid(-3.5, 3.5, -2.2, 2.6, 0, 3.0, 0.05);

const stemField = (x: number, y: number, z: number) => {
  let d = capsule(x, y, z, [0.15, -0.9, 0], [-0.05, -2.2, 0], 0.42);
  d = smin(d, capsule(x, y, z, [-0.05, -2.2, 0], [-0.35, -3.3, 0], 0.34), 0.35);
  d = smin(d, ell(x, y, z, 0.18, -1.65, 0.1, 0.55, 0.45, 0.55), 0.3);
  return smin(d, capsule(x, y, z, [-0.35, -3.3, 0], [-0.5, -4.1, 0], 0.2), 0.3);
};

let brainCache:
  | {
      lobes: Record<LobeKey, {right: THREE.BufferGeometry; left: THREE.BufferGeometry}>;
      /** Cả bán cầu liền một khối, không cắt thùy: dùng cho dạng trong suốt (không thấy mặt cắt giữa các thùy) */
      whole: {right: THREE.BufferGeometry; left: THREE.BufferGeometry};
      cerebellum: THREE.BufferGeometry;
      stem: THREE.BufferGeometry;
    }
  | undefined;
export const brain = () => {
  if (brainCache) return brainCache;
  const g = GRID_HEMI;
  const base = sample(g, hemiField);
  const lobes = Object.fromEntries(
    LOBES.map((k) => {
      const right = polygonise(g, intersect(g, base, region[k]));
      return [k, {right, left: mirrorZ(right)}];
    }),
  ) as Record<LobeKey, {right: THREE.BufferGeometry; left: THREE.BufferGeometry}>;
  const wholeRight = polygonise(g, base);
  const gc = makeGrid(-3.7, -0.7, -2.9, -0.9, -2.1, 2.1, 0.05);
  const gs = makeGrid(-1.2, 0.9, -4.3, -0.7, -0.8, 0.8, 0.05);
  brainCache = {lobes, whole: {right: wholeRight, left: mirrorZ(wholeRight)}, cerebellum: polygonise(gc, sample(gc, cerebellumField)), stem: polygonise(gs, sample(gs, stemField))};
  return brainCache;
};

/** Mặt trơn bao quanh đại não và tiểu não, nở ra `offset` đơn vị (màng não, dịch não tủy) */
const shellCache = new Map<number, THREE.BufferGeometry>();
export const shell = (offset: number) => {
  let geo = shellCache.get(offset);
  if (!geo) {
    const g = makeGrid(-4.4, 4.4, -3.2, 3.2, -3.6, 3.6, 0.1);
    geo = polygonise(g, sample(g, (x, y, z) => wrapOuter(x, y, z) - offset));
    shellCache.set(offset, geo);
  }
  return geo;
};

/** Hộp sọ hoạt hình: vòm sọ bao quanh não, thêm xương mặt, hàm dưới, hốc mắt và hốc mũi để nhìn ra là đầu lâu (mờ, không có mặt người) */
export const skullGeo = () => {
  let geo = shellCache.get(-1);
  if (!geo) {
    const g = makeGrid(-4.3, 5.0, -4.3, 3.4, -3.6, 3.6, 0.1);
    geo = polygonise(
      g,
      sample(g, (x, y, z) => {
        const az = Math.abs(z);
        let d = ell(x, y, az, 0, 0.15, 0, 3.7, 2.85, 3.1);
        d = smin(d, ell(x, y, az, 2.75, -1.55, 0, 1.3, 1.2, 1.55), 0.6);
        d = smin(d, ell(x, y, az, 2.1, -3.0, 0, 1.15, 0.75, 1.4), 0.5);
        d = smax(d, -(Math.hypot(x - 3.3, y + 0.75, az - 1.05) - 0.52), 0.15);
        d = smax(d, -(ell(x, y, az, 3.95, -1.5, 0, 0.45, 0.5, 0.38)), 0.1);
        return d;
      }),
    );
    shellCache.set(-1, geo);
  }
  return geo;
};

/* ---------------- điểm trên mặt não (đặt mạch máu, tia sáng, mặt nhân vật) ---------------- */
/** Cao độ z của mặt bán cầu phải tại (x, y); null nếu ngoài não */
export const surfaceZ = (x: number, y: number) => {
  if (hemiField(x, y, 0.2) > 0) return null;
  let lo = 0.2;
  let hi = 3.2;
  for (let i = 0; i < 28; i++) {
    const m = (lo + hi) / 2;
    if (hemiField(x, y, m) > 0) hi = m;
    else lo = m;
  }
  return lo;
};
const onSurface = (x: number, y: number, lift: number) => {
  const z = surfaceZ(x, y);
  return V(x, y, (z ?? 2.2) + lift);
};

/** Đường mạch máu bám mặt bán cầu phải: các điểm (x, y) rồi chiếu lên mặt não */
const VESSEL_XY: number[][][] = [
  [[-0.2, -1.1], [0.2, -0.2], [0.6, 0.8], [0.9, 1.7], [1.2, 2.1]],
  [[-0.2, -1.1], [-0.9, -0.3], [-1.6, 0.7], [-2.2, 1.4], [-2.8, 1.2]],
  [[1.4, -1.5], [1.9, -0.6], [2.4, 0.2], [2.9, 0.6]],
  [[-0.6, -1.2], [-1.8, -1.0], [-2.6, -0.4], [-3.0, 0.3]],
  [[0.2, -0.3], [-0.5, 0.8], [-0.4, 1.9]],
];
export const vesselCurves = (lift: number, side: 1 | -1 = 1) =>
  VESSEL_XY.map((pts) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => {
    const p = onSurface(x, y, lift);
    return V(p.x, p.y, p.z * side);
  }), false, 'centripetal'));

/** Điểm ngẫu nhiên trên mặt bán cầu phải (cho tia sáng hoạt động ban đêm) */
export const surfaceSpots = (n: number, seed: number) => {
  const r = mulberry(seed);
  const out: {p: THREE.Vector3; n: THREE.Vector3}[] = [];
  let tries = 0;
  while (out.length < n && tries++ < n * 40) {
    const x = -3.0 + 6.0 * r();
    const y = -1.6 + 4.0 * r();
    const z = surfaceZ(x, y);
    if (z === null || z < 1.2) continue;
    const e = 0.03;
    const nn = V(hemiField(x + e, y, z) - hemiField(x - e, y, z), hemiField(x, y + e, z) - hemiField(x, y - e, z), hemiField(x, y, z + e) - hemiField(x, y, z - e)).normalize();
    out.push({p: V(x, y, z), n: nn});
  }
  return out;
};

/* ---------------- hồi hải mã: ống cong hình "con cá ngựa" nằm trong thùy thái dương ---------------- */
const HIPPO_PTS = [V(1.35, -0.95, 1.6), V(0.5, -1.0, 1.5), V(-0.45, -0.7, 1.35), V(-1.1, -0.05, 1.15), V(-1.3, 0.8, 1.0)];
export const HIPPO_CURVE = new THREE.CatmullRomCurve3(HIPPO_PTS, false, 'centripetal');
export const HIPPO_CURVE_L = new THREE.CatmullRomCurve3(HIPPO_PTS.map((p) => V(p.x, p.y, -p.z)), false, 'centripetal');
export const hippoRadius = (u: number) => {
  const head = 0.2 * Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, u / 0.12)) ** 2));
  const body = 0.11 + 0.08 * (1 - u) + 0.02 * Math.sin(u * 22);
  const tail = Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.9) / 0.1) ** 2));
  return Math.max(head, body) * tail;
};
let hippoCache: {right: THREE.BufferGeometry; left: THREE.BufferGeometry} | undefined;
export const hippo = () => {
  if (!hippoCache) {
    const a = new Pipe(HIPPO_CURVE, 60, 10).update(hippoRadius);
    const b = new Pipe(HIPPO_CURVE_L, 60, 10).update(hippoRadius);
    hippoCache = {right: a.geometry, left: b.geometry};
  }
  return hippoCache;
};

/* ---------------- mạng tế bào thần kinh bên trong não: nút và đường nối, gom thành vài hình lớn ---------------- */
export const NET_NODES = (() => {
  const r = mulberry(5);
  const out: THREE.Vector3[] = [];
  let tries = 0;
  while (out.length < 46 && tries++ < 4000) {
    const p = V(-3.0 + 6.0 * r(), -1.2 + 3.4 * r(), 0.45 + 2.2 * r());
    if (hemiField(p.x, p.y, p.z) < -0.45 && out.every((q) => q.distanceTo(p) > 0.62)) out.push(p);
  }
  return out;
})();
export const netLines = () => {
  const gs: THREE.BufferGeometry[] = [];
  const seen = new Set<string>();
  NET_NODES.forEach((a, i) => {
    NET_NODES.map((b, j) => ({j, d: a.distanceTo(b)}))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3)
      .forEach(({j}) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) return;
        seen.add(key);
        const b = NET_NODES[j];
        for (const s of [1, -1]) {
          const pa = V(a.x, a.y, a.z * s);
          const pb = V(b.x, b.y, b.z * s);
          const mid = pa.clone().lerp(pb, 0.5).add(V(0.12 * Math.sin(i * 3.1), 0.12 * Math.cos(j * 2.3), 0));
          const tube = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(pa, mid, pb), 6, 0.035, 4, false);
          tube.deleteAttribute('uv');
          gs.push(tube);
        }
      });
  });
  return mergeGeometries(gs)!;
};
