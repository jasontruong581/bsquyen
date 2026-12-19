/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): bộ phận nào đã được lắp, tư thế bàn tay (nằm úp trên bàn hay dựng lên), tư thế các ngón,
   góc xoay cả bàn tay. Toạ độ cm theo hệ trục của file .glb (xem hinh.ts). */
import * as THREE from 'three';
import {T, S, E, sm, win, kf, clamp01} from './moc';
import {pinchPose, restPose, type HandPose} from './hinh';

const DEG = Math.PI / 180;
export const ID_Q = new THREE.Quaternion();

/* ---------- bàn tay nằm úp trên bàn ---------- */
export const TABLE_TILT = 8 * DEG;
/** Xoay bàn tay từ tư thế dựng (lòng bàn tay quay ra máy quay, ngón lên) sang nằm úp trên bàn, ngón chỉ ra xa máy quay (+Z của cảnh trước) */
export const Q_TABLE = new THREE.Quaternion()
  .setFromAxisAngle(new THREE.Vector3(1, 0, 0), TABLE_TILT)
  .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2))
  .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI));
export const TABLE_Y = -2.9;
/** Vị trí gốc cổ tay khi nằm trên bàn (cm) */
export const P_TABLE = new THREE.Vector3(0, 0, 2);
/** Bàn tay nâng lên (cm) khi ngón giữa gập xuống, để đầu ngón giữa chạm mặt bàn dưới lòng bàn tay */
export const ARCH = 4.1;

/** 1 khi bàn tay nằm trên bàn: cảnh mở đầu (trò "thử ngay") và cảnh s12 (giải thích trò đó) */
export const tableAt = (t: number) => {
  const s1 = 1 - sm(t, T.b1 - 0.95, 0.85);
  const s12 = sm(t, T.back - 0.5, 1.2) * (1 - sm(t, S(13) - 0.1, 0.9));
  return Math.max(s1, s12);
};

/* ---------- xoay quanh trục dọc ---------- */
/** Lật mu bàn tay ra phía máy quay ở Bản 6 (gân duỗi nằm ở mu bàn tay), lật lại ở Bản 7 */
export const flipAt = (t: number) => Math.PI * sm(t, T.b6 - 0.4, 1.4) * (1 - sm(t, T.b7 - 0.7, 1.3));
/** Cảnh "Xong rồi": xoay một vòng cho thấy đủ các bộ phận */
export const spinDone = (t: number) => 0.8 * Math.sin(2 * Math.PI * clamp01((t - (T.done + 0.2)) / Math.max(2, E(11) - T.done - 0.8)));
export const swayAt = (t: number) => 0.38 * Math.sin((t - S(13)) * 0.55) * sm(t, S(13) - 0.2, 1.2) * (1 - sm(t, S(16) - 0.4, 0.8));
export const spinEnd = (t: number) => 2 * Math.PI * sm(t, S(16) - 0.2, E(16) - S(16) + 1.4) * 0.8;
export const yawAt = (t: number) => flipAt(t) + (t < S(12) ? spinDone(t) : 0) + swayAt(t) + spinEnd(t);

/** Phép xoay và vị trí gốc cổ tay của cả bàn tay lúc t */
export const rootAt = (t: number) => {
  const k = tableAt(t);
  const q = new THREE.Quaternion().slerpQuaternions(ID_Q, Q_TABLE, k);
  const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawAt(t) % (2 * Math.PI));
  const pos = P_TABLE.clone().multiplyScalar(k).add(new THREE.Vector3(0, ARCH * foldAt(t) * k, 0));
  return {q: yaw.multiply(q), pos, k};
};
export const handToWorld = (t: number, p: THREE.Vector3) => {
  const r = rootAt(t);
  return p.clone().applyQuaternion(r.q).add(r.pos);
};

/* ---------- tư thế các ngón ---------- */
const bump = (t: number, a: number, d: number) => Math.sin(Math.PI * clamp01((t - a) / d));
/** Ngón giữa gập xuống: ở s1 từ lúc đọc "gập", ở s12 từ "Khi ngón giữa gập" */
export const foldAt = (t: number) => Math.max(sm(t, T.fold - 0.15, 0.9) * (1 - sm(t, T.b1 - 0.95, 0.5)), sm(t, T.when - 0.15, 0.9) * (1 - sm(t, S(13) - 0.4, 0.6)));
/** Ngón áp út cố nhấc lên (0..1), rung nhẹ rồi tụt xuống */
export const liftAt = (t: number) => {
  const att = (a: number, d: number) => bump(t, a, d) * (1 + 0.1 * Math.sin((t - a) * 18));
  const s1 = att(T.lift - 0.05, 1.1) + att(T.lift + 1.2, 1.0) * 0.9;
  const s12 = att(T.hardLift - 0.1, 1.2) + att(T.hardLift + 1.3, 1.0) * 0.9;
  return Math.min(1.1, Math.max(0, t < S(5) ? s1 : s12));
};
/** Ngón áp út bị kéo theo xuống khi ngón giữa gập (s12) */
export const dragAt = (t: number) => sm(t, T.pulled - 0.2, 0.7) * (1 - sm(t, T.hardLift - 0.2, 0.6));

