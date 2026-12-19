/* Hình và khung xương dựng bằng code của V033: bộ khớp các ngón (xoay từng đốt quanh khớp thật đo từ mô hình BodyParts3D), đường đi gân duỗi trên mu bàn tay, dải nối giữa các gân duỗi
   (hình minh hoạ), dây thần kinh giữa (hình minh hoạ, BodyParts3D không có dây thần kinh này). Toạ độ cm theo hệ trục của file .glb:
   X sang phải khi nhìn vào lòng bàn tay (ngón cái ở +X), Y lên (về phía đầu ngón), Z ra phía lòng bàn tay; gốc ở giữa cổ tay. */
import * as THREE from 'three';
import report from '../bao-cao-mo-hinh.json';

export type V3 = [number, number, number];
type Ax = {center: number[]; dir: number[]; prox: number[]; dist: number[]};
const AX: Record<string, Ax> = {};
for (const p of report.parts) AX[p.name] = p.axis as Ax;

const vec = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);
const mid = (a: THREE.Vector3, b: THREE.Vector3) => a.clone().add(b).multiplyScalar(0.5);
const ID = new THREE.Quaternion();

/* ---------- khung xương các ngón ---------- */
export type FingerId = 1 | 2 | 3 | 4 | 5; // 1 = cái, 2 = trỏ, 3 = giữa, 4 = áp út, 5 = út
export type Seg = {name: string; pivot: THREE.Vector3; center: THREE.Vector3; dir: THREE.Vector3};
export type Chain = {id: FingerId; segs: Seg[]; axisFlex: THREE.Vector3; tip: THREE.Vector3};

const buildChain = (id: FingerId): Chain => {
  const names = id === 1 ? ['xbt-1', 'xn-1-1', 'xn-1-3'] : [`xbt-${id}`, `xn-${id}-1`, `xn-${id}-2`, `xn-${id}-3`];
  const ax = names.map((n) => AX[n]);
  const pivots: THREE.Vector3[] = [vec(ax[0].prox)];
  for (let i = 0; i < names.length - 1; i++) pivots.push(mid(vec(ax[i].dist), vec(ax[i + 1].prox)));
  const tip = vec(ax[names.length - 1].dist);
  const segs: Seg[] = names.map((name, i) => {
    const end = i < names.length - 1 ? pivots[i + 1] : tip;
    return {name, pivot: pivots[i], center: vec(ax[i].center), dir: end.clone().sub(pivots[i]).normalize()};
  });
  const d = segs[0].dir;
  const axisFlex = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 0, 1)).normalize();
  return {id, segs, axisFlex, tip};
};
export const CHAINS: Record<FingerId, Chain> = {1: buildChain(1), 2: buildChain(2), 3: buildChain(3), 4: buildChain(4), 5: buildChain(5)};
export const FINGER_IDS: FingerId[] = [1, 2, 3, 4, 5];
/** Tâm của một bộ phận xương (cm) */
export const centerOf = (name: string) => vec(AX[name].center);

/** Tư thế một ngón: s = mức duỗi thẳng cho cùng hướng với xương bàn tay (0 = tư thế nghỉ trong mô hình, 1 = thẳng); a = góc gập các khớp (rad, dương = gập về phía lòng bàn tay, âm = ưỡn);
   q = (chỉ ngón cái) phép xoay cả chuỗi quanh khớp gốc ngón cái */
export type FingerPose = {s: number; a: number[]; q?: THREE.Quaternion};
export type HandPose = Record<FingerId, FingerPose>;
export const restPose = (): HandPose => ({1: {s: 0, a: [0, 0]}, 2: {s: 0, a: [0, 0, 0]}, 3: {s: 0, a: [0, 0, 0]}, 4: {s: 0, a: [0, 0, 0]}, 5: {s: 0, a: [0, 0, 0]}});

export type Placed = {name: string; R: THREE.Quaternion; P: THREE.Vector3; seg: Seg};
/** Vị trí khớp (P) và hướng (R) của từng đốt trong hệ trục bàn tay; đỉnh v của mô hình gốc về v' = P + R (v - pivot) */
export const solveChain = (c: Chain, pose: FingerPose): Placed[] => {
  const out: Placed[] = [];
  let cum = 0;
  c.segs.forEach((s, i) => {
    let R: THREE.Quaternion;
    let P: THREE.Vector3;
    if (i === 0) {
      R = c.id === 1 && pose.q ? pose.q.clone() : ID.clone();
      P = s.pivot.clone();
    } else {
      cum += pose.a[i - 1] ?? 0;
      const flex = new THREE.Quaternion().setFromAxisAngle(c.axisFlex, cum);
      if (c.id === 1) {
        R = (pose.q ?? ID.clone()).clone().multiply(flex);
      } else {
        const straight = new THREE.Quaternion().slerpQuaternions(ID, new THREE.Quaternion().setFromUnitVectors(s.dir, c.segs[0].dir), pose.s);
        R = flex.multiply(straight);
      }
      const prev = out[i - 1];
      P = prev.P.clone().add(s.pivot.clone().sub(prev.seg.pivot).applyQuaternion(prev.R));
    }
    out.push({name: s.name, R, P, seg: s});
  });
  return out;
};
export const solveHand = (pose: HandPose) => Object.fromEntries(FINGER_IDS.map((f) => [f, solveChain(CHAINS[f], pose[f])])) as Record<FingerId, Placed[]>;

