/* Máy quay V018: quỹ đạo quanh một điểm ngắm (cm, hệ mô hình), nội suy Catmull-Rom qua các mốc nên không khựng lúc đổi cảnh.
   az = góc quay quanh trục dọc (0 = nhìn nghiêng từ phía trái cơ thể, mặt trước hướng sang phải khung; +90 = nhìn thẳng từ phía trước),
   el = góc nhìn lên/xuống. Khung được dịch để vật chính nằm trong vùng an toàn Reels (y 250-1150) và chừa chỗ cho hộp tick bên trái. */
import * as THREE from 'three';
import {T, S, E} from './moc';
import {yOf} from './trang-thai';

type Shot = [t: number, ty: number | string, d: number, az: number, el: number, tx?: number];

const SHOTS: Shot[] = [
  [0, -30, 760, -32, 6],
  [3.0, -8, 600, -16, 3],
  [S(2) - 0.2, 0, 360, 0, 0],
  [S(2) + 2.5, 0, 350, 6, 0],
  [E(2) + 0.2, 0, 345, 10, 2],
  // s3: 24 khúc, ba vùng (chồng đốt đang ép sát nên thấp hơn 40 cm)
  [T.cut + 0.2, 'T6', 200, -4, 0],
  [T.n7 - 0.5, 'C4', 120, -14, 2],
  [T.n12 - 0.5, 'T6', 170, -8, 0],
  [T.n5 - 0.5, 'L3', 110, -4, 0],
  [E(3) + 0.2, 'T6', 200, 0, 0],
  // s4: cúi, xoay, cọ
  [T.flex + 0.6, 'T6', 215, 0, 0],
  [T.rotate + 0.6, 'T6', 215, 25, 6],
  [T.rubBone + 0.3, 'L3', 70, 12, 4],
  [E(4) + 0.2, 'T6', 210, 8, 2],
  // s5: đĩa đệm chèn vào (chồng đốt dài ra), rồi phóng to đĩa cắt ngang
  [T.addDisc + 0.2, 'T6', 230, 10, 2],
  [T.addDisc + 1.6, 0, 345, 10, 2],
  [T.disc - 0.2, 'L2', 110, 14, 4],
  [T.outer - 0.5, 'L3L4', 72, 22, 8],
  [T.outer + 0.5, 'L3L4', 84, 28, 26],
  [E(5) + 0.2, 'L3L4', 84, 38, 30],
  // s6: dày mỏng
  [S(6) + 0.2, 'T12', 300, 10, 2],
  [T.lumbarThick - 0.2, 'L3', 190, 6, 2],
  [T.neckThin - 0.4, 'C4', 150, 8, 2],
  [E(6) + 0.2, 0, 345, 0, 0],
  // s7: nền
  [T.b4 + 0.4, 'L4', 190, 10, 2],
  [T.sacrum + 0.2, 'S', 80, 42, 8],
  [T.coccyx + 0.1, 'S', 64, 46, 8],
  [T.onBase + 0.4, -6, 380, 4, 4],
  // s8: cứng, rồi uốn thành chữ S
  [T.stiff, 0, 350, 0, 0],
  [T.curve, 0, 350, 0, 0],
  [T.letterS + 0.6, 0, 350, 0, 0],
  [E(8) + 0.2, 4, 335, 6, 0],
  // s9: dây chằng
  [T.b6, 6, 330, 36, 3],
  [T.back - 0.5, 4, 300, 12, 2],
  [E(9) + 0.2, 4, 300, 8, 2],
  // s10: cơ
  [T.muscles - 0.3, 6, 340, -110, 4],
  [T.abs - 0.2, 4, 340, 40, 4],
  [T.keepCurve + 0.3, 2, 330, 4, 2],
  [E(10) + 0.2, 4, 330, 0, 0],
  // s11: ống sống, tủy
  [T.b7 + 0.3, 0, 350, 0, 0],
  [T.cord + 0.3, 12, 280, 18, 2],
  [T.endL1 - 0.6, 'L1', 200, 22, 2],
  [T.endL1 + 0.6, 'L1', 110, 18, 3],
  [E(11) + 0.2, 'L1', 130, 14, 3],
  // s12: 31 cặp
  [T.n31 - 0.4, 22, 220, 52, 4],
  [T.gap, 6, 250, 48, 3],
  [T.body - 0.2, -8, 270, 40, 2],
  [E(12) + 0.3, 0, 340, 22, 2],
  // s13: xong
  [T.done + 0.2, -22, 560, 16, 4],
  [E(13) + 0.2, -30, 600, 40, 5],
  // s14: số liệu
  [S(14) + 0.3, -22, 380, -22, 4],
  [E(14) + 0.2, -16, 280, -30, 3],
  // s15: ngồi
  [S(15) + 0.2, 0, 340, 4, 0],
  [T.standUp, 0, 340, 0, 0],
  [E(15) + 0.2, 0, 340, 10, 2],
  // s16, s17
  [S(16) + 0.2, 0, 350, 20, 2],
  [E(16) + 0.2, -10, 420, 30, 3],
  [E(17), -26, 560, 36, 5],
];

