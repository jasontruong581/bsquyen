/* Máy quay một mạch của V035 (khuôn "bên trong cơ thể"): bay liên tục qua cùng một thế giới giải phẫu, không cắt cảnh.
   Thế giới tính bằng cm, trục Y lên, +Z ra phía trước người, +X sang trái của người; đầu ở y ≈ 34–51, cổ y ≈ 24–34.
   Mở đầu và kết thúc cùng một khung (nhìn từ phía sau người) để video lặp tròn.
   Mỗi mốc: [t, phương vị, góc nâng, khoảng cách, x, y, z điểm nhìn]; phương vị 180° = máy ở phía sau lưng người. */
import * as THREE from 'three';
import {makeCamera, type CamKey} from '../../src/common/camera-hermite';
import {S, T, E, timeline} from './moc';
import {CUC, S_MAC, S_TEAR, TEAR, atLen, poseAt, warp} from './giai-phau';

export const JOINT = new THREE.Vector3(1.8, 28.0, -0.22);
const HOOK: CamKey = [0, 180, 6, 80, 0, 37, 0];
const tp = (dy = 0, dx = 0, dz = 0) => [TEAR.x + dx, TEAR.y + dy, TEAR.z + dz] as const;

// Mốc bám theo mảnh cục máu đông trôi từ chỗ rách lên chỗ mắc (s9): lấy điểm thật trên đường đi
const follow = (t: number, k: number, az: number, el: number, d: number): CamKey => {
  const p = atLen(CUC, S_TEAR + (S_MAC - S_TEAR) * k, new THREE.Vector3());
  return [t, az, el, d, p.x, p.y, p.z];
};
const lodge = atLen(CUC, S_MAC, new THREE.Vector3());

const KEYS: CamKey[] = [
  HOOK,
  [T.dotQuy, 180, 6, 79, 0, 37, 0],
  [S(2), 180, 7, 72, 0, 36, 0],
  // s2: chui vào gáy
  [T.chui, 172, 9, 30, 0, 33, -0.5],
  [E(2) + 0.1, 160, 12, 13, 1.0, 28.8, -0.6],
  // s3: cận cảnh một khớp giữa hai đốt sống cổ
  [S(3) + 0.8, 152, 14, 7, JOINT.x, JOINT.y, JOINT.z],
  [T.khi, 142, 14, 5.4, JOINT.x, JOINT.y + 0.05, JOINT.z],
  [T.thinh, 134, 16, 5.8, JOINT.x, JOINT.y, JOINT.z],
  [E(3) + 0.1, 128, 17, 6.5, JOINT.x * 0.8, JOINT.y + 0.3, JOINT.z],
  // s4: lùi ra, thấy cả cột sống cổ và hai đường ống đỏ
  [S(4) + 0.2, 90, 11, 17, 0, 30.5, 0.4],
  [T.hai, 62, 10, 20, 0, 31.5, 0.4],
  [T.dongMach + 0.3, 38, 10, 20, 0, 31, 0.5],
  // s5: lách qua lỗ đốt sống rồi lên phía sau não
  [S(5) + 0.4, 32, 9, 16, 0.5, 29.5, 0.5],
  [T.lo + 0.4, 26, 8, 12, 1.2, 29, 0.6],
  [T.lo + 1.3, 70, 14, 24, 0, 34, 0],
  [T.phia, 150, 20, 26, 0, 39, -1.5],
  [E(5) + 0.1, 190, 22, 24, 0, 40, -2.5],
  // s6: phóng vào một động mạch, mở ra xem ba lớp
  [S(6) + 0.2, 150, 24, 12, ...tp(0.2)],
  [T.nhieuLop, 100, 28, 4.6, ...tp(0.2)],
  [T.lopTrong - 0.15, 62, 30, 2.8, ...tp(0.35)],
  [E(6) + 0.05, 50, 31, 2.4, ...tp(0.35)],
  // s7: lùi ra xem cổ xoay mạnh rồi lao vào chỗ rách
  [S(7) + 0.35, 66, 20, 9.5, ...tp(0.3)],
  [T.xoay + 0.9, 84, 16, 15, 0.3, 32.6, 0.4],
  [T.hiem + 0.1, 76, 19, 11, ...tp(0.2)],
  [T.rach - 0.25, 54, 30, 2.7, ...tp(0.3)],
  [E(7) + 0.1, 46, 31, 2.3, ...tp(0.35)],
  // s8: sát vết rách, máu lách vào giữa các lớp
  [T.lach + 0.4, 38, 28, 2.15, ...tp(0.4)],
  [T.phong + 0.2, 24, 20, 2.1, ...tp(0.4)],
  [T.hep, 12, 14, 2.0, ...tp(0.38)],
  [T.boc + 0.2, 28, 22, 2.35, ...tp(0.4)],
  [E(8) + 0.1, 40, 24, 2.7, ...tp(0.45)],
  // s9: cục máu đông hình thành rồi trôi lên, bám theo mảnh bứt ra tới nhánh nhỏ sau não
  [S(9) + 0.7, 46, 22, 3.1, ...tp(0.5)],
  [T.cuc, 56, 20, 4.2, ...tp(0.7)],
  follow(T.cuc + 1.0, 0.18, 120, 18, 10),
  follow(T.troi + 0.3, 0.55, 170, 18, 14),
  [T.chan - 0.2, 190, 22, 15, lodge.x * 0.5, lodge.y - 1, lodge.z * 0.5 - 1],
  [T.chan + 0.6, 196, 22, 11, lodge.x, lodge.y, lodge.z],
  [E(9) + 0.1, 205, 20, 15, 0, 40.5, -3],
  // s10: về lại cổ và mạch máu khoẻ, ánh sáng dịu
  [S(10) + 1.2, 160, 14, 30, 0, 36, 0],
  [E(10), 120, 12, 32, 0, 35, 0],
  // s11: vết rách tự lành
  [S(11) + 0.2, 70, 22, 4.5, ...tp(0.3)],
  [T.lanh + 0.8, 52, 24, 2.8, ...tp(0.35)],
  [T.tre - 0.8, 80, 18, 8, ...tp(0.5)],
  [E(11) + 0.1, 130, 14, 26, 0, 35, 0],
  // s12: toàn cảnh nhìn từ phía sau, xoay rất chậm
  [S(12) + 0.4, 170, 14, 44, 0, 38, 0],
  [E(12), 196, 12, 46, 0, 38, 0],
  // s13: nhìn từ phía sau như lúc mở đầu, cổ giãn nhẹ
  [S(13) + 1.0, 183, 7, 78, 0, 37, 0],
  [S(14), 180, 6, 80, 0, 37, 0],
  [timeline.total, HOOK[1], HOOK[2], HOOK[3], HOOK[4], HOOK[5], HOOK[6]],
];
// Giọng thật có thể đổi nhịp: giữ các mốc tăng dần (cách nhau ít nhất 0,05 s) để spline không gãy
for (let i = 1; i < KEYS.length; i++) if (KEYS[i][0] < KEYS[i - 1][0] + 0.05) KEYS[i][0] = KEYS[i - 1][0] + 0.05;

