/* Giải phẫu và chuyển động của V035 (hàm thuần của t):
   - dáng cổ theo thời gian (nghiêng đầu ở s1, xoay đột ngột ở s7, giãn cơ ở s13) và phép "uốn" áp lên mọi điểm của cổ (da, đốt sống, động mạch);
   - đường tâm các động mạch lấy từ BodyParts3D (duong-mach.json, cùng hệ toạ độ với hai file .glb, đơn vị cm);
   - đường đi của cục máu đông: động mạch đốt sống phải → thân nền → nhánh sau → một nhánh nhỏ ở phía sau não;
   - các hiệu ứng ở chỗ động mạch bị bóc tách (vết rách, máu tụ trong thành, hẹp lòng mạch, cục máu đông). */
import * as THREE from 'three';
import data from './duong-mach.json';
import {S, T, clamp01, sm, smooth, win} from './moc';

const toV = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);
const C = (data as {centers: Record<string, number[][]>}).centers;
const pts = (k: string) => C[k].map(toV);

/* Đường tâm lấy từ BodyParts3D lệch 0,1–0,5 cm so với tâm các lỗ ngang C3–C6 của xương trong cot-song-day-du.glb
   (đo bằng tia thẳng đứng xuyên lưới từng đốt). Dịch nhẹ theo độ cao để ống đi đúng giữa lỗ; trên C3 dịch tắt dần về 0. */
const SAU_LO: Record<'phai' | 'trai', [number, number, number][]> = {
  phai: [[26.7, -0.51, -0.19], [27.62, -0.23, -0.05], [28.95, -0.08, -0.09], [29.77, -0.18, -0.29], [31.5, 0, 0]],
  trai: [[26.7, 0.41, -0.19], [27.62, 0.12, -0.05], [28.95, -0.02, -0.09], [29.77, 0.09, -0.29], [31.5, 0, 0]],
};
const veLo = (line: THREE.Vector3[], k: [number, number, number][]) =>
  line.map((p) => {
    if (p.y <= k[0][0]) return p.clone().add(new THREE.Vector3(k[0][1], 0, k[0][2]));
    let j = 0;
    while (j < k.length - 2 && p.y > k[j + 1][0]) j++;
    const a = k[j];
    const b = k[j + 1];
    const u = Math.min(1, Math.max(0, (p.y - a[0]) / (b[0] - a[0])));
    const s = u * u * (3 - 2 * u);
    return p.clone().add(new THREE.Vector3(a[1] + (b[1] - a[1]) * s, 0, a[2] + (b[2] - a[2]) * s));
  });
/* Đường tâm gốc là chuỗi điểm thưa (cách nhau ~1 cm, nhiều điểm lặp liên tiếp, có chỗ đi lố rồi quay lại). Dựng ống thẳng trên chuỗi đó
   cho ra các đoạn trụ thẳng nối nhau, mỗi chỗ nối gãy góc và khung xoay khác nhau. Nên: bỏ điểm lặp và đoạn đi lố, nội suy một đường cong
   Catmull-Rom liên tục, lấy mẫu đều theo độ dài cung (BUOC cm một điểm). Mọi ống, cửa sổ cắt, đường đi cục máu đông, máy quay dùng đường đã làm mượt. */