/** Giải các mốc dùng tên mảnh (vd 'L3') thành độ cao y tại đúng thời điểm của mốc */
const RES: number[][] = SHOTS.map((s) => [s[0], typeof s[1] === 'string' ? yOf(s[1], s[0]) : s[1], s[2], s[3], s[4], s[5] ?? 0]);

const catmull = (p0: number, p1: number, p2: number, p3: number, u: number) => {
  const u2 = u * u;
  const u3 = u2 * u;
  return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3);
};

/** Giá trị kênh ch (1 = ty, 2 = d, 3 = az, 4 = el, 5 = tx) tại t */
const chan = (ch: 1 | 2 | 3 | 4 | 5, t: number) => {
  const v = (i: number) => RES[Math.max(0, Math.min(RES.length - 1, i))][ch];
  if (t <= RES[0][0]) return v(0);
  for (let i = 0; i < RES.length - 1; i++) {
    const a = RES[i][0];
    const b = RES[i + 1][0];
    if (t < b) {
      const u = (t - a) / Math.max(1e-6, b - a);
      return catmull(v(i - 1), v(i), v(i + 1), v(i + 2), u);
    }
  }
  return v(RES.length - 1);
};

export const FOV = 30;
/** Dịch khung: đưa điểm ngắm lên y = 700 (vùng an toàn) và sang phải 70px (chừa hộp tick bên trái) */
export const VIEW_SHIFT = {x: -90, y: 260};

export const cameraAt = (t: number) => {
  const d = chan(2, t);
  const az = (chan(3, t) * Math.PI) / 180;
  const el = (chan(4, t) * Math.PI) / 180;
  const tgt = new THREE.Vector3(chan(5, t), chan(1, t), 0);
  const eye = new THREE.Vector3(-Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).multiplyScalar(d).add(tgt);
  return {eye, target: tgt, fov: FOV};
};

export const configureCamera = (cam: THREE.PerspectiveCamera, t: number) => {
  const c = cameraAt(t);
  cam.position.copy(c.eye);
  cam.up.set(0, 1, 0);
  cam.lookAt(c.target);
  cam.fov = c.fov;
  cam.aspect = 1080 / 1920;
  cam.near = 1;
  cam.far = 3000;
  cam.setViewOffset(1080, 1920, VIEW_SHIFT.x, VIEW_SHIFT.y, 1080, 1920);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
};

/** Máy quay dùng để chiếu điểm 3D lên khung 1080x1920 (cho nhãn và đường chỉ ở lớp phủ 2D) */
const projCam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 1, 3000);
export const project = (t: number, p: THREE.Vector3) => {
  configureCamera(projCam, t);
  const v = p.clone().project(projCam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (1 - (v.y * 0.5 + 0.5)) * 1920};
};
