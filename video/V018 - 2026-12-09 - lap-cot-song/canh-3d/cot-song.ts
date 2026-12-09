/* Hình học V018 (lắp cột sống), sinh hoàn toàn bằng code từ khối cơ bản (lathe, elip, torus, ống thon), không tải mô hình ngoài.
   Hệ toạ độ: y hướng lên (đỉnh cột sống ở y = 0, đi xuống phía âm), z hướng về người xem (phía trước cơ thể), x ngang. Nhìn nghiêng (từ +x) thấy đường cong chữ S.
   Đốt sống: thân (lathe, hơi dẹt) + cung sau là một vòng torus bao ống sống + gai và hai mấu ngang (elip). Đĩa đệm: lathe phồng nhẹ, dày nhất ở thắt lưng.
   Đường cong là hàm z(y) qua các mốc cực trị (kf): mỗi đốt tịnh tiến theo z và nghiêng quanh trục x theo độ dốc. Hệ số kappa (0 = thẳng, 1 = đường cong chữ S) và sigma
   (0 = đứng thẳng, 1 = gù lưng) được nội suy theo thời gian ở lớp dựng hình. Ống sống, tủy sống, rễ thần kinh, dây chằng và cơ được dựng ở dạng đường cong đầy đủ (kappa = 1). */
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const mulberry = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const smoothS = (p: number) => p * p * (3 - 2 * p);
const keysAt = (keys: [number, number][], s: number) => {
  if (s <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i];
    const [b, vb] = keys[i + 1];
    if (s < b) return va + (vb - va) * smoothS((s - a) / (b - a));
  }
  return keys[keys.length - 1][1];
};

/* ---------------- kích thước ba vùng (đơn vị tự do; thân đốt thắt lưng to nhất, đĩa thắt lưng dày nhất) ---------------- */
export type Region = 'c' | 't' | 'l';
export const BASE = {
  c: {rx: 0.72, rz: 0.56, hb: 0.52, disc: 0.11, canal: 0.3, tube: 0.1, sp: 0.4, tr: 0.45},
  t: {rx: 0.98, rz: 0.74, hb: 0.74, disc: 0.2, canal: 0.28, tube: 0.12, sp: 0.62, tr: 0.62},
  l: {rx: 1.32, rz: 0.92, hb: 0.98, disc: 0.42, canal: 0.34, tube: 0.14, sp: 0.8, tr: 0.9},
} as const;
const COUNT = {c: 7, t: 12, l: 5} as const;

export type Spec = {i: number; region: Region; k: number; sz: number; hb: number; rx: number; rz: number; canal: number; cz: number; ringR: number; dh: number; top: number; y: number; bot: number};
export const SPECS: Spec[] = [];
{
  let cursor = 0;
  let i = 0;
  for (const region of ['c', 't', 'l'] as Region[]) {
    for (let k = 0; k < COUNT[region]; k++, i++) {
      const b = BASE[region];
      const sz = 0.9 + 0.22 * (k / (COUNT[region] - 1));
      const hb = b.hb * sz;
      const dh = b.disc * (0.95 + 0.1 * (k / (COUNT[region] - 1)));
      SPECS.push({i, region, k, sz, hb, rx: b.rx * sz, rz: b.rz * sz, canal: b.canal * sz, cz: (b.rz + b.canal) * sz, ringR: (b.canal + b.tube) * sz, dh, top: cursor, y: cursor - hb / 2, bot: cursor - hb});
      cursor -= hb + dh;
    }
  }
}
const LAST = SPECS[SPECS.length - 1];
export const SAC_H = 3.1;
export const COC_H = 1.1;
export const SAC_Y = LAST.bot - LAST.dh - SAC_H / 2;
export const COC_Y = SAC_Y - SAC_H / 2 - COC_H / 2 + 0.1;
export const Y_END = COC_Y - COC_H / 2;
/** Tâm khe đĩa đệm nằm ngay dưới đốt i */
export const discY = (i: number) => SPECS[i].bot - SPECS[i].dh / 2;