export const BUOC = 0.1;
const sach = (raw: THREE.Vector3[]) => {
  const out: THREE.Vector3[] = [];
  for (const v of raw) {
    if (out.length && out[out.length - 1].distanceTo(v) < 0.03) continue;
    // quay lại gần một điểm đã đi qua: cắt bỏ đoạn đi lố nằm giữa
    for (let j = 0; j < out.length - 2; j++)
      if (out[j].distanceTo(v) < 0.12) {
        out.length = j + 1;
        break;
      }
    out.push(v.clone());
  }
  return out;
};
const muot = (raw: THREE.Vector3[]) => {
  const p = sach(raw);
  if (p.length < 3) return p;
  const curve = new THREE.CatmullRomCurve3(p, false, 'centripetal');
  curve.arcLengthDivisions = p.length * 200;
  return curve.getSpacedPoints(Math.max(2, Math.round(curve.getLength() / BUOC)));
};
const rawDsPhai = veLo(pts('dsPhai'), SAU_LO.phai);
const rawNen = pts('nen');
const rawNhanhPhai = [...pts('FJ1675'), ...pts('FJ1687')];
export const DS_PHAI = muot(rawDsPhai);
export const DS_TRAI = muot(veLo(pts('dsTrai'), SAU_LO.trai));
export const NEN = muot(rawNen);
export const NHANH_PHAI = muot(rawNhanhPhai);
export const NHANH_TRAI = muot([...pts('FJ1675M'), ...pts('FJ1687M')]);
const gan = (line: THREE.Vector3[], q: THREE.Vector3) => {
  let best = 0;
  line.forEach((p, i) => {
    if (p.distanceTo(q) < line[best].distanceTo(q)) best = i;
  });
  return best;
};
/** Chỗ cục máu đông mắc lại: điểm ở 60% số điểm gốc (bỏ điểm lặp) của nhánh sau bên phải; phần xa hơn bị thiếu máu */
export const NHANH_MAC = (() => {
  const g = rawNhanhPhai.filter((p, i, a) => i === 0 || a[i - 1].distanceTo(p) > 0.05);
  return gan(NHANH_PHAI, g[Math.round(g.length * 0.6)]);
})();
/** Đường đi đầy đủ của cục máu đông (bên phải): một đường cong liền qua cả ba đoạn */
export const DUONG_CUC = muot([...sach(rawDsPhai), ...sach(rawNen), ...sach(rawNhanhPhai)]);
// điểm trên động mạch đốt sống phải ở độ cao y ≈ 33,0 (đoạn giữa C2 và C1, nơi hay bị bóc tách), lấy từ điểm gốc y = 32,812
const TEAR_GOC = rawDsPhai.reduce((b, p) => (Math.abs(p.y - 33.0) < Math.abs(b.y - 33.0) ? p : b), rawDsPhai[0]);
export const CHI_SO_TEAR = gan(DS_PHAI, TEAR_GOC);
export const TEAR = DS_PHAI[CHI_SO_TEAR].clone();
export const BO_CAT = Math.round(1.3 / BUOC); // nửa cửa sổ cắt, tính theo số điểm (≈ 1,3 cm mỗi bên)

/* ---------- dáng cổ: nghiêng quanh trục Z, xoay quanh trục Y; trọng số theo độ cao (đầu 1, vai 0) ---------- */
export const PIVOT = new THREE.Vector3(0, 24, 0);
const W_LO = 24;
const W_HI = 36;
export const wAt = (y: number) => smooth(clamp01((y - W_LO) / (W_HI - W_LO)));

export type Pose = {tilt: number; twist: number};
const DEG = Math.PI / 180;
export const poseAt = (t: number): Pose => {
  // s1: "Rắc" — đầu giật nghiêng mạnh sang một bên, giữ rồi từ từ về thẳng
  const jerk = sm(t, T.rac - 0.02, 0.16) * (1 - sm(t, 2.5, 1.3));
  const wobble = 1 + 0.05 * Math.sin((t - T.rac) * 22) * Math.exp(-(t - T.rac) * 3) * (t > T.rac ? 1 : 0);
  let tilt = 24 * DEG * jerk * wobble;
  // s7: xoay đột ngột và quá mạnh
  const tw = sm(t, T.xoay - 0.15, 0.55) * (1 - sm(t, S(8) + 0.9, 1.6));
  let twist = 40 * DEG * tw;
  // s13: giãn cơ nhẹ nhàng, nghiêng chậm sang hai bên rồi về thẳng đúng lúc hết cảnh
  const k = clamp01((t - S(13)) / (S(14) - S(13) - 0.3));
  tilt += 13 * DEG * Math.sin(k * Math.PI * 2 * 1.5) * Math.sin(Math.PI * k) ** 0.6 * (k > 0 && k < 1 ? 1 : 0);
  return {tilt, twist};
};

const qTmp = new THREE.Quaternion();
const qa = new THREE.Quaternion();
const qb = new THREE.Quaternion();
const AX_Z = new THREE.Vector3(0, 0, 1);
const AX_Y = new THREE.Vector3(0, 1, 0);
/** Quay áp lên điểm có trọng số w */
export const poseQuat = (pose: Pose, w: number, out = qTmp) => out.copy(qa.setFromAxisAngle(AX_Y, pose.twist * w)).multiply(qb.setFromAxisAngle(AX_Z, pose.tilt * w));
export const warp = (p: THREE.Vector3, pose: Pose, out = new THREE.Vector3()) => {
  const q = poseQuat(pose, wAt(p.y), new THREE.Quaternion());
  return out.copy(p).sub(PIVOT).applyQuaternion(q).add(PIVOT);
};
/** Vật cứng (xương) có tâm y = cy: quay và dời để khớp với phép uốn tại độ cao đó (đặt mesh.quaternion và mesh.position) */
export const rigid = (cy: number, pose: Pose) => {
  const q = poseQuat(pose, wAt(cy), new THREE.Quaternion());
  const pos = PIVOT.clone().sub(PIVOT.clone().applyQuaternion(q));
  return {q, pos};
};
export const warpAll = (src: THREE.Vector3[], pose: Pose, dst: THREE.Vector3[]) => {
  for (let i = 0; i < src.length; i++) warp(src[i], pose, dst[i]);
  return dst;
};

