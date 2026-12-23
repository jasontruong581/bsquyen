/* Máy quay một mạch của V039 (khuôn "bên trong cơ thể"): bay liên tục qua cùng một cơ thể, không cắt cảnh, bám theo viên thuốc.
   Phương vị 0° = máy ở phía trước người nhìn vào; mốc: [t, phương vị, góc nâng, khoảng cách, x, y, z điểm nhìn].
   Mở đầu và kết thúc cùng một khung (đầu và vai nhìn từ phía trước, viên thuốc trước miệng) để video lặp tròn. */
import * as THREE from 'three';
import {makeCamera, type CamKey} from '../../src/common/camera-hermite';
import {S, E, T, timeline} from './moc';
import {HERO, ROUTE_A, sA, tissueToWorld} from './giai-phau';

const HOOK: CamKey = [0, 14, 5, 96, 0, 79, 6];
const tp = tissueToWorld(HERO.p);

/* Điểm nhìn bám theo viên thuốc ở vài mốc: lấy đúng vị trí trên đường A lúc t */
const pill = new THREE.Vector3();
const follow = (t: number, az: number, el: number, d: number, dy = 0): CamKey => {
  ROUTE_A.pos(sA(t), pill);
  return [t, az, el, d, pill.x, pill.y + dy, pill.z];
};

