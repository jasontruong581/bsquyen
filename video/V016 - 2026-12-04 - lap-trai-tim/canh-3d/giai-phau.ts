/* Hình học V016 (lắp trái tim), sinh hoàn toàn bằng code, không tải mô hình ngoài.
   Cách làm: tâm thất trái và phải là hai elip hòa vào nhau (hàm khoảng cách có dấu), tâm nhĩ và tiểu nhĩ là các elip nhỏ hơn; thành cơ là phần giữa mặt ngoài và hai buồng
   rỗng (buồng thất phải chừa nguyên vùng của thất trái, nên thành thất trái và vách dày, thành thất phải mỏng); mặt dựng bằng marching cubes, pháp tuyến lấy từ độ dốc của
   trường nên mặt cắt phẳng có pháp tuyến đúng. Động mạch chủ, động mạch phổi, tĩnh mạch và mạch vành là ống (TubeGeometry) theo đường cong; mạch vành được kéo sát mặt tim.
   Hệ toạ độ cục bộ của tim: trục tim là y (đỉnh tim ở dưới, lệch về +x tức bên trái bệnh nhân), z hướng về người xem (mặt trước tim), nhìn từ phía trước nên tâm nhĩ phải ở
   bên trái màn hình (x âm). Toàn bộ nhóm được nghiêng nhẹ (HEART_TILT) khi dựng. */
import * as THREE from 'three';
import {edgeTable as edgeTableRaw, triTable as triTableRaw} from 'three/examples/jsm/objects/MarchingCubes.js';

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const mulberry = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Hai bảng marching cubes của three, thực chất là mảng phẳng (256 và 256x16 phần tử); kiểu khai báo của thư viện ghi sai */
const edgeTable = edgeTableRaw as unknown as Int32Array;
const triTable = triTableRaw as unknown as Int32Array;

const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};

type E6 = readonly [number, number, number, number, number, number];
const ell = (x: number, y: number, z: number, e: E6) => (Math.hypot((x - e[0]) / e[3], (y - e[1]) / e[4], (z - e[2]) / e[5]) - 1) * Math.min(e[3], e[4], e[5]);

/* ---------------- các khối của tim (toạ độ cục bộ) ---------------- */
/** [tâm x, y, z, bán kính x, y, z] */
export const E = {
  lv: [0.75, -0.55, -0.15, 1.5, 2.55, 1.35],
  rv: [-1.1, -0.05, 0.5, 1.4, 1.95, 1.25],
  lvCav: [0.8, -0.55, -0.15, 0.92, 2.0, 0.8],
  rvCav: [-1.15, -0.1, 0.55, 1.15, 1.7, 1.0],
  ra: [-1.85, 1.9, 0.0, 1.1, 1.1, 1.05],
  raa: [-0.6, 2.45, 0.85, 0.62, 0.5, 0.45],
  la: [0.95, 1.9, -1.05, 1.25, 0.95, 1.1],
  laa: [2.15, 1.95, 0.1, 0.75, 0.45, 0.42],
  raCav: [-1.85, 1.95, 0.0, 0.82, 0.82, 0.8],
  laCav: [0.95, 1.9, -1.05, 0.98, 0.72, 0.85],
} as const satisfies Record<string, E6>;

const ventOuter = (x: number, y: number, z: number) => smin(ell(x, y, z, E.lv), ell(x, y, z, E.rv), 0.55);
const raOuter = (x: number, y: number, z: number) => smin(ell(x, y, z, E.ra), ell(x, y, z, E.raa), 0.35);
const laOuter = (x: number, y: number, z: number) => smin(ell(x, y, z, E.la), ell(x, y, z, E.laa), 0.35);
/** Buồng thất trái, và buồng thất phải (bỏ vùng của thất trái nên phần vách thuộc về thành dày của thất trái) */
const lvCavity = (x: number, y: number, z: number) => ell(x, y, z, E.lvCav);
const rvCavity = (x: number, y: number, z: number) => Math.max(ell(x, y, z, E.rvCav), -ell(x, y, z, E.lv));
/** Mặt ngoài của toàn bộ tim (để kéo mạch vành sát mặt) */
const outerAll = (x: number, y: number, z: number) => Math.min(ventOuter(x, y, z), raOuter(x, y, z), laOuter(x, y, z));