/* ngón cái chạm ngón trỏ rồi ngón út (Bản 4) */
const W2 = (t: number) => kf([[T.cmc - 0.3, 0], [T.swivel + 0.5, 0.5], [T.touch + 0.1, 1], [T.touch + 1.4, 1], [T.touch + 2.2, 0]], t);
const W5 = (t: number) => kf([[T.touch + 1.7, 0], [T.touch + 2.7, 1], [E(5) - 0.4, 1], [E(5) + 0.5, 0]], t);

export const poseAt = (t: number): HandPose => {
  const tb = tableAt(t);
  const p = restPose();
  // Bản 4: ngón cái xoay và chạm ngón trỏ rồi ngón út
  if (t > T.b4 - 0.5 && t < E(5) + 1) {
    const w2 = W2(t);
    const w5 = W5(t);
    const a = pinchPose(2, w2).pose;
    const b = pinchPose(5, w5).pose;
    p[2] = a[2];
    p[5] = b[5];
    p[1] = {s: 0, a: [0, 0], q: new THREE.Quaternion().slerpQuaternions(ID_Q, a[1].q!, w2).slerp(b[1].q!, w5)};
  }
  // nằm trên bàn: các ngón duỗi thẳng, ngón giữa gập xuống, ngón áp út cố nhấc lên
  if (tb > 0.001) {
    const fold = foldAt(t);
    const lift = liftAt(t);
    const drag = dragAt(t);
    for (const f of [2, 3, 4, 5] as const) p[f] = {s: tb, a: [0, 0, 0]};
    p[3].a = [tb * fold * 1.35, tb * fold * 1.2, tb * fold * 0.4];
    // áp út: bị níu theo ngón giữa một chút, mỗi lần cố nhấc lên chỉ lên được ít
    p[4].a = [tb * (0.2 * fold + 0.16 * drag - 0.3 * lift), tb * (0.05 * fold), 0];
    p[5].a = [tb * 0.04, 0, 0];
    p[2].a = [tb * 0.03, 0, 0];
    p[1] = {s: 0, a: [tb * 0.12, tb * 0.05]};
  }
  return p;
};

/* ---------- bộ phận nào đã được lắp ---------- */
/** Cảnh mở đầu: cả bộ xương bàn tay đã lắp sẵn rồi tháo ra trước Bản 1 */
export const hookAt = (t: number) => 1 - sm(t, T.b1 - 0.55, 0.45);

export const CARPALS = ['xc-thuyen', 'xc-nguyet', 'xc-tamgiac', 'xc-dau', 'xc-thang', 'xc-the', 'xc-ca', 'xc-moc'];
export const PROXIMAL_ROW = ['xc-thuyen', 'xc-nguyet', 'xc-tamgiac', 'xc-dau'];
export const METAS = ['xbt-1', 'xbt-2', 'xbt-3', 'xbt-4', 'xbt-5'];
export const PHALANGES = ['xn-1-1', 'xn-1-3', 'xn-2-1', 'xn-2-2', 'xn-2-3', 'xn-3-1', 'xn-3-2', 'xn-3-3', 'xn-4-1', 'xn-4-2', 'xn-4-3', 'xn-5-1', 'xn-5-2', 'xn-5-3'];
export const BONES = [...CARPALS, ...METAS, ...PHALANGES];

/** Mức hiện của từng xương (lắp dần theo lời đọc, tháo ở cảnh mở đầu) */
export const boneAt = (name: string, t: number) => {
  const hook = hookAt(t);
  let own = 0;
  const ci = CARPALS.indexOf(name);
  const mi = METAS.indexOf(name);
  const pi = PHALANGES.indexOf(name);
  if (ci >= 0) own = sm(t, T.eight - 0.15 + 0.2 * ci, 0.4);
  else if (mi >= 0) own = sm(t, T.five - 0.2 + 0.28 * mi, 0.4);
  else if (pi >= 0) own = sm(t, T.n14w - 0.2 + 0.13 * pi, 0.4);
  return Math.max(hook, own);
};