/* ---------- đường theo độ dài cung ---------- */
export type Duong = {pts: THREE.Vector3[]; cum: number[]; len: number};
export const makeDuong = (p: THREE.Vector3[]): Duong => {
  const cum = [0];
  for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + p[i].distanceTo(p[i - 1]));
  return {pts: p, cum, len: cum[cum.length - 1]};
};
/** Điểm ở độ dài cung s (cm) tính từ đầu đường */
export const atLen = (d: Duong, s: number, out = new THREE.Vector3()) => {
  s = Math.max(0, Math.min(d.len, s));
  let i = 1;
  while (i < d.cum.length - 1 && d.cum[i] < s) i++;
  const k = (s - d.cum[i - 1]) / Math.max(1e-6, d.cum[i] - d.cum[i - 1]);
  return out.copy(d.pts[i - 1]).lerp(d.pts[i], k);
};
export const CUC = makeDuong(DUONG_CUC);
/** Độ dài cung của điểm bóc tách và của chỗ mắc trên DUONG_CUC */
export const S_TEAR = CUC.cum[gan(DUONG_CUC, TEAR)];
export const S_MAC = CUC.cum[gan(DUONG_CUC, NHANH_PHAI[NHANH_MAC])];

/* ---------- hiệu ứng ở chỗ bóc tách ---------- */
/** Vết rách lớp trong: 0 → 1 lúc "rách"; lành lại ở s11 */
export const rachAt = (t: number) => sm(t, T.rach - 0.05, 0.35) * (1 - sm(t, T.lanh + 0.2, 1.6));
/** Máu tụ giữa các lớp, thành phồng vào trong, hẹp lòng mạch (0 → 1) */
export const mauTuAt = (t: number) => sm(t, T.lach - 0.1, 2.2) * (1 - sm(t, T.lanh + 0.3, 1.7));
/** Cục máu đông hình thành tại chỗ rách */
export const dongAt = (t: number) => sm(t, S(9) + 0.1, 1.9) * (1 - sm(t, T.cuc + 0.4, 0.5));
/** Mảnh cục máu đông bứt ra và trôi theo DUONG_CUC: s = độ dài cung (cm) hoặc null khi chưa/không có */
export const manhAt = (t: number) => {
  const t0 = T.cuc + 0.35;
  const t1 = T.chan + 0.1;
  if (t < t0 - 0.2 || t > S(10) + 1.3) return {show: false, s: S_TEAR, k: 0};
  const k = smooth(clamp01((t - t0) / (t1 - t0)));
  const s = S_TEAR + (S_MAC - S_TEAR) * k;
  const wiggle = 0; // đường đi dựng sẵn theo mạch
  return {show: true, s: s + wiggle, k, grow: sm(t, t0 - 0.2, 0.5) * (1 - sm(t, S(10) + 0.2, 0.9))};
};
/** Vùng não phía sau chỗ mắc tối sầm (thiếu máu) */
export const thieuMauAt = (t: number) => sm(t, T.chan + 0.1, 1.2) * (1 - sm(t, S(10) + 0.3, 1.0));
/** Mạch máu bị căng ở lúc xoay: 0 → 1 → 0 */
export const cangAt = (t: number) => sm(t, T.xoay, 0.8) * (1 - sm(t, T.rach + 0.4, 1.6));
/** Sáng đỏ ở cột sống lúc "Rắc" */
export const sangDoAt = (t: number) => win(t, T.rac - 0.03, T.rac + 2.0, 0.08) * Math.exp(-Math.max(0, t - T.rac) * 0.9);
/** Ánh sáng dịu (xanh lá nhạt) lúc giãn cơ nhẹ nhàng ở s13 */
export const diuAt = (t: number) => win(t, S(13) + 0.3, S(14) - 0.2, 0.6);

/** Hàm ghép khoá: nội suy mượt giữa các cặp [t, giá trị] */
export const keyed = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i][0]) {
      const p = smooth(clamp01((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
      return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * p;
    }
  }
  return k[k.length - 1][1];
};