const base = makeCamera(KEYS, 34, 0.26);
export const distAt = base.distAt;

/* Khi cổ xoay (s7–s8) mạch bị uốn theo dáng đầu; cận cảnh chỗ rách thì máy quay đi theo chỗ rách đã dịch,
   càng xa (cảnh rộng) càng ít theo. Dịch cả máy quay và điểm nhìn cùng một vectơ nên hướng nhìn không đổi. */
const dich = new THREE.Vector3();
const shiftAt = (t: number) => {
  const pose = poseAt(t);
  if (Math.abs(pose.twist) + Math.abs(pose.tilt) < 1e-4) return dich.set(0, 0, 0);
  const g = 1 - THREE.MathUtils.smoothstep(base.distAt(t), 3, 12);
  return warp(TEAR, pose, dich).sub(TEAR).multiplyScalar(g);
};
export const cameraAt = (t: number) => {
  const c = base.cameraAt(t);
  c.eye.add(shiftAt(t));
  return c;
};
export const project = (t: number, p: THREE.Vector3) => base.project(t, p.clone().sub(shiftAt(t)));

/** Rung nhẹ ở tiếng "Rắc" (s1) và lúc xoay cổ mạnh (s7), tỉ lệ theo khoảng cách để cận cảnh không bị rung quá */
const shakeAt = (t: number) => {
  const a = t > T.rac ? Math.exp(-(t - T.rac) * 9) : 0;
  const b = t > T.xoay && t < T.xoay + 1.1 ? Math.sin(Math.PI * ((t - T.xoay) / 1.1)) * 0.6 : 0;
  const c = t > T.rach && t < T.rach + 0.5 ? Math.exp(-(t - T.rach) * 9) * 0.8 : 0;
  return a + b + c;
};
const sh = new THREE.Vector3();
/** Đặt camera three.js theo thời gian t */
export const configureCamera = (cam: THREE.PerspectiveCamera, t: number) => {
  const c = cameraAt(t);
  cam.position.copy(c.eye);
  cam.quaternion.copy(c.quat);
  const k = shakeAt(t);
  if (k > 0.001) {
    const d = distAt(t);
    sh.set(Math.sin(t * 91.7) + 0.6 * Math.sin(t * 57.3), Math.sin(t * 77.1 + 1) + 0.5 * Math.cos(t * 43.9), 0.3 * Math.sin(t * 61.3)).multiplyScalar(0.0045 * d * k);
    cam.position.add(sh);
  }
  if (cam.fov !== c.fov) {
    cam.fov = c.fov;
    cam.updateProjectionMatrix();
  }
  cam.updateMatrixWorld(true);
};
