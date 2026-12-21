/* Hình dựng bằng code của V030 (hình minh hoạ, vẽ lên mô hình xương thật): sụn khớp (lớp mỏng lấy từ chính mặt xương đùi và xương chày), sụn chêm hình chữ C,
   dây chằng chéo và dây chằng bên, màng hoạt dịch, lớp dịch khớp, bọt khí, mặt cắt đầu xương và đầu cơ. Toạ độ cm theo hệ trục của file .glb
   (X sang trái người, Y lên, Z ra trước, gốc giữa khe khớp gối phải: mặt trong gối ở +X, mặt ngoài ở -X; xương đùi đã nhấc 0,55 cm). */
import * as THREE from 'three';

export type V2 = [number, number];
export type V3 = [number, number, number];

/** Các mặt cắt ngang (mặt phẳng Y = hằng) */
export const CUT_TOP = 13.5;
export const CUT_BOT = -15;

/* ---------- mặt cắt: cắt lưới bằng mặt phẳng Y = y0, trả về các vòng (x, z) ---------- */
export const sliceLoopsY = (geo: THREE.BufferGeometry, y0: number): V2[][] => {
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
      const ya = pos.getY(i);
      const yb = pos.getY(j);
      if ((ya - y0) * (yb - y0) < 0) {
        const s = (y0 - ya) / (yb - ya);
        pts.push([pos.getX(i) + s * (pos.getX(j) - pos.getX(i)), pos.getZ(i) + s * (pos.getZ(j) - pos.getZ(i))]);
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
    if (loop.length > 8 && key(loop[0]) === key(loop[loop.length - 1])) loops.push(loop.slice(0, -1));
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

/** Mặt phẳng phủ kín mặt cắt (nằm ngang ở y0): các vòng lớn nhất của lưới */
export const buildCapY = (geo: THREE.BufferGeometry, y0: number): THREE.BufferGeometry | null => {
  const loops = sliceLoopsY(geo, y0).filter((l) => Math.abs(area(l)) > 0.05);
  if (!loops.length) return null;
  const parts: THREE.BufferGeometry[] = [];
  for (const l of loops) {
    // ShapeGeometry nằm trong mặt phẳng XY; xoay sang XZ (x, z) -> (x, y0, z)
    const shape = new THREE.Shape(l.map((p) => new THREE.Vector2(p[0], -p[1])));
    const g = new THREE.ShapeGeometry(shape);
    const pos = g.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getX(i), y0, -pos.getY(i));
    g.computeVertexNormals();
    parts.push(g);
  }
  return mergeGeos(parts);
};

export const mergeGeos = (gs: THREE.BufferGeometry[]): THREE.BufferGeometry => {
  const pos: number[] = [];
  const nor: number[] = [];
  const idx: number[] = [];
  let off = 0;
  for (const g of gs) {
    const p = g.getAttribute('position') as THREE.BufferAttribute;
    const n = g.getAttribute('normal') as THREE.BufferAttribute | undefined;
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      if (n) nor.push(n.getX(i), n.getY(i), n.getZ(i));
      else nor.push(0, 1, 0);
    }
    const ix = g.getIndex();
    if (ix) for (let i = 0; i < ix.count; i++) idx.push(ix.getX(i) + off);
    else for (let i = 0; i < p.count; i++) idx.push(i + off);
    off += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  out.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
  out.setIndex(idx);
  return out;
};

/* ---------- sụn khớp: lấy một phần các tam giác của xương, đẩy ra ngoài theo pháp tuyến ---------- */
type TriTest = (c: THREE.Vector3, n: THREE.Vector3) => boolean;
/** Chia mỗi tam giác thành 4 (điểm giữa cạnh), `levels` lần: lưới xương giảm 99% mặt có tam giác to, chọn vùng sụn trên đó sẽ ra mép răng cưa */
const subdivide = (src: THREE.BufferGeometry, levels: number): THREE.BufferGeometry => {
  let pos: number[] = [];
  let nor: number[] = [];
  const p0 = src.getAttribute('position') as THREE.BufferAttribute;
  const n0 = src.getAttribute('normal') as THREE.BufferAttribute;
  const ix = src.getIndex()!;
  for (let i = 0; i < ix.count; i++) {
    const v = ix.getX(i);
    pos.push(p0.getX(v), p0.getY(v), p0.getZ(v));
    nor.push(n0.getX(v), n0.getY(v), n0.getZ(v));
  }
  for (let l = 0; l < levels; l++) {
    const np: number[] = [];
    const nn: number[] = [];
    const mid = (arr: number[], i: number, j: number, norm: boolean): number[] => {
      const m = [0, 1, 2].map((k) => (arr[i * 3 + k] + arr[j * 3 + k]) / 2);
      if (norm) {
        const len = Math.hypot(m[0], m[1], m[2]) || 1;
        return m.map((x) => x / len);
      }
      return m;
    };
    for (let t = 0; t < pos.length / 3; t += 3) {
      const ids = [t, t + 1, t + 2];
      const pm = [mid(pos, t, t + 1, false), mid(pos, t + 1, t + 2, false), mid(pos, t + 2, t, false)];
      const nm = [mid(nor, t, t + 1, true), mid(nor, t + 1, t + 2, true), mid(nor, t + 2, t, true)];
      const P = (i: number) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]];
      const N = (i: number) => [nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]];
      const tris: [number[], number[]][][] = [
        [[P(ids[0]), N(ids[0])], [pm[0], nm[0]], [pm[2], nm[2]]],
        [[pm[0], nm[0]], [P(ids[1]), N(ids[1])], [pm[1], nm[1]]],
        [[pm[2], nm[2]], [pm[1], nm[1]], [P(ids[2]), N(ids[2])]],
        [[pm[0], nm[0]], [pm[1], nm[1]], [pm[2], nm[2]]],
      ];
      for (const tri of tris) for (const [p, n] of tri) { np.push(...p); nn.push(...n); }
    }
    pos = np;
    nor = nn;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(Array.from({length: pos.length / 3}, (_, i) => i));
  return g;
};