/** Mặt cắt bổ phía trước: bỏ phần z > ZC để thấy thành dày/mỏng và vách */
export const ZC = 0.42;

/* ---------------- lưới lấy mẫu và marching cubes ---------------- */
type Grid = {x0: number; y0: number; z0: number; h: number; nx: number; ny: number; nz: number};
const makeGrid = (b: [number, number, number, number, number, number], h: number): Grid => ({
  x0: b[0],
  y0: b[2],
  z0: b[4],
  h,
  nx: Math.round((b[1] - b[0]) / h) + 1,
  ny: Math.round((b[3] - b[2]) / h) + 1,
  nz: Math.round((b[5] - b[4]) / h) + 1,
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

const CORNER = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
const EDGE_LOW = [0, 1, 3, 0, 4, 5, 7, 4, 0, 1, 2, 3];
const EDGE_UP = [1, 2, 2, 3, 5, 6, 6, 7, 4, 5, 6, 7];
const EDGE_AXIS = [0, 1, 0, 1, 0, 1, 0, 1, 2, 2, 2, 2];

/** Dựng mặt từ trường f (âm = bên trong) */
const polygonise = (g: Grid, f: Float32Array) => {
  const {nx, ny, nz, h} = g;
  const N = nx * ny * nz;
  const cache = new Int32Array(N * 3).fill(-1);
  const pos: number[] = [];
  const nor: number[] = [];
  const idx: number[] = [];
  const at = (i: number, j: number, k: number) => f[i + nx * (j + ny * k)];
  const gradAt = (i: number, j: number, k: number, out: number[]) => {
    out[0] = at(Math.min(nx - 1, i + 1), j, k) - at(Math.max(0, i - 1), j, k);
    out[1] = at(i, Math.min(ny - 1, j + 1), k) - at(i, Math.max(0, j - 1), k);
    out[2] = at(i, j, Math.min(nz - 1, k + 1)) - at(i, j, Math.max(0, k - 1));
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

const H = 0.075;
const mc = (bounds: [number, number, number, number, number, number], fn: (x: number, y: number, z: number) => number, h = H) => {
  const g = makeGrid(bounds, h);
  return polygonise(g, sample(g, fn));
};

/** Gỡ cạnh dư: các trường dựng theo khối bao nên không có mặt chạm biên lưới nếu khối bao đủ rộng */
const VENT_BOX: [number, number, number, number, number, number] = [-2.8, 2.6, -3.4, 2.4, -1.8, 2.0];
const SPLIT = (x: number, y: number, z: number) => ell(x, y, z, E.lv);

/* Mỗi bộ phận được dựng một lần, khi cần (tránh tốn thời gian ở các khung không dùng) */
const memo = <T,>(f: () => T) => {
  let v: T | undefined;
  return () => (v ??= f());
};

/** Khối tâm thất đóng kín, chia theo vùng: phần thuộc thất trái (trong elip thất trái) và phần còn lại là thất phải */
export const ventClosed = memo(() => ({
  lv: mc(VENT_BOX, (x, y, z) => Math.max(ventOuter(x, y, z), SPLIT(x, y, z) - 0.02)),
  rv: mc(VENT_BOX, (x, y, z) => Math.max(ventOuter(x, y, z), -SPLIT(x, y, z) - 0.02)),
}));
/** Cả khối tâm thất liền một mảnh (cho cảnh "khối cơ rỗng" và vỏ trong suốt) */
export const ventWhole = memo(() => mc(VENT_BOX, ventOuter));

/** Thành cơ đã bổ phía trước: thành thất trái dày (cả vách), thành thất phải mỏng */
const wallField = (x: number, y: number, z: number) => Math.max(ventOuter(x, y, z), -Math.min(lvCavity(x, y, z), rvCavity(x, y, z)), z - ZC);
const WALL_BOX: [number, number, number, number, number, number] = [-2.8, 2.6, -3.4, 2.4, -1.8, ZC + 0.1];
export const wallCut = memo(() => ({
  lv: mc(WALL_BOX, (x, y, z) => Math.max(wallField(x, y, z), SPLIT(x, y, z) - 0.02), 0.04),
  rv: mc(WALL_BOX, (x, y, z) => Math.max(wallField(x, y, z), -SPLIT(x, y, z) - 0.02), 0.04),
}));

/** Mặt cắt phẳng (các tam giác nằm đúng trên mặt z = ZC) của thành đã bổ, tách riêng để tô màu mô cắt cho thấy bề dày thành */
const capOf = (src: THREE.BufferGeometry) => {
  const p = src.getAttribute('position') as THREE.BufferAttribute;
  const ix = src.getIndex()!;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i < ix.count; i += 3) {
    const a = ix.getX(i);
    const b = ix.getX(i + 1);
    const c = ix.getX(i + 2);
    if (Math.abs(p.getZ(a) - ZC) < 1e-3 && Math.abs(p.getZ(b) - ZC) < 1e-3 && Math.abs(p.getZ(c) - ZC) < 1e-3) {
      const n = pos.length / 3;
      for (const v of [a, b, c]) pos.push(p.getX(v), p.getY(v), ZC + 0.012);
      idx.push(n, n + 1, n + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
  g.setIndex(idx);
  return g;
};
export const wallCaps = memo(() => ({lv: capOf(wallCut().lv), rv: capOf(wallCut().rv)}));

/** Vách liên thất: phần thành dày của thất trái nằm trong vùng buồng thất phải (tấm cong ngăn đôi hai thất) */
export const septumGeo = memo(() =>
  mc(VENT_BOX, (x, y, z) => Math.max(ell(x, y, z, E.lv), -lvCavity(x, y, z), ell(x, y, z, E.rvCav) - 0.3)),
);

/** Tâm nhĩ phải (kèm tiểu nhĩ) và tâm nhĩ trái, mỗi bên một mảnh đóng kín */
export const atriaClosed = memo(() => ({
  ra: mc([-3.2, 0.3, 0.2, 3.6, -1.5, 1.9], raOuter),
  la: mc([-0.6, 3.6, 0.6, 3.2, -2.5, 1.0], laOuter),
}));

/** Buồng chứa máu: thất phải hình lưỡi liềm (bỏ vùng thất trái) dựng bằng marching cubes, các buồng còn lại là elip */
export const rvFill = memo(() =>
  mc([-2.6, 0.4, -2.6, 1.9, -0.8, 1.9], (x, y, z) => smin(rvCavity(x, y, z), ell(x, y, z, [-0.95, 1.1, 0.75, 0.52, 0.55, 0.48]), 0.3) + 0.04, 0.06),
);
/** Một khoang duy nhất (cảnh "chỉ có một khoang") */
export const oneCavity = memo(() => mc(VENT_BOX, (x, y, z) => smin(lvCavity(x, y, z), ell(x, y, z, E.rvCav), 0.35) + 0.02, 0.08));

/* ---------------- đường cong: mạch máu lớn, mạch vành, đường máu chảy ---------------- */
const catmull = (pts: THREE.Vector3[]) => new THREE.CatmullRomCurve3(pts, false, 'centripetal');
export const tube = (c: THREE.Curve<THREE.Vector3>, r: number, seg = 48, radial = 10) => {
  const g = new THREE.TubeGeometry(c, seg, r, radial, false);
  g.deleteAttribute('uv');
  return g;
};

export const AORTA = catmull([V(0.3, 1.5, -0.05), V(0.28, 2.6, -0.15), V(0.4, 3.7, -0.35), V(0.95, 4.5, -0.6), V(1.8, 4.6, -0.85), V(2.4, 3.9, -1.0), V(2.55, 2.9, -1.1), V(2.55, 1.9, -1.15)]);
export const AORTA_R = 0.58;
export const AORTA_BRANCHES = [
  catmull([V(0.85, 4.45, -0.6), V(0.75, 5.0, -0.58), V(0.7, 5.5, -0.55)]),
  catmull([V(1.35, 4.68, -0.75), V(1.42, 5.1, -0.78), V(1.5, 5.6, -0.8)]),
  catmull([V(1.95, 4.55, -0.9), V(2.1, 5.0, -0.92), V(2.25, 5.5, -0.92)]),
];
export const PULM = catmull([V(-0.6, 1.5, 0.85), V(-0.45, 2.5, 0.8), V(-0.15, 3.4, 0.55), V(0.05, 3.9, 0.3)]);
export const PULM_R = 0.5;
export const PA_RIGHT = catmull([V(0.0, 3.9, 0.25), V(-1.0, 4.15, -0.3), V(-2.2, 4.0, -0.8), V(-3.3, 3.5, -1.5)]);
export const PA_LEFT = catmull([V(0.1, 3.9, 0.25), V(1.2, 3.85, -0.2), V(2.3, 3.55, -0.7), V(3.3, 3.15, -1.5)]);
export const PA_R = 0.36;
export const SVC = catmull([V(-1.9, 2.5, 0.0), V(-1.95, 3.5, -0.05), V(-1.9, 4.4, -0.15), V(-1.88, 5.3, -0.2)]);
export const SVC_R = 0.42;
export const IVC = catmull([V(-1.8, 1.2, -0.3), V(-1.75, 0.2, -0.55), V(-1.7, -0.9, -0.75)]);
export const IVC_R = 0.45;
export const PVEINS = [
  catmull([V(-0.1, 2.1, -1.5), V(-1.2, 2.6, -2.0), V(-3.1, 3.1, -2.3)]),
  catmull([V(0.1, 1.5, -1.6), V(-1.2, 1.8, -2.1), V(-3.2, 2.3, -2.4)]),
  catmull([V(1.8, 2.3, -1.5), V(2.6, 2.8, -2.0), V(3.2, 3.2, -2.3)]),
  catmull([V(1.9, 1.5, -1.5), V(2.7, 1.8, -2.0), V(3.3, 2.0, -2.3)]),
];
export const PV_R = 0.3;

/** Kéo một điểm sát mặt ngoài tim, nằm lệch ra `lift` */
const snap = (p: THREE.Vector3, lift: number) => {
  const q = p.clone();
  const e = 0.01;
  for (let it = 0; it < 12; it++) {
    const d = outerAll(q.x, q.y, q.z);
    const gx = outerAll(q.x + e, q.y, q.z) - outerAll(q.x - e, q.y, q.z);
    const gy = outerAll(q.x, q.y + e, q.z) - outerAll(q.x, q.y - e, q.z);
    const gz = outerAll(q.x, q.y, q.z + e) - outerAll(q.x, q.y, q.z - e);
    const l = Math.hypot(gx, gy, gz) || 1;
    q.x -= (gx / l) * (d - lift) * 0.8;
    q.y -= (gy / l) * (d - lift) * 0.8;
    q.z -= (gz / l) * (d - lift) * 0.8;
  }
  return q;
};
const onHeart = (pts: [number, number, number][], lift = 0.02) => {
  const c = catmull(pts.map((p) => snap(V(p[0], p[1], p[2]), lift)));
  // đường cong đã kéo sát mặt: lấy mẫu lại dày rồi kéo lại một lần nữa để ống bám đều
  const dense = c.getSpacedPoints(36).map((p) => snap(p, lift));
  return catmull(dense);
};
export const CORONARIES = memo(() => [
  onHeart([[0.0, 1.95, 0.55], [-0.9, 1.55, 1.15], [-1.9, 0.9, 1.15], [-2.45, -0.1, 0.9], [-2.3, -1.3, 0.6], [-1.6, -2.1, 0.1], [-0.9, -2.4, -0.3]]),
  onHeart([[0.55, 1.85, 0.6], [0.15, 0.8, 1.3], [0.1, -0.3, 1.55], [0.3, -1.4, 1.45], [0.6, -2.4, 1.0], [0.8, -3.0, 0.4]]),
  onHeart([[0.9, 1.85, 0.3], [1.7, 1.4, 0.65], [2.25, 0.6, 0.5], [2.35, -0.4, 0.1], [2.1, -1.5, -0.3]]),
]);
export const CORONARY_R = 0.105;

/** Nút xoang: đỉnh tâm nhĩ phải (gần chỗ tĩnh mạch chủ trên đổ vào), kéo sát mặt */
export const NODE_P = memo(() => snap(V(-1.55, 2.85, 0.5), 0.0));

/* ---------------- các van: tâm, hướng máu chảy, bán kính ---------------- */
export type ValveSpec = {c: THREE.Vector3; dir: THREE.Vector3; r: number; leaflets: number; semi: boolean};
export const VALVES: Record<'tri' | 'mit' | 'pul' | 'aor', ValveSpec> = {
  tri: {c: V(-1.65, 1.15, 0.3), dir: V(0.12, -1, 0.05).normalize(), r: 0.76, leaflets: 3, semi: false},
  mit: {c: V(0.9, 1.3, -0.55), dir: V(-0.05, -1, 0.18).normalize(), r: 0.7, leaflets: 2, semi: false},
  pul: {c: V(-0.6, 1.6, 0.85), dir: V(0.25, 1, -0.08).normalize(), r: 0.6, leaflets: 3, semi: true},
  aor: {c: V(0.3, 1.8, -0.08), dir: V(0.0, 1, -0.1).normalize(), r: 0.6, leaflets: 3, semi: true},
};

/** Đường máu chảy: các điểm đi qua buồng và van (xanh: từ cơ thể lên phổi; đỏ: từ phổi đi khắp cơ thể) */
const P = (c: THREE.CatmullRomCurve3, u: number) => c.getPointAt(u);
const raC = V(-1.85, 1.95, 0.0);
const rvC = V(-1.45, 0.1, 0.55);
const laC = V(0.95, 1.9, -1.05);
const lvC = V(0.8, 0.0, -0.15);
export const FLOW = {
  blueSvc: catmull([P(SVC, 1), P(SVC, 0.6), P(SVC, 0.15), V(-1.85, 2.6, 0.05), raC, VALVES.tri.c, rvC.clone().add(V(0.1, 0.2, 0)), V(-1.1, 0.9, 0.75), VALVES.pul.c, P(PULM, 0.5), P(PULM, 1), P(PA_RIGHT, 0.4), P(PA_RIGHT, 1)]),
  blueIvc: catmull([P(IVC, 1), P(IVC, 0.5), P(IVC, 0), V(-1.82, 1.1, -0.1), raC, VALVES.tri.c, rvC.clone().add(V(0.1, 0.2, 0)), V(-1.1, 0.9, 0.75), VALVES.pul.c, P(PULM, 0.5), P(PULM, 1), P(PA_LEFT, 0.4), P(PA_LEFT, 1)]),
  redRight: catmull([P(PVEINS[0], 1), P(PVEINS[0], 0.4), P(PVEINS[0], 0), V(0.3, 2.0, -1.2), laC, VALVES.mit.c, lvC, V(0.3, 1.0, -0.1), VALVES.aor.c, P(AORTA, 0.25), P(AORTA, 0.5), P(AORTA, 0.7), P(AORTA, 0.88), P(AORTA, 1)]),
  redLeft: catmull([P(PVEINS[2], 1), P(PVEINS[2], 0.4), P(PVEINS[2], 0), V(1.7, 2.0, -1.2), laC, VALVES.mit.c, lvC, V(0.3, 1.0, -0.1), VALVES.aor.c, P(AORTA, 0.25), P(AORTA, 0.5), P(AORTA, 0.7), P(AORTA, 0.88), P(AORTA, 1)]),
};
export const LUNG_R = V(-3.9, 3.2, -2.0);
export const LUNG_L = V(3.9, 2.7, -2.0);

/** Đường lan của tín hiệu điện: từ nút xoang xuống đỉnh tim, bám mặt trước tim */
export const ELEC = memo(() => onHeart([[-1.55, 2.85, 0.5], [-1.4, 1.9, 1.0], [-0.9, 1.1, 1.5], [-0.3, 0.2, 1.75], [0.3, -1.0, 1.7], [0.7, -2.2, 1.2], [0.8, -3.0, 0.4]], 0.14));

/** Nghiêng cả tim khi dựng (độ quay quanh trục z) */
export const HEART_TILT = 0.3;
export const HEART_POS = V(0, -1.0, 0);
export const HEART_SCALE = 0.8;
/** Đổi một điểm cục bộ của tim sang toạ độ thế giới (không tính nhịp đập) */
export const heartToWorld = (p: THREE.Vector3) => p.clone().applyEuler(new THREE.Euler(0, 0, HEART_TILT)).multiplyScalar(HEART_SCALE).add(HEART_POS);
