/* Hình dựng bằng code của V021 (hình minh hoạ): mặt cắt trong thận (vẽ lên đường viền cắt từ mô hình thận thật), đơn vị lọc nephron (cầu thận, ống thận, mạch quanh ống),
   và đường tâm các ống thật (đo từ mô hình BodyParts3D, toạ độ cm theo hệ trục của file .glb: X sang trái người, Y lên, Z ra trước, gốc giữa hai quả thận). */
import * as THREE from 'three';

export type V2 = [number, number];
export type V3 = [number, number, number];

/* ---------- mặt cắt: cắt lưới bằng mặt phẳng Z = z0 ---------- */
export const sliceLoops = (geo: THREE.BufferGeometry, z0: number): V2[][] => {
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  const idx = geo.getIndex();
  const nTri = idx ? idx.count / 3 : pos.count / 3;
  const at = (i: number) => (idx ? idx.getX(i) : i);
  const segs: [V2, V2][] = [];
  for (let t = 0; t < nTri; t++) {
    const pts: V2[] = [];
    for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
      const i = at(t * 3 + a);
      const j = at(t * 3 + b);
      const za = pos.getZ(i);
      const zb = pos.getZ(j);
      if ((za - z0) * (zb - z0) < 0) {
        const s = (z0 - za) / (zb - za);
        pts.push([pos.getX(i) + s * (pos.getX(j) - pos.getX(i)), pos.getY(i) + s * (pos.getY(j) - pos.getY(i))]);
      }
    }
    if (pts.length === 2) segs.push([pts[0], pts[1]]);
  }
  const key = (p: V2) => `${Math.round(p[0] * 2000)},${Math.round(p[1] * 2000)}`;
  const adj = new Map<string, number[]>();
  segs.forEach((s, i) => {
    for (const p of s) {
      const k = key(p);
      if (!adj.has(k)) adj.set(k, []);
      adj.get(k)!.push(i);
    }
  });
  const used = new Array(segs.length).fill(false);
  const loops: V2[][] = [];
  for (let s0 = 0; s0 < segs.length; s0++) {
    if (used[s0]) continue;
    used[s0] = true;
    const loop: V2[] = [segs[s0][0], segs[s0][1]];
    for (let guard = 0; guard < 20000; guard++) {
      const last = loop[loop.length - 1];
      const next = (adj.get(key(last)) ?? []).find((i) => !used[i]);
      if (next === undefined) break;
      used[next] = true;
      const [p, q] = segs[next];
      loop.push(key(p) === key(last) ? q : p);
    }
    if (loop.length > 12 && key(loop[0]) === key(loop[loop.length - 1])) loops.push(loop.slice(0, -1));
  }
  return loops;
};
const area = (l: V2[]) => {
  let a = 0;
  for (let i = 0; i < l.length; i++) {
    const p = l[i];
    const q = l[(i + 1) % l.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
};
export const largestLoop = (loops: V2[][]) => loops.reduce((best, l) => (Math.abs(area(l)) > Math.abs(area(best)) ? l : best), loops[0]);

const inside = (l: V2[], x: number, y: number) => {
  let c = false;
  for (let i = 0, j = l.length - 1; i < l.length; j = i++) {
    const [xi, yi] = l[i];
    const [xj, yj] = l[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const distTo = (l: V2[], x: number, y: number) => {
  let best = 1e9;
  for (let i = 0; i < l.length; i++) {
    const [ax, ay] = l[i];
    const [bx, by] = l[(i + 1) % l.length];
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(x - (ax + t * dx), y - (ay + t * dy)));
  }
  return best;
};
const sstep = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Mặt cắt thận: đường viền thận (K) và bể thận (P) lấy từ lưới thật; vỏ, tuỷ (các tháp) và màu vẽ bằng code. Trả về texture RGBA phủ hộp chứa K ∪ P. */
export type Cap = {texture: THREE.DataTexture; cx: number; cy: number; w: number; h: number; K: V2[]; P: V2[]; Q: V2};
const PPC = 90; // texel mỗi cm
const CORTEX: V3 = [245, 168, 138];
const PYR: V3 = [196, 78, 92];
const PYR_HI: V3 = [214, 104, 112];
const PELVIS: V3 = [255, 222, 118];
const EDGE: V3 = [170, 74, 66];
export const buildCap = (kidney: THREE.BufferGeometry, pelvis: THREE.BufferGeometry, z0: number): Cap => {
  const K = largestLoop(sliceLoops(kidney, z0));
  const pl = sliceLoops(pelvis, z0).filter((l) => l.some((p) => p[1] > -6));
  const P = largestLoop(pl);
  const lo: V2 = [1e9, 1e9];
  const hi: V2 = [-1e9, -1e9];
  for (const p of [...K, ...P]) for (let k = 0; k < 2; k++) {
    lo[k] = Math.min(lo[k], p[k]);
    hi[k] = Math.max(hi[k], p[k]);
  }
  const m = 0.1;
  lo[0] -= m; lo[1] -= m; hi[0] += m; hi[1] += m;
  const w = hi[0] - lo[0];
  const h = hi[1] - lo[1];
  const W = Math.ceil(w * PPC);
  const H = Math.ceil(h * PPC);
  const Q: V2 = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  const data = new Uint8Array(W * H * 4);
  const NPYR = 11;
  for (let py = 0; py < H; py++) {
    for (let px = 0; px < W; px++) {
      const x = lo[0] + (px + 0.5) / PPC;
      const y = lo[1] + (py + 0.5) / PPC; // hàng 0 ở dưới cùng (DataTexture không lật)
      const inK = inside(K, x, y);
      const inP = inside(P, x, y);
      if (!inK && !inP) continue;
      let col: V3 = CORTEX;
      let a = 1;
      if (inK) {
        const d = distTo(K, x, y);
        const ang = Math.atan2(y - Q[1], x - Q[0]);
        const rad = Math.hypot(x - Q[0], y - Q[1]);
        const pyr = Math.abs(Math.sin((ang * NPYR) / 2));
        const inMed = sstep(0.62, 0.72, d) * sstep(0.2, 0.34, pyr) * sstep(0.9, 1.25, rad);
        col = CORTEX.map((c, i) => c + (PYR[i] - c) * inMed) as V3;
        const hi2 = sstep(0.55, 0.95, pyr) * inMed * 0.55 * (1 - sstep(1.2, 3.4, rad));
        col = col.map((c, i) => c + (PYR_HI[i] - c) * hi2) as V3;
        const edge = 1 - sstep(0.03, 0.12, d);
        col = col.map((c, i) => c + (EDGE[i] - c) * edge) as V3;
      }
      if (inP) {
        const dp = distTo(P, x, y);
        const pe = 1 - sstep(0.02, 0.07, dp);
        col = PELVIS.map((c, i) => c + ([226, 176, 56][i] - c) * pe * 0.7) as V3;
      }
      const o = (py * W + px) * 4;
      data[o] = col[0];
      data[o + 1] = col[1];
      data[o + 2] = col[2];
      data[o + 3] = Math.round(255 * a);
    }
  }
  const texture = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;
  return {texture, cx: (lo[0] + hi[0]) / 2, cy: (lo[1] + hi[1]) / 2, w, h, K, P, Q};
};

/* ---------- đường tâm các ống thật (đo từ mô hình, cm) ---------- */
export const ARTERY_R: V3[] = [[1.04, 0.72, 3.27], [0.28, 0.33, 3.25], [-0.38, 0.38, 2.83], [-1.03, 0.24, 2.46], [-1.57, 0.04, 2.48], [-2.33, -0.21, 2.33], [-3.22, -0.52, 2.16], [-3.84, -0.63, 1.86]];
export const VEIN_R: V3[] = [[-2.97, -1.09, 1.23], [-2.6, -1.16, 1.83], [-2.22, -1.03, 2.21], [-1.91, -1.18, 2.73], [-1.4, -0.88, 3.18], [-1.07, -0.89, 3.14]];
export const IVC: V3[] = [[-1.0, -3.5, 4.2], [-1.0, -1.6, 3.75], [-1.2, 0.44, 3.94], [-1.15, 2.2, 3.2], [-1.1, 3.6, 3.1], [-1.0, 5.2, 3.5]];
export const AORTA: V3[] = [[0.7, -3.5, 4.5], [0.74, -0.77, 4.31], [1.1, 1.3, 3.54], [1.0, 3.0, 2.88], [0.93, 5.2, 2.58]];
export const URETER_R: V3[] = [[-3.05, -6.7, 2.07], [-3.16, -7.92, 2.29], [-3.29, -8.67, 2.52], [-3.3, -10.61, 3.2], [-3.25, -11.79, 3.42], [-3.36, -13.74, 2.59], [-3.55, -15.77, -0.31], [-3.81, -17.88, -1.97], [-3.81, -19.89, -1.76], [-3.22, -21.01, -1.37], [-1.43, -22.15, -0.8]];
export const URETER_L: V3[] = [[2.89, -6.47, 2.4], [2.92, -7.39, 2.77], [2.95, -8.91, 3.3], [2.93, -10.53, 3.48], [3.01, -12.45, 3.26], [3.22, -14.91, 1.67], [3.61, -17.08, -1.02], [3.96, -18.95, -1.81], [3.83, -20.21, -1.75], [2.84, -21.39, -0.97]];
export const BLADDER_C: V3 = [0.1, -22.4, 1.0];
export const KIDNEY_R_C: V3 = [-5.6, -1.5, 1.0];
export const KIDNEY_L_C: V3 = [5.8, 0.0, 0.0];
/** Điểm khớp giữa đường tâm động mạch/tĩnh mạch và rốn thận (ở đầu tương ứng) */
export const curve = (pts: V3[]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.5);

/* ---------- nephron (hệ toạ độ cục bộ, đơn vị tuỳ ý; nhóm được thu nhỏ 0,1 cm/đơn vị khi đặt vào mặt cắt thận) ---------- */
export const NEPH_SCALE = 0.1;
export const GLOM_C = new THREE.Vector3(0, 1.5, 0);
export const CAPSULE_R = 1.15;
const v3 = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
/** Ống thận: bắt đầu ở đáy bao Bowman, lượn ở đoạn gần, đi xuống, quay lại thành quai, đoạn xa lượn, rồi ống góp đi xuống */
export const TUBULE = new THREE.CatmullRomCurve3(
  [
    v3(0, 0.35), v3(0.3, -0.1, 0.2), v3(-0.3, -0.55, -0.2), v3(0.3, -1.0, 0.2), v3(-0.2, -1.45, -0.1), v3(0, -1.9),
    v3(0, -3.7), v3(0.2, -4.35), v3(0.8, -4.55), v3(1.35, -4.3), v3(1.5, -3.6),
    v3(1.5, -2.0), v3(1.8, -1.35, 0.2), v3(2.3, -1.0, -0.2), v3(2.8, -1.4, 0.2), v3(3.15, -1.0),
    v3(3.2, -2.0), v3(3.2, -4.0), v3(3.2, -6.0),
  ],
  false,
  'catmullrom',
  0.5,
);
export const AFFERENT = new THREE.CatmullRomCurve3([v3(-3.0, 4.0), v3(-2.2, 3.4), v3(-1.4, 2.6, 0.2), v3(-0.75, 1.9, 0.3)], false, 'catmullrom', 0.5);
/** Cuộn mao mạch trong cầu thận: đường quấn quanh quả cầu */
export const GLOMERULUS = (() => {
  const pts: THREE.Vector3[] = [];
  const N = 90;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const a = u * Math.PI * 2 * 5;
    const phi = Math.acos(1 - 2 * ((u * 7) % 1));
    const r = 0.62 + 0.1 * Math.sin(a * 1.7);
    pts.push(v3(GLOM_C.x + r * Math.sin(phi) * Math.cos(a), GLOM_C.y + r * Math.cos(phi), GLOM_C.z + r * Math.sin(phi) * Math.sin(a)));
  }
  return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
})();
export const EFFERENT = new THREE.CatmullRomCurve3([v3(0.7, 1.85, 0.2), v3(1.3, 2.3, 0.2), v3(2.2, 2.0), v3(2.9, 1.0), v3(3.0, 0.0)], false, 'catmullrom', 0.5);
/** Mạch quấn quanh ống thận (xoắn quanh đường tâm ống), đi tiếp ra phía phải */
export const PERI = (() => {
  const pts: THREE.Vector3[] = [v3(3.0, 0.0)];
  const N = 70;
  const up = v3(0, 0, 1);
  for (let i = 0; i <= N; i++) {
    const u = 0.04 + (i / N) * 0.62;
    const c = TUBULE.getPoint(u);
    const tan = TUBULE.getTangent(u);
    const n1 = new THREE.Vector3().crossVectors(tan, up).normalize();
    const n2 = new THREE.Vector3().crossVectors(tan, n1).normalize();
    const a = (i / N) * Math.PI * 2 * 7;
    const rr = 0.36;
    pts.push(c.clone().addScaledVector(n1, Math.cos(a) * rr).addScaledVector(n2, Math.sin(a) * rr));
  }
  pts.push(v3(3.0, -4.6), v3(3.6, -5.2));
  return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
})();
/** Đường đi của hạt máu: động mạch đến, cuộn cầu thận, động mạch đi, mạch quanh ống */
export const BLOOD_ROUTE = new THREE.CatmullRomCurve3(
  [...AFFERENT.getPoints(8), ...GLOMERULUS.getPoints(40).slice(1), ...EFFERENT.getPoints(8).slice(1), ...PERI.getPoints(40).slice(1)],
  false,
  'catmullrom',
  0.5,
);

/* ---------- hình ống ---------- */
export const tube = (c: THREE.Curve<THREE.Vector3>, radius: number, seg = 120, radial = 10) => new THREE.TubeGeometry(c, seg, radius, radial, false);