export const shellFrom = (src0: THREE.BufferGeometry, keep: TriTest, offset: number): THREE.BufferGeometry => {
  const src = subdivide(src0, 2);
  const pos = src.getAttribute('position') as THREE.BufferAttribute;
  const nor = src.getAttribute('normal') as THREE.BufferAttribute;
  const idx = src.getIndex()!;
  // hướng pháp tuyến theo chiều quấn lưới có thể quay vào trong: dò bằng tổng (pháp tuyến · vị trí so với tâm)
  const mid = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) mid.add(new THREE.Vector3().fromBufferAttribute(pos, i));
  mid.multiplyScalar(1 / pos.count);
  let dot = 0;
  for (let i = 0; i < pos.count; i += 3) dot += new THREE.Vector3().fromBufferAttribute(nor, i).dot(new THREE.Vector3().fromBufferAttribute(pos, i).sub(mid));
  const sgn = dot < 0 ? -1 : 1;
  const out: number[] = [];
  const outN: number[] = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const fn = new THREE.Vector3();
  const ctr = new THREE.Vector3();
  for (let t = 0; t < idx.count; t += 3) {
    const ids = [idx.getX(t), idx.getX(t + 1), idx.getX(t + 2)];
    a.fromBufferAttribute(pos, ids[0]);
    b.fromBufferAttribute(pos, ids[1]);
    c.fromBufferAttribute(pos, ids[2]);
    fn.crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize().multiplyScalar(sgn);
    ctr.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    if (!keep(ctr, fn)) continue;
    for (const i of ids) {
      const p = new THREE.Vector3().fromBufferAttribute(pos, i);
      const n = new THREE.Vector3().fromBufferAttribute(nor, i).multiplyScalar(sgn);
      p.addScaledVector(n, offset);
      out.push(p.x, p.y, p.z);
      outN.push(n.x, n.y, n.z);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(out), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(outN), 3));
  return g;
};

/** Vùng sụn trên xương đùi: mặt dưới, mặt sau của hai lồi cầu và rãnh trước (nơi xương bánh chè trượt); bỏ hố liên lồi cầu */
export const femurCartilageTest: TriTest = (c, n) => {
  if (c.y > 3.9) return false;
  if (Math.abs(n.x) > 0.82) return false;
  if (Math.abs(c.x + 0.1) < 1.05 && c.z < 0.9 && c.y > 0.75) return false; // hố liên lồi cầu
  if (n.y < 0.35) return true; // dưới và sau
  return n.z > 0.35 && c.y < 4.0 && Math.abs(c.x) < 3.2; // rãnh trước
};
/** Vùng sụn trên xương chày: mặt phẳng trên của hai mâm chày */
export const tibiaCartilageTest: TriTest = (c, n) => c.y > -1.0 && c.y < 0.45 && n.y > 0.5 && Math.abs(c.x) < 3.7;