/** Điểm trong hệ cục bộ của đốt (toạ độ mô hình gốc) -> hệ trục bàn tay */
export const toHand = (pl: Placed, v: THREE.Vector3) => v.clone().sub(pl.seg.pivot).applyQuaternion(pl.R).add(pl.P);
/** Pháp tuyến phía lòng bàn tay của một đốt (vuông góc hướng đốt và trục gập) */
export const palmNormal = (pl: Placed, axisFlex: THREE.Vector3) => {
  const d = pl.seg.dir.clone().applyQuaternion(pl.R);
  const a = axisFlex.clone();
  return new THREE.Vector3().crossVectors(a, d).normalize(); // gập dương quay d về phía trục này nhân d
};
export const tipOf = (pl: Placed[], c: Chain) => toHand(pl[pl.length - 1], c.tip);

/* ---------- đường đi gân duỗi trên mu bàn tay (đo từ cơ duỗi các ngón thật, phần nằm trên xương bàn tay) ---------- */
/** (Y, X, Z) của gân duỗi từng ngón tại các mức Y = 3, 5, 7, 9 cm: Z nhỏ hơn = nằm về phía mu bàn tay */
const ED_MEASURE: Record<2 | 3 | 4 | 5, [number, number, number][]> = {
  2: [[3, 1.9, -0.3], [5, 2.5, 0.15], [7, 3.1, 0.85], [9, 3.8, 1.8]],
  3: [[3, 0.5, -0.35], [5, 0.7, 0.2], [7, 1.0, 1.2], [9, 1.3, 2.3]],
  4: [[3, -0.8, -0.15], [5, -1.0, 0.45], [7, -1.0, 1.25], [9, -0.9, 2.45]],
  5: [[3, -1.9, 0.25], [5, -2.4, 0.75], [7, -2.8, 1.95], [9, -3.1, 3.2]],
};
/** Phần gân ở cẳng tay và cổ tay: gân đi từ cơ duỗi (Y âm) tới mu bàn tay */
const ED_FOREARM = (f: 2 | 3 | 4 | 5): V3[] => {
  const m = ED_MEASURE[f];
  return [[m[0][1] * 0.3 - 0.3, -7, -2.6], [m[0][1] * 0.5 - 0.1, -3.5, -1.6], [m[0][1] * 0.75, 0, -0.7], [m[0][1], 1.6, -0.5]];
};
export const EDGE_ED: Record<2 | 3 | 4 | 5, V3[]> = {
  2: [...ED_FOREARM(2), ...ED_MEASURE[2].slice(0, 3).map(([y, x, z]) => [x, y, z] as V3)],
  3: [...ED_FOREARM(3), ...ED_MEASURE[3].slice(0, 3).map(([y, x, z]) => [x, y, z] as V3)],
  4: [...ED_FOREARM(4), ...ED_MEASURE[4].slice(0, 3).map(([y, x, z]) => [x, y, z] as V3)],
  5: [...ED_FOREARM(5), ...ED_MEASURE[5].slice(0, 3).map(([y, x, z]) => [x, y, z] as V3)],
};
/** Điểm trên gân duỗi tại mức Y (nội suy) của ngón f, dùng cho dải nối */
export const edAt = (f: 2 | 3 | 4 | 5, y: number): V3 => {
  const m = ED_MEASURE[f];
  const k = Math.max(0, Math.min(m.length - 2, Math.floor((y - 3) / 2)));
  const u = (y - m[k][0]) / (m[k + 1][0] - m[k][0]);
  return [m[k][1] + (m[k + 1][1] - m[k][1]) * u, y, m[k][2] + (m[k + 1][2] - m[k][2]) * u];
};

/** Dải nối giữa các gân duỗi (hình minh hoạ): mỗi dải là hai đầu trên hai gân kề nhau, hơi chéo; giữa ngón giữa và áp út có hai dải bắt chéo, mạnh nhất */
export type Band = {a: 2 | 3 | 4 | 5; b: 2 | 3 | 4 | 5; ya: number; yb: number; r: number};
export const BANDS: Band[] = [
  {a: 4, b: 3, ya: 5.3, yb: 6.6, r: 0.13},
  {a: 3, b: 4, ya: 5.3, yb: 6.6, r: 0.13},
  {a: 5, b: 4, ya: 5.6, yb: 6.7, r: 0.1},
  {a: 3, b: 2, ya: 5.4, yb: 6.5, r: 0.08},
];
export const bandCurve = (b: Band) => {
  const A = edAt(b.a, b.ya);
  const B = edAt(b.b, b.yb);
  const M: V3 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, Math.min(A[2], B[2]) - 0.14];
  const lift = (p: V3): V3 => [p[0], p[1], p[2] - 0.08];
  return new THREE.CatmullRomCurve3([lift(A), M, lift(B)].map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.5);
};