/* ---------------- đường cong chữ S: z theo độ sâu s = -y ---------------- */
const Z_S: [number, number][] = [[0, 0.2], [2.4, 0.9], [10.0, -1.1], [19.8, 2.1], [-Y_END, -1.4]];
/** Gù lưng khi ngồi sai tư thế: cổ chúi ra trước, ngực gù hơn, thắt lưng mất đường cong */
const Z_SLOUCH: [number, number][] = [[0, 0.7], [2.4, 1.7], [10.0, -2.7], [19.8, -1.2], [-Y_END, -2.1]];
export const zAt = (y: number, sigma = 0) => keysAt(Z_S, -y) * (1 - sigma) + keysAt(Z_SLOUCH, -y) * sigma;
/** Vị trí (z) và góc nghiêng quanh trục x tại độ cao y */
export const frameAt = (y: number, kappa: number, sigma = 0) => {
  const h = 0.06;
  const dz = (zAt(y - h, sigma) - zAt(y + h, sigma)) / (2 * h); // dz/ds, s = -y
  return {z: kappa * zAt(y, sigma), a: -Math.atan(kappa * dz)};
};
/** Điểm cục bộ (lx, ly, lz) của một khối có tâm ở độ cao y, đổi sang toạ độ cột sống */
export const toWorld = (y: number, lx: number, ly: number, lz: number, kappa = 1, sigma = 0) => {
  const f = frameAt(y, kappa, sigma);
  const c = Math.cos(f.a);
  const s = Math.sin(f.a);
  return V(lx, y + ly * c - lz * s, f.z + ly * s + lz * c);
};