const KEYS: CamKey[] = [
  HOOK,
  [T.nuot + 0.9, 16, 5, 88, 0, 80, 7],
  [T.uc + 0.3, 12, 6, 44, 0, 84, 4],
  // s1 cuối - s2: chui vào cổ rồi trôi xuống thực quản
  follow(T.di + 0.2, 8, 6, 20),
  follow(T.thu + 0.2, 2, 8, 12),
  follow(T.theo + 0.3, -6, 8, 11),
  follow(E(2) + 0.1, -14, 10, 11),
  // s3: dạ dày, viên thuốc tan
  [S(3) + 0.35, -22, 12, 15, 4.2, 40.5, 1.6],
  [T.tan + 0.2, -10, 14, 13, 4.6, 37, 1.8],
  [T.hoa + 0.2, 8, 16, 14, 3.2, 35.5, 2.0],
  [E(3) + 0.2, 26, 16, 12, -1.5, 33, 2.0],
  // s4: ruột non, chui vào lòng ruột, thấm qua nếp nhung
  [T.ruot + 0.2, 20, 16, 17, -7, 29, 1.4],
  [T.dien - 0.2, 40, 14, 9, -8, 25, 1.0],
  [T.dien + 0.5, 82, 8, 2.1, 1.8, 23, 1.0],
  [T.tham, 92, 7, 1.6, 0.4, 22.8, 0.8],
  [E(4), 100, 10, 3.2, 0.4, 21.6, -0.3],
  // s5: lùi ra, theo tĩnh mạch cửa lên gan
  [S(5) + 0.5, 22, 12, 22, 0, 20, -1.0],
  [T.tinh - 0.3, 14, 14, 17, -0.2, 25, -1.5],
  [T.tinh + 0.6, 10, 16, 15, -3.2, 32, -0.5],
  [T.ghe + 0.3, 0, 14, 15, -7.5, 38.5, 0.8],
  // s6: trong gan, rồi lên tim, ra khắp cơ thể
  [T.gan6 + 0.4, -10, 12, 17, -9.5, 40.5, 2.0],
  [T.xu, -22, 13, 15.5, -10, 41.2, 2.4],
  [T.con + 0.2, -8, 12, 22, -5, 45, -0.5],
  [T.dong + 0.4, 6, 10, 34, 0, 50, -1],
  [T.khap + 0.5, 14, 8, 78, 5, 52, 0],
  // s7: bay theo mạch tới vai, vào mô sưng đau
  [T.theoMau + 0.85, 18, 9, 24, 14, 62, 1.0],
  [T.sung - 0.05, 20, 12, 8, 21.5, 59.5, 3.0],
  [T.sung + 0.5, 22, 14, 8.5, tp.x, tp.y, tp.z],
  [T.pg - 0.2, 28, 14, 6.0, tp.x, tp.y, tp.z],
  [T.chat + 0.3, 36, 12, 5.0, tp.x, tp.y + 0.1, tp.z],
  // s8: thuốc kháng viêm bay tới các chốt, tín hiệu dừng, cận cảnh rồi quay quanh sang phía bên kia
  [S(8) + 0.5, 30, 12, 4.8, tp.x, tp.y, tp.z],
  [T.ibu + 0.9, 8, 10, 5.0, tp.x, tp.y, tp.z],
  [T.it, 0, 10, 6.2, tp.x, tp.y - 0.2, tp.z],
  [T.diu + 0.2, 18, 12, 7.0, tp.x, tp.y - 0.3, tp.z],
  // s9: paracetamol, màn sương và dấu hỏi, lùi chậm
  [T.para + 0.3, 30, 14, 7.5, tp.x, tp.y, tp.z],
  [T.chua9, 12, 18, 6.5, tp.x, tp.y, tp.z],
  [T.nhung, -4, 16, 6.8, tp.x, tp.y, tp.z],
  [E(9) + 0.1, 4, 15, 8.2, tp.x, tp.y, tp.z],  // s10: lùi ra, gan biến đổi, thận lọc ra nước tiểu
  [T.don - 0.2, 16, 10, 36, 8, 55, 2],
  [T.gan10 - 0.2, -2, 12, 30, -4, 44, 1],
  [T.than10 - 0.3, 6, 10, 28, 2, 42, 0],
  [T.than10 + 0.9, 12, 14, 12, 6.6, 33.5, -4.0],
  [E(10) + 0.2, 10, 10, 24, 5, 22, -3],
  // s11: gan tăng ca
  [S(11) + 0.4, -12, 12, 25, -7, 41, 2.5],
  [T.ton, -22, 13, 20, -9, 41, 2.5],
  [T.van + 0.5, -14, 12, 22, -8, 41, 2.5],
  // s12: hai dòng thuốc cùng dồn vào gan
  [T.meo + 0.3, -3, 11, 32, -4, 40, 1.5],
  [T.hai, 4, 12, 34, -3, 38, 1.5],
  [E(12), 8, 12, 30, -3, 38, 1.5],
  // s13: dạ dày (loét), rồi thận
  [S(13) + 0.3, 16, 18, 30, 4.5, 38, 1.8],
  [T.loet + 0.5, 6, 16, 22, 6, 37.5, 1.8],
  [T.than13 - 0.3, 14, 14, 28, 7, 36, -2],
  [T.than13 + 0.5, 10, 12, 22, 6.8, 34, -4.2],
  [T.nguy + 0.1, 8, 10, 40, 3, 38, 0],
  // s14: toàn cảnh ấm, các cơ quan khoẻ
  [S(14) + 0.5, 4, 9, 80, 0, 46, 0],
  [T.hop, -2, 8, 84, 0, 48, 0],
  // s15: lùi lên khung mở đầu
  [T.lan, 6, 7, 80, 0, 62, 3],
  [T.follow - 0.3, 12, 6, 68, 0, 84, 6],
  [timeline.total, HOOK[1], HOOK[2], HOOK[3], HOOK[4], HOOK[5], HOOK[6]],
];
// Giọng thật có thể đổi nhịp: giữ các mốc tăng dần (cách nhau ít nhất 0,05 s) để spline không gãy
for (let i = 1; i < KEYS.length; i++) if (KEYS[i][0] < KEYS[i - 1][0] + 0.05) KEYS[i][0] = KEYS[i - 1][0] + 0.05;

const base = makeCamera(KEYS, 34, 0.26);
export const distAt = base.distAt;
export const cameraAt = base.cameraAt;
export const project = base.project;

/** Rung nhẹ ở tiếng "Ực" (s1) và khi gan tăng ca (s11); tỉ lệ theo khoảng cách để cận cảnh không bị rung quá */
const shakeAt = (t: number) => {
  const a = t > T.uc ? Math.exp(-(t - T.uc) * 7) : 0;
  const b = t > T.tang && t < T.ton + 1.2 ? 0.25 * Math.sin(Math.PI * Math.min(1, (t - T.tang) / (T.ton + 1.2 - T.tang))) : 0;
  return a + b;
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
