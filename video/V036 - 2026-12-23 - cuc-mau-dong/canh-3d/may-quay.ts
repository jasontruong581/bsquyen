/* Máy quay của V036: mỗi thế giới 3D (bàn tay, não, lòng mạch, ghế máy bay, cẳng chân, tim, sơ đồ cơ thể, lưới não, người đi bộ) có một đường quay Hermite riêng
   theo mốc lời đọc; chuyển thế giới là cắt cảnh (có lớp lóe che chỗ nối). Khung đầu và khung cuối cùng một góc nhìn bàn tay để video lặp tròn.
   Mỗi mốc: [t, phương vị, góc nâng, khoảng cách, x, y, z điểm nhìn]. */
import * as THREE from 'three';
import {makeCamera, type CamKey} from '../../src/common/camera-hermite';
import {S, E, T, timeline, CUTS} from './moc';
import {CUT_WORLD as C} from './tay';
import {VO} from './mach';
import {clotPoint} from './te-bao';
import {LUOI_X} from './nao';

const TOTAL = timeline.total;
const HOOK: CamKey = [0, 8, 4, 60, -1.0, 4.4, 0];

/** Điểm giữa mảnh vỡ ở thời điểm t (máy quay đi theo mảnh trôi) */
const piece = (t: number): [number, number, number] => {
  const p = clotPoint(VO, t, 0.5, 0.65, 0, true);
  return [p.x, p.y, p.z];
};
const pk = (t: number, az: number, el: number, d: number): CamKey => [t, az, el, d, ...piece(t)];