/* ---------------- ghép khối ---------------- */
type Part = {g: THREE.BufferGeometry; pos?: [number, number, number]; scale?: [number, number, number]; rotX?: number; rotZ?: number};
const bake = (parts: Part[]) => {
  const out = parts.map((p) => {
    const g = p.g.clone();
    g.deleteAttribute('uv');
    const m = new THREE.Matrix4().compose(
      V(...(p.pos ?? [0, 0, 0])),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(p.rotX ?? 0, 0, p.rotZ ?? 0)),
      V(...(p.scale ?? [1, 1, 1])),
    );
    g.applyMatrix4(m);
    return g.index ? g.toNonIndexed() : g;
  });
  const merged = mergeGeometries(out, false)!;
  merged.computeBoundingSphere();
  return merged;
};
const memo = <T,>(f: () => T) => {
  let v: T | undefined;
  return () => (v ??= f());
};
const ELL = new THREE.SphereGeometry(1, 18, 12);
const lathe = (pts: [number, number][], seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
/** Thân đốt: trụ bo, hơi thắt ở giữa; bán kính 1, cao 1 */
const BODY = lathe([[0, -0.5], [0.76, -0.5], [0.95, -0.42], [0.9, -0.22], [0.85, 0], [0.9, 0.22], [0.95, 0.42], [0.76, 0.5], [0, 0.5]]);
/** Đĩa đệm: phồng nhẹ ở giữa; bán kính 1, cao 1 */
const DISC = lathe([[0, -0.5], [0.88, -0.5], [1.0, -0.34], [1.06, 0], [1.0, 0.34], [0.88, 0.5], [0, 0.5]]);
export const DISC_GEO = DISC;

/* ---------------- đốt sống theo vùng ---------------- */
export const vertGeo = (() => {
  const cache: Partial<Record<Region, THREE.BufferGeometry>> = {};
  return (reg: Region) =>
    (cache[reg] ??= (() => {
      const b = BASE[reg];
      const zc = -(b.rz + b.canal);
      const Rr = b.canal + b.tube;
      const ringH = b.hb * (reg === 'l' ? 0.78 : reg === 'c' ? 0.7 : 0.62);
      const torus = new THREE.TorusGeometry(Rr, b.tube, 10, 28);
      torus.rotateX(Math.PI / 2);
      const back = zc - Rr - b.tube;
      const parts: Part[] = [
        {g: BODY, scale: [b.rx, b.hb, b.rz]},
        {g: torus, pos: [0, 0, zc], scale: [1, ringH / (2 * b.tube), 1]},
      ];
      // gai sống
      if (reg === 'c') parts.push({g: ELL, pos: [0, -0.04, back - b.sp * 0.4], scale: [0.09, 0.13, b.sp * 0.55], rotX: 0.15});
      else if (reg === 't') parts.push({g: ELL, pos: [0, -b.hb * 0.26, back - b.sp * 0.3], scale: [0.17, 0.21, b.sp * 0.58], rotX: -0.55});
      else parts.push({g: ELL, pos: [0, 0, back - b.sp * 0.3], scale: [0.13, b.hb * 0.36, b.sp * 0.5], rotX: 0});
      // hai mấu ngang
      for (const sg of [-1, 1]) {
        const tl = b.tr;
        parts.push({g: ELL, pos: [sg * (Rr + tl * 0.45), reg === 'l' ? -0.02 : 0.04, zc - (reg === 't' ? 0.1 : 0)], scale: [tl * 0.55, b.tube * 0.85, b.tube * 1.15], rotZ: sg * (reg === 'c' ? -0.25 : 0.05)});
      }
      return bake(parts);
    })());
})();

export const discGeo = DISC;

/* ---------------- xương cùng (5 đốt dính liền) và xương cụt (4 đốt) ---------------- */
export const sacrumGeo = memo(() => {
  const rx = [1.5, 1.32, 1.12, 0.92, 0.72];
  const rzs = [1.02, 0.92, 0.8, 0.66, 0.52];
  const parts: Part[] = rx.map((r, i) => ({g: BODY, pos: [0, 1.2 - 0.6 * i, -[0, 0.04, 0.14, 0.3, 0.5][i]], scale: [r, 0.72, rzs[i]]}));
  for (const sg of [-1, 1]) parts.push({g: ELL, pos: [sg * 1.75, 1.05, -0.1], scale: [1.05, 0.62, 0.85]});
  parts.push({g: ELL, pos: [0, -0.05, -1.42], scale: [1.1, 1.55, 0.36]});
  for (const sg of [-1, 1]) parts.push({g: ELL, pos: [sg * 0.92, 0.05, -0.95], scale: [0.34, 1.4, 0.6]});
  parts.push({g: ELL, pos: [0, -0.2, -1.74], scale: [0.14, 1.3, 0.16]});
  return bake(parts);
});
export const coccyxGeo = memo(() => {
  const rx = [0.52, 0.43, 0.33, 0.22];
  const rz = [0.42, 0.35, 0.27, 0.2];
  const hh = [0.34, 0.3, 0.27, 0.25];
  let y = COC_H / 2 - 0.17;
  const parts: Part[] = rx.map((r, i) => {
    const p: Part = {g: BODY, pos: [0, y, [0, 0.04, 0.14, 0.3][i]], scale: [r, hh[i], rz[i]]};
    y -= (hh[i] + hh[Math.min(3, i + 1)]) * 0.46;
    return p;
  });
  return bake(parts);
});

/* ---------------- đường canal, tủy sống ---------------- */
type Pt = {y: number; p: THREE.Vector3};
/** Tâm ống sống ở từng đốt (đường cong đầy đủ), kéo dài lên phía trên đỉnh và xuống xương cùng */
export const CANAL: Pt[] = (() => {
  const pts: Pt[] = [];
  const up = toWorld(SPECS[0].y, 0, 0, -SPECS[0].cz);
  pts.push({y: up.y + 1.5, p: V(0, up.y + 1.5, up.z + 0.05)});
  for (const s of SPECS) {
    const p = toWorld(s.y, 0, 0, -s.cz);
    pts.push({y: p.y, p});
  }
  for (const [ly, lz] of [[1.3, -1.0], [0.1, -1.12], [-1.0, -1.15]] as [number, number][]) {
    const p = toWorld(SAC_Y, 0, ly, lz);
    pts.push({y: p.y, p});
  }
  return pts;
})();
/** Tâm ống sống ở độ cao y (nội suy tuyến tính trên các điểm) */
export const canalAt = (y: number) => {
  for (let i = 0; i < CANAL.length - 1; i++) {
    if (y <= CANAL[i].y && y >= CANAL[i + 1].y) {
      const u = (CANAL[i].y - y) / (CANAL[i].y - CANAL[i + 1].y);
      return CANAL[i].p.clone().lerp(CANAL[i + 1].p, u);
    }
  }
  return (y > CANAL[0].y ? CANAL[0] : CANAL[CANAL.length - 1]).p.clone();
};

/** Ống thon có hai đầu tròn: pts là đường tâm, rad(u) là bán kính theo tiến độ 0..1 */
export const ttube = (pts: THREE.Vector3[], rad: (u: number) => number, radial = 10, seg = 40) => {
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const fr = curve.computeFrenetFrames(seg, false);
  const rings: {c: THREE.Vector3; r: number; n: THREE.Vector3; b: THREE.Vector3}[] = [];
  const at = (u: number) => curve.getPoint(u);
  const r0 = rad(0);
  const r1 = rad(1);
  const t0 = fr.tangents[0].clone();
  const t1 = fr.tangents[seg].clone();
  for (let j = 3; j >= 1; j--) {
    const ph = (j * Math.PI) / 2 / 3.4;
    rings.push({c: at(0).sub(t0.clone().multiplyScalar(r0 * Math.sin(ph))), r: Math.max(1e-3, r0 * Math.cos(ph)), n: fr.normals[0], b: fr.binormals[0]});
  }
  for (let k = 0; k <= seg; k++) rings.push({c: at(k / seg), r: rad(k / seg), n: fr.normals[k], b: fr.binormals[k]});
  for (let j = 1; j <= 3; j++) {
    const ph = (j * Math.PI) / 2 / 3.4;
    rings.push({c: at(1).add(t1.clone().multiplyScalar(r1 * Math.sin(ph))), r: Math.max(1e-3, r1 * Math.cos(ph)), n: fr.normals[seg], b: fr.binormals[seg]});
  }
  const pos: number[] = [];
  for (const ring of rings)
    for (let i = 0; i < radial; i++) {
      const a = (i / radial) * Math.PI * 2;
      const v = ring.c.clone().addScaledVector(ring.n, Math.cos(a) * ring.r).addScaledVector(ring.b, Math.sin(a) * ring.r);
      pos.push(v.x, v.y, v.z);
    }
  const idx: number[] = [];
  for (let k = 0; k < rings.length - 1; k++)
    for (let i = 0; i < radial; i++) {
      const a = k * radial + i;
      const b = k * radial + ((i + 1) % radial);
      const c = (k + 1) * radial + i;
      const d = (k + 1) * radial + ((i + 1) % radial);
      idx.push(a, c, b, b, c, d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // đảm bảo pháp tuyến hướng ra ngoài (so với trục ống ở giữa)
  const mid = Math.floor(rings.length / 2) * radial;
  const nrm = g.getAttribute('normal') as THREE.BufferAttribute;
  const out = V(pos[mid * 3], pos[mid * 3 + 1], pos[mid * 3 + 2]).sub(rings[Math.floor(rings.length / 2)].c);
  if (out.dot(V(nrm.getX(mid), nrm.getY(mid), nrm.getZ(mid))) < 0) {
    for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
    g.setIndex(idx);
    g.computeVertexNormals();
  }
  g.computeBoundingSphere();
  return g;
};

const L1 = SPECS[19];
export const CORD_TOP = SPECS[0].y + 1.3;
export const CORD_END = L1.y - 0.1;
export const CORD_R = 0.25;
export const cordGeo = memo(() => {
  const ys: number[] = [];
  for (let y = CORD_TOP; y > CORD_END; y -= 0.8) ys.push(y);
  ys.push(CORD_END);
  const L = CORD_TOP - CORD_END;
  const rad = (u: number) => {
    const d = u * L;
    const enlarge = 0.05 * Math.exp(-(((d - 3.2) / 2.2) ** 2)) + 0.035 * Math.exp(-(((d - (L - 3.0)) / 1.8) ** 2));
    const taper = u > 0.9 ? 1 - 0.78 * smoothS((u - 0.9) / 0.1) : 1;
    return (CORD_R + enlarge) * taper;
  };
  return ttube(ys.map((y) => canalAt(y)), rad, 12, 48);
});
export const filumGeo = memo(() => {
  const pts = [CORD_END, CORD_END - 1.2, SAC_Y + 0.9].map((y) => canalAt(y));
  return ttube(pts, () => 0.022, 6, 16);
});

/** 31 cặp rễ thần kinh: 8 cổ, 12 ngực, 5 thắt lưng, 5 cùng, 1 cụt. Mỗi cặp đi từ tủy sống (hoặc chùm đuôi ngựa dưới đốt L1) ra qua khe giữa các khúc xương. */
export const ROOT_COUNT = 31;
const exitY = (j: number) => {
  if (j === 0) return SPECS[0].top + 0.15;
  if (j <= 6) return discY(j - 1);
  if (j <= 24) return discY(j - 1);
  if (j <= 29) return SAC_Y + SAC_H / 2 - 0.55 - 0.5 * (j - 25);
  return SAC_Y - SAC_H / 2 + 0.05;
};
const originY = (j: number) => {
  const y = exitY(j);
  if (j <= 7) return Math.min(y + 0.1, CORD_TOP - 0.5);
  if (j <= 19) return y + 0.9 * ((j - 7) / 12) + 0.25;
  const yT11 = discY(17);
  const yEnd = CORD_END + 0.25;
  const u = (j - 20) / 10;
  return yT11 + (yEnd - yT11) * u;
};
export const rootExitY = exitY;
export const rootsGeo = memo(() => {
  const geos: THREE.BufferGeometry[] = [];
  for (let j = 0; j < ROOT_COUNT; j++) {
    const yEx = exitY(j);
    const yOr = originY(j);
    const reg = j <= 7 ? 'c' : j <= 19 ? 't' : 'l';
    const out = reg === 'c' ? 0.75 : reg === 't' ? 0.95 : 1.25;
    const sp = SPECS[Math.min(23, Math.max(0, j <= 7 ? j : j <= 24 ? j - 1 : 23))];
    for (const sg of [-1, 1]) {
      const jitter = ((j * 7 + (sg > 0 ? 3 : 0)) % 5) * 0.012;
      const a = canalAt(yOr);
      const m = canalAt((yOr + yEx) / 2);
      const e = canalAt(yEx);
      const wall = sp.canal * 0.8;
      const pts = [
        V(sg * CORD_R * 0.85, a.y, a.z),
        V(sg * (0.14 + jitter), m.y, m.z),
        V(sg * (wall * 0.95), e.y + 0.02, e.z),
        V(sg * (sp.canal + 0.3 + out * 0.45), e.y - 0.2, e.z + 0.25),
        V(sg * (sp.canal + 0.3 + out), e.y - 0.55, e.z + 0.65),
      ].filter((p, i, arr) => i === 0 || p.distanceTo(arr[i - 1]) > 1e-3);
      const r = reg === 'l' ? 0.05 : 0.055;
      geos.push(ttube(pts, (u) => r * (1 - 0.55 * u * u), 6, 30));
    }
  }
  return mergeGeometries(geos, false)!;
});

/* ---------------- dây chằng dọc trước và sau ---------------- */
export const ligGeos = memo(() => {
  const frontPts: THREE.Vector3[] = [];
  const backPts: THREE.Vector3[] = [];
  const addAt = (y: number, rzF: number, rzB: number) => {
    frontPts.push(toWorld(y, 0, 0, rzF));
    backPts.push(toWorld(y, 0, 0, -rzB));
  };
  const first = SPECS[0];
  addAt(first.top + 0.4, first.rz + 0.09, first.rz + 0.03);
  for (const s of SPECS) {
    addAt(s.y, s.rz + 0.09, s.rz + 0.03);
    addAt(s.bot - s.dh / 2, s.rz * 1.05 + 0.07, s.rz * 0.9 + 0.03);
  }
  frontPts.push(toWorld(SAC_Y, 0, 1.4, 1.1), toWorld(SAC_Y, 0, -0.6, 0.95));
  backPts.push(toWorld(SAC_Y, 0, 1.3, -1.0), toWorld(SAC_Y, 0, -0.6, -0.78));
  return {front: ttube(frontPts, () => 0.075, 8, 120), back: ttube(backPts, () => 0.06, 8, 120)};
});

/* ---------------- cơ lưng, cơ bụng ---------------- */
const BACK_TOP = -1.2;
const BACK_BOT = SAC_Y;
export const backMuscleGeo = memo(() => {
  const geos: THREE.BufferGeometry[] = [];
  for (const sg of [-1, 1]) {
    const pts: THREE.Vector3[] = [];
    for (let y = BACK_TOP; y > BACK_BOT; y -= 1.6) {
      const u = (BACK_TOP - y) / (BACK_TOP - BACK_BOT);
      const c = canalAt(y);
      pts.push(V(sg * (1.05 + 0.55 * u), y, c.z - (1.15 + 0.35 * u)));
    }
    const c = canalAt(BACK_BOT);
    pts.push(V(sg * 1.55, BACK_BOT, c.z - 1.0));
    geos.push(ttube(pts, (u) => (0.3 + 0.42 * Math.min(1, u * 1.25)) * (u > 0.9 ? 1 - 0.5 * smoothS((u - 0.9) / 0.1) : 1), 14, 60));
  }
  return geos;
});
export const ABS_Z = 6.0;
export const ABS_ROWS = [-9.6, -12.4, -15.2, -18.0, -20.8];
export const absPos = (row: number, sg: number): [number, number, number] => [sg * 0.92, ABS_ROWS[row], ABS_Z + (row === 4 ? -0.25 : 0)];
export const HOOP_Y = [-11.5, -15.8, -20.1];