/** Tô hai hàng xương cổ tay: hàng gần (cam), hàng xa (xanh) */
export const rowTintAt = (t: number) => win(t, T.rows - 0.3, S(3) + 0.4, 0.4);
/** Tô nhóm xương theo số đếm ở cảnh "27 xương": cổ tay (8), bàn tay (5), ngón (14) */
export const groupTintAt = (t: number) => ({
  carpal: win(t, T.n8 - 0.2, E(13) + 0.3, 0.3),
  meta: win(t, T.n5 - 0.2, E(13) + 0.3, 0.3),
  finger: win(t, T.n14 - 0.2, E(13) + 0.3, 0.3),
});

/** Xương quay, xương trụ: chỉ lộ một đoạn ngắn khi bàn tay nằm trên bàn, lộ cả khi cần thấy gân chạy qua cổ tay */
export const forearmAt = (t: number) => {
  const hook = hookAt(t);
  const mid = sm(t, T.b5 - 0.1, 0.8) * (1 - sm(t, S(13) - 0.3, 0.5));
  const late = sm(t, S(14) - 0.3, 0.8);
  return Math.max(hook, mid, late);
};
/** Chiều dài đoạn xương cẳng tay hiện ra (cm, tính từ cổ tay) */
export const forearmLen = (t: number) => 7 + 23 * Math.max(sm(t, T.b5 - 0.1, 0.8) * (1 - sm(t, S(12) - 0.3, 0.8)), sm(t, S(14) - 0.3, 0.8));

/** Các cảnh thấy mọi bộ phận cùng lúc */
const ALL1: [number, number] = [T.done - 0.3, S(12) - 0.3];
const ALL2: [number, number] = [S(16) - 0.3, 1e9];
const W14: [number, number] = [S(14) - 0.3, S(15) - 0.2];
const W15: [number, number] = [S(15) - 0.3, S(16) - 0.1];
const range = (t: number, r: [number, number], f = 0.5) => win(t, r[0], Math.min(r[1], 1e5), f);
export const musclesAllAt = (t: number) => Math.max(range(t, ALL1), range(t, W14), sm(t, ALL2[0], 0.8));
export const flexAt = (t: number) => Math.max(win(t, T.b5 + 0.2, T.b6 + 0.1, 0.5), musclesAllAt(t));
export const extEdAt = (t: number) => Math.max(win(t, T.common - 0.3, T.b7 - 0.5, 0.5), musclesAllAt(t));
export const extIndexAt = (t: number) => Math.max(win(t, T.index8 - 0.3, T.b7 - 0.5, 0.5), musclesAllAt(t));
export const extLittleAt = (t: number) => Math.max(win(t, T.little8 - 0.3, T.b7 - 0.5, 0.5), musclesAllAt(t));
export const extThumbAt = (t: number) => musclesAllAt(t);
/** Dải nối giữa các gân duỗi (hình minh hoạ): Bản 6 từ lúc đọc "dải nối" và ở s12 */
export const bandsAt = (t: number) => Math.max(win(t, T.bands - 0.2, T.b7 - 0.5, 0.4), win(t, T.joined - 0.3, S(13) - 0.2, 0.5));
export const retinaculumAt = (t: number) => Math.max(sm(t, T.tunnel - 0.2, 0.6) * (1 - sm(t, S(12) - 0.3, 0.5)), range(t, W15), sm(t, ALL2[0], 0.8));
export const nerveAt = (t: number) => Math.max(sm(t, T.nerve - 0.2, 0.5) * (1 - sm(t, S(12) - 0.3, 0.5)), range(t, W15), sm(t, ALL2[0], 0.8));
/** Nhánh thần kinh mọc dần tới từng ngón (0..1): cái, trỏ, giữa, nửa áp út */
export const branchAt = (t: number, i: number) => {
  const starts = [T.thumb10 - 0.2, T.index10 - 0.2, T.middle10 - 0.2, T.half - 0.2];
  const full = Math.max(sm(t, S(11) - 0.1, 0.1), range(t, W15), sm(t, ALL2[0], 0.5));
  return Math.max(sm(t, starts[i], 0.8), full);
};
/** Đoạn thân thần kinh mọc dần từ cẳng tay vào cổ tay */
export const trunkAt = (t: number) => Math.max(sm(t, T.nerve - 0.2, 1.2), range(t, W15), sm(t, ALL2[0], 0.5));

/** Xung sáng chạy dọc gân (cm theo trục Y): gân gấp kéo ngón co lại (Bản 5), gân duỗi (Bản 6) */
export const pulseY = (t: number, a: number, b: number, from: number, to: number) => {
  const cycle = 1.6;
  const u = (((t - a) / cycle) % 1 + 1) % 1;
  return {on: t >= a && t <= b ? Math.sin(Math.PI * Math.min(1, (t - a) / 0.4)) * (1 - sm(t, b - 0.4, 0.4)) : 0, y: from + (to - from) * u};
};