/* ---------- sụn chêm: hình chữ C, thiết diện hình nêm (dày ở mép ngoài, mỏng ở mép trong) ---------- */
export type HeightFn = (x: number, z: number) => number;
type Meniscus = {cx: number; cz: number; a: number; b: number; width: number; from: number; to: number; thick: number};
/** Mâm chày trong (C hở về phía giữa gối) và mâm chày ngoài (gần tròn hơn, nhỏ hơn) */
export const MENISCI: Record<'trong' | 'ngoai', Meniscus> = {
  trong: {cx: 2.0, cz: -0.75, a: 1.5, b: 2.55, width: 1.0, from: -128, to: 128, thick: 0.52},
  ngoai: {cx: -1.95, cz: -0.35, a: 1.35, b: 1.95, width: 0.95, from: -165, to: 165, thick: 0.52},
};
export const buildMeniscus = (kind: 'trong' | 'ngoai', plateauY: HeightFn, femurY: HeightFn): THREE.BufferGeometry => {
  const m = MENISCI[kind];
  const side = kind === 'trong' ? 1 : -1; // hướng "ra ngoài" của mâm chày theo trục X
  const N = 56;
  // điểm theo góc th (độ, đo từ hướng "ra ngoài"), u = 0 ở mép ngoài, 1 ở mép trong
  const P = (th: number, u: number, lift: 'bottom' | 'top'): V3 => {
    const r = (th * Math.PI) / 180;
    const ka = m.a - m.width * u * (m.a / m.b);
    const kb = m.b - m.width * u;
    const x = m.cx + side * ka * Math.cos(r);
    const z = m.cz + kb * Math.sin(r);
    const yb = plateauY(x, z) + 0.02;
    if (lift === 'bottom') return [x, yb, z];
    const fy = femurY(x, z) - 0.2;
    const th0 = m.thick * (1 - Math.pow(u, 1.2)) + 0.05;
    return [x, Math.min(yb + th0, Math.max(yb + 0.12, fy)), z];
  };
  const grid = (rows: ((th: number) => V3)[]) => {
    const pos: number[] = [];
    const idx: number[] = [];
    const R = rows.length;
    for (let i = 0; i <= N; i++) {
      const th = m.from + ((m.to - m.from) * i) / N;
      for (let j = 0; j < R; j++) pos.push(...rows[j](th));
    }
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < R - 1; j++) {
        const a = i * R + j;
        const b = (i + 1) * R + j;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };
  const parts = [
    grid([(th) => P(th, 0, 'bottom'), (th) => P(th, 0, 'top')]), // thành ngoài
    grid([(th) => P(th, 0, 'top'), (th) => P(th, 0.5, 'top'), (th) => P(th, 1, 'top')]), // mặt trên
    grid([(th) => P(th, 1, 'top'), (th) => P(th, 0.5, 'bottom'), (th) => P(th, 0, 'bottom')]), // mặt dưới và mép trong
  ];
  // hai đầu sừng: bịt bằng nắp quạt
  for (const th of [m.from, m.to]) {
    const pts = [P(th, 0, 'bottom'), P(th, 0, 'top'), P(th, 0.5, 'top'), P(th, 1, 'top'), P(th, 0.5, 'bottom')];
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
    const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    const cz = pts.reduce((s, p) => s + p[2], 0) / pts.length;
    const pos = [cx, cy, cz, ...pts.flat()];
    const idx: number[] = [];
    for (let i = 0; i < pts.length; i++) idx.push(0, 1 + i, 1 + ((i + 1) % pts.length));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    parts.push(g);
  }
  return mergeGeos(parts);
};

/* ---------- dây chằng (đường tâm, cm) ---------- */
export const curve = (pts: V3[]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.5);
/** Dây chằng chéo trước: từ vùng trước gai chày (hơi lệch trong) lên mặt trong lồi cầu ngoài, phía sau hố liên lồi cầu */
export const ACL: V3[] = [[0.35, -0.12, 1.0], [0.0, 0.8, 0.0], [-0.45, 1.9, -1.1], [-0.82, 3.0, -2.0]];
/** Dây chằng chéo sau: từ hố sau mâm chày (hơi lệch ngoài) lên mặt ngoài lồi cầu trong, phía trước hố */
export const PCL: V3[] = [[-0.3, -0.75, -3.0], [-0.05, 0.4, -2.2], [0.45, 1.8, -1.5], [0.82, 3.0, -0.8]];
/** Dây chằng bên trong (dải bản rộng) và bên ngoài (dây tròn) */
export const MCL: V3[] = [[4.12, 2.0, -0.2], [3.98, 0.4, -0.2], [3.5, -2.2, -0.3], [3.0, -5.4, -0.4]];
export const LCL: V3[] = [[-3.8, 2.0, -0.9], [-4.05, 0.4, -1.2], [-4.25, -0.8, -1.55], [-4.35, -1.5, -1.8]];