const SEGS: {from: number; keys: CamKey[]}[] = [
  // s1: bàn tay có vết đứt, đẩy vào giọt máu rồi lùi ra
  {from: 0, keys: [HOOK, [1.0, 5, 5, 38, 2.0, 6.2, 0.3], [1.8, 0, 6, 15, C.x, C.y, C.z], [T.cam + 1.0, 0, 6, 13.5, C.x, C.y, C.z], [T.cuc1 + 0.1, 6, 6, 15, C.x, C.y, C.z], [6.0, 4, 5, 30, 2.0, 6.5, 0.4], [T.dotQuy - 0.05, 6, 4, 40, 1.8, 5.5, 0]]},
  // lóe sang não
  {from: T.dotQuy - 0.04, keys: [[T.dotQuy - 0.04, 0, 8, 46, 0, 0, 0], [S(2) - 0.12, 0, 8, 40, 0, 0, 0]]},
  // s2: chui vào vết đứt
  {from: S(2) - 0.12, keys: [[S(2) - 0.12, 0, 5, 19, C.x, C.y, C.z], [S(2) + 0.5, 0, 6, 10.5, C.x, C.y, C.z], [T.vet, 0, 7, 6, C.x, C.y, C.z], [10.2, 0, 8, 3.6, C.x, C.y, C.z], [11.2, 0, 9, 2.0, C.x, C.y, C.z], [S(3), 0, 10, 1.0, C.x, C.y, C.z]]},
  // s3-s6: nhìn mặt trong thành mạch bị rách từ phía trước, quay nhẹ hai bên
  {from: S(3), keys: [[S(3), 0, 10, 19, 0, 0.2, -0.8], [T.mach3, 0, 12, 17, 0, 0.1, -1.0], [T.co + 0.3, 0, 12, 15.5, 0, 0, -1.0], [S(4), 0, 12, 16, 0, 0, -1.0], [T.dinh, -6, 11, 14.5, 0, 0, -1.1], [T.nut, 6, 11, 13.5, 0, 0, -1.1], [S(5), 8, 12, 13, 0, 0, -1.1], [T.hong, -4, 12, 12.5, 0, 0, -1.1], [T.the, 0, 10, 13, 0, 0, -1.0], [S(6), 0, 11, 15, 0, 0, -1.0], [T.tan, 0, 12, 16, 0, 0, -0.8], [S(7) - 0.1, 0, 10, 19, 0, 0, -0.5]]},
  // s7: cục máu giữa lòng mạch lành
  {from: S(7), keys: [[S(7), 0, 8, 17, 0.2, -0.9, 0], [T.trong7, 10, 9, 14, 0.2, -1.0, 0], [E(7) + 0.2, 0, 10, 15.5, 0.2, -1.0, 0], [S(8) - 0.1, 0, 10, 16, 0.2, -1.0, 0]]},
  // s8: mảng bám nứt
  {from: S(8), keys: [[S(8), -28, 16, 20, 0, 0, -1.2], [T.nut8 - 0.4, -22, 14, 13.5, 0, 0, -1.3], [T.tieu8, -12, 12, 13, 0, 0, -1.3], [T.cuc8, 14, 12, 13, 0, 0, -1.3], [E(8) + 0.2, 22, 14, 15, 0, 0, -1.2], [S(9) - 0.1, 22, 14, 15.5, 0, 0, -1.2]]},
  // s9: ghế máy bay, rồi cẳng chân
  {from: S(9), keys: [[S(9), 0, 5, 60, 2.0, 7.5, 0], [T.mau9 - 0.1, 6, 5, 52, 2.2, 7.4, 0]]},
  {from: T.mau9 - 0.05, keys: [[T.mau9 - 0.05, 8, 0, 56, 0, 0, 0], [T.tinh, 6, 0, 52, 0, 0, 0], [T.cham, 0, 0, 40, 0, -0.8, 0], [T.cham + 0.8, 0, 0, 12, 0, -1.4, 0], [E(9) + 0.1, 0, 0, 9.5, 0, -1.5, 0], [S(10) - 0.1, 0, 0, 9, 0, -1.5, 0]]},
  // s10: tim đập không đều, vào tiểu nhĩ trái
  {from: S(10), keys: [[S(10), 12, 6, 74, 0, 1.5, 0], [T.tim + 0.6, 6, 7, 70, 0.5, 2.0, 0], [T.u - 0.2, -4, 8, 24, 2.2, 3.0, 0], [T.u + 0.8, -6, 10, 11, 2.9, 3.4, 0.1], [T.tao + 0.5, -4, 12, 9.5, 2.8, 3.8, 0.1], [S(11) - 0.1, -4, 12, 9.2, 2.8, 3.8, 0.1]]},
  // s11: mảnh cục máu vỡ ra, rồi sơ đồ cơ thể
  {from: S(11), keys: [[S(11), 0, 8, 14, -0.2, -1.7, 0], [T.vo, 0, 8, 12, -0.3, -1.4, 0], pk(T.vo + 0.8, 0, 8, 12.5), pk(T.troi + 0.6, 0, 8, 13), pk(T.phoi - 0.45, 0, 8, 13.5)]},
  {from: T.phoi - 0.5, keys: [[T.phoi - 0.5, 0, 4, 125, 0, 11, 0], [T.phoi, -10, 6, 85, -5.5, 4.5, 0], [T.phoi + 1.5, -8, 6, 82, -6, 3.5, 0], [T.dong11, 6, 5, 80, 1.5, 1.5, 1.5], [T.dong11 + 1.5, 5, 5, 80, 1.5, 1.0, 1.5], [T.nao, 0, 5, 80, 1.5, 16, 0.5], [T.nao + 0.8, 0, 6, 70, 2, 20, 1], [S(12) - 0.05, 0, 6, 70, 2, 21, 1]]},
  // s12: lưới mười bộ não nhìn nghiêng
  {from: S(12), keys: [[S(12), 0, 3, 300, 1.5, 3.0, 0], [S(13) - 0.1, 0, 3, 292, 1.5, 3.0, 0]]},
  // s13: người ngồi, đứng dậy đi, ngồi co duỗi chân
  {from: S(13), keys: [[S(13), 0, 3, 60, 1.5, 7.5, 0], [T.dung, 0, 3, 58, 1.2, 7.5, 0], [T.co13 - 0.3, 0, 3, 40, 2.8, 4.0, 0], [T.giu13, 0, 3, 50, 1.2, 6.0, 0], [S(14) - 0.1, 0, 3, 56, 1.0, 7.5, 0]]},
  // s14: nền hồng cầu trôi
  {from: S(14), keys: [[S(14), 0, 0, 62, 0, 0, 0], [S(15) - 0.1, 8, 3, 58, 0, 0, 0]]},
  // s15: bàn tay lành, quầng sáng người hùng, rồi lùi về đúng khung mở đầu
  {from: S(15), keys: [[S(15), 0, 6, 13, C.x, C.y, C.z], [T.hung, 5, 6, 12.5, C.x, C.y, C.z], [T.sai15, 4, 5, 26, 2.2, 6.8, 0.3], [E(15) - 0.3, 7, 4, 40, 1.8, 5.5, 0.0], [TOTAL, HOOK[1], HOOK[2], HOOK[3], HOOK[4], HOOK[5], HOOK[6]]]},
];
void CUTS;
void E;

// Mỗi đoạn tăng dần (cách nhau ít nhất 0,05 s) để spline không gãy khi giọng thật đổi nhịp
for (const s of SEGS) for (let i = 1; i < s.keys.length; i++) if (s.keys[i][0] < s.keys[i - 1][0] + 0.05) s.keys[i][0] = s.keys[i - 1][0] + 0.05;
const CAMS = SEGS.map((s) => makeCamera(s.keys, 34, 0.26));
const pick = (t: number) => {
  let k = 0;
  SEGS.forEach((s, i) => {
    if (t >= s.from) k = i;
  });
  return CAMS[k];
};

export const distAt = (t: number) => pick(t).distAt(t);
export const cameraAt = (t: number) => pick(t).cameraAt(t);
export const project = (t: number, p: THREE.Vector3) => pick(t).project(t, p);
void LUOI_X;

const sh = new THREE.Vector3();
/** Rung nhẹ lúc cú "lóe" não và khi mảnh cục máu vỡ ra */
const shakeAt = (t: number) => {
  const a = t > T.dotQuy - 0.04 && t < T.dotQuy + 0.5 ? Math.sin(Math.PI * ((t - T.dotQuy + 0.04) / 0.54)) * 0.8 : 0;
  const b = t > T.vo && t < T.vo + 0.5 ? Math.exp(-(t - T.vo) * 7) * 0.8 : 0;
  return a + b;
};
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