/* ---------- dây thần kinh giữa (hình minh hoạ) ---------- */
/** Đường chính: từ cẳng tay (phía lòng bàn tay), qua ống cổ tay dưới dây chằng, vào lòng bàn tay rồi toả nhánh */
export const NERVE_TRUNK: V3[] = [[-0.3, -18, 1.9], [-0.35, -12, 2.0], [-0.3, -6, 2.0], [-0.1, -2.2, 1.75], [0, 0, 1.45], [0.15, 1.8, 1.7], [0.5, 3.2, 2.0]];
/** Điểm trên nhánh đi dọc một ngón: tâm đốt dịch về phía lòng bàn tay một đoạn */
export const nerveBranch = (f: FingerId, offX = 0): V3[] => {
  const c = CHAINS[f];
  const pts: V3[] = [];
  const startFrom: Record<FingerId, V3> = {1: [0.5, 3.2, 2.0], 2: [0.5, 3.2, 2.0], 3: [0.5, 3.2, 2.0], 4: [0.5, 3.2, 2.0], 5: [0.5, 3.2, 2.0]};
  pts.push(startFrom[f]);
  c.segs.forEach((s, i) => {
    if (i === 0 && f !== 1) {
      // nhánh đi trong lòng bàn tay, dọc xương bàn tay phía lòng bàn tay
      const n = new THREE.Vector3(0, -s.dir.z, s.dir.y).normalize();
      pts.push(s.center.clone().addScaledVector(n, 0.75).add(new THREE.Vector3(offX, 0, 0)).toArray() as V3);
      return;
    }
    const n = new THREE.Vector3(0, -s.dir.z, s.dir.y).normalize();
    pts.push(s.center.clone().addScaledVector(n, 0.7).add(new THREE.Vector3(offX, 0, 0)).toArray() as V3);
  });
  pts.push(c.tip.clone().addScaledVector(new THREE.Vector3(0, -c.segs[c.segs.length - 1].dir.z, c.segs[c.segs.length - 1].dir.y).normalize(), 0.45).add(new THREE.Vector3(offX, 0, 0)).toArray() as V3);
  return pts;
};
export const curve = (pts: V3[]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.5);

/** Giải bài "ngón cái chạm ngón": tìm mức gập κ của ngón f để đầu ngón cách khớp gốc ngón cái đúng bằng chiều dài ngón cái duỗi (đầu ngón cái chạm được),
   rồi trả về tư thế ngón f và phép xoay cả ngón cái (quanh khớp gốc ngón cái) đưa đầu ngón cái tới đầu ngón f. */
export const PINCH_FLEX: Record<2 | 3 | 4 | 5, [number, number, number]> = {2: [0.75, 1.0, 0.55], 3: [0.8, 1.0, 0.5], 4: [0.8, 1.0, 0.5], 5: [0.8, 1.0, 0.5]};
export const pinchPose = (f: 2 | 3 | 4 | 5, k: number): {pose: HandPose; err: number; kappa: number} => {
  const thumb = CHAINS[1];
  const cmc = thumb.segs[0].pivot;
  const reach = thumb.tip.clone().sub(cmc).length();
  const base = PINCH_FLEX[f];
  let best = {kappa: 0, err: 1e9};
  const tipAt = (kappa: number) => {
    const p = restPose();
    p[f] = {s: 0, a: base.map((v) => v * kappa)};
    const pl = solveChain(CHAINS[f], p[f]);
    // đầu ngón lệch về phía lòng bàn tay một chút (bụng ngón)
    const tip = tipOf(pl, CHAINS[f]);
    const last = pl[pl.length - 1];
    const n = new THREE.Vector3(0, -last.seg.dir.clone().applyQuaternion(last.R).z, last.seg.dir.clone().applyQuaternion(last.R).y).normalize();
    return tip.addScaledVector(n, 0.3);
  };
  for (let i = 0; i <= 160; i++) {
    const kappa = i / 100;
    const d = tipAt(kappa).sub(cmc).length();
    const e = Math.abs(d - reach * 0.97);
    if (e < best.err) best = {kappa, err: e};
  }
  const target = tipAt(best.kappa * k);
  const pose = restPose();
  pose[f] = {s: 0, a: base.map((v) => v * best.kappa * k)};
  const from = thumb.tip.clone().sub(cmc).normalize();
  const to = target.clone().sub(cmc).normalize();
  pose[1] = {s: 0, a: [0, 0], q: new THREE.Quaternion().setFromUnitVectors(from, to)};
  return {pose, err: best.err, kappa: best.kappa};
};

export const _used = [palmNormal];