/** Tạo ống có tiết diện dẹt (bản rộng theo Z): ống tròn rồi kéo giãn theo Z quanh đường tâm */
export const tube = (c: THREE.Curve<THREE.Vector3>, radius: number, seg = 60, radial = 12) => new THREE.TubeGeometry(c, seg, radius, radial, false);
export const flatBand = (pts: V3[], halfThick: number, halfWidth: number) => {
  const c = curve(pts);
  const g = tube(c, halfThick, 60, 10);
  const z0 = pts[0][2];
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const k = halfWidth / halfThick;
  for (let i = 0; i < pos.count; i++) pos.setZ(i, z0 + (pos.getZ(i) - z0) * k);
  g.computeVertexNormals();
  return g;
};

/* ---------- màng hoạt dịch: ống bao quanh khe khớp, phía trước chừa chỗ cho xương bánh chè ---------- */
export const SYN = {y0: -1.5, y1: 3.4};
export const buildSynovium = (): THREE.BufferGeometry => {
  const NY = 14;
  const NA = 64;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= NY; i++) {
    const y = SYN.y0 + ((SYN.y1 - SYN.y0) * i) / NY;
    const bulge = 1 + 0.07 * Math.sin((i / NY) * Math.PI); // phình nhẹ ở giữa
    for (let k = 0; k < NA; k++) {
      const a = (k / NA) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rz = sa > 0 ? 2.25 : 3.5; // phía trước (Z dương) hẹp lại
      const x = 0.1 + 4.35 * bulge * Math.sign(ca) * Math.pow(Math.abs(ca), 0.8);
      const z = -0.25 + rz * bulge * Math.sign(sa) * Math.pow(Math.abs(sa), 0.8);
      pos.push(x, y, z);
    }
  }
  for (let i = 0; i < NY; i++) {
    for (let k = 0; k < NA; k++) {
      const a = i * NA + k;
      const b = i * NA + ((k + 1) % NA);
      const c = (i + 1) * NA + k;
      const d = (i + 1) * NA + ((k + 1) % NA);
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};

/* ---------- bọt khí trong dịch khớp (hình minh hoạ, vẽ to hơn thật): vị trí, bán kính, thời điểm sinh ---------- */
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const BUBBLES = Array.from({length: 14}, (_, i) => ({
  x: -3.0 + 6.0 * hash(i + 1),
  y: 0.05 + 0.5 * hash(i + 21),
  z: -2.6 + 4.6 * hash(i + 41),
  r: 0.1 + 0.13 * hash(i + 61),
  at: i / 14,
  ph: hash(i + 81) * 6.28,
}));

/* ---------- hình thang vát, độ cao theo mặt xương: tia từ trên/dưới ---------- */
export const makeHeightFns = (tibia: THREE.BufferGeometry, femur: THREE.BufferGeometry) => {
  const rc = new THREE.Raycaster();
  const meshT = new THREE.Mesh(tibia, new THREE.MeshBasicMaterial({side: THREE.DoubleSide}));
  const meshF = new THREE.Mesh(femur, new THREE.MeshBasicMaterial({side: THREE.DoubleSide}));
  meshT.updateMatrixWorld(true);
  meshF.updateMatrixWorld(true);
  const down = new THREE.Vector3(0, -1, 0);
  const up = new THREE.Vector3(0, 1, 0);
  const plateau: HeightFn = (x, z) => {
    rc.set(new THREE.Vector3(x, 2.5, z), down);
    const hit = rc.intersectObject(meshT, false).find((h) => h.point.y > -1.4);
    return hit ? hit.point.y : -0.5;
  };
  const femurBottom: HeightFn = (x, z) => {
    rc.set(new THREE.Vector3(x, -2.0, z), up);
    const hit = rc.intersectObject(meshF, false).find((h) => h.point.y < 4.5);
    return hit ? hit.point.y : 9;
  };
  return {plateau, femurBottom};
};
