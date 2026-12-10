/* Máy quay V019: quỹ đạo quanh một điểm ngắm (cm, hệ mô hình, gốc ở tâm nhãn cầu, hướng nhìn +y), nội suy Catmull-Rom qua các mốc nên không khựng lúc đổi cảnh.
   az = góc quay quanh trục dọc (0 = nhìn thẳng vào mặt cắt từ phía +z), el = góc nhìn từ trên xuống (nhìn vào mặt trước của mắt khi el lớn).
   sc = số điểm ảnh cho mỗi cm tại điểm ngắm (kích cỡ hình); (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra, để đặt mắt vào vùng an toàn
   Reels (y 250-1150) và chừa chỗ cho hộp tick bên trái. */
import * as THREE from 'three';
import {T, S, E} from './moc';

type Shot = [t: number, tx: number, ty: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

const SHOTS: Shot[] = [
  // s1: mở đầu, nhìn mặt trước con mắt hoàn chỉnh từ phía trên, xoay chậm
  [0, 0, 0.1, 260, -38, 52, 540, 880],
  [T.b1 - 0.4, 0, 0.1, 269, 8, 44, 560, 890],
  // s2: Bản 1, quả cầu kín (cầu trắng, nhìn chếch từ trên)
  [T.b1 + 0.6, 0, 0, 273, 26, 28, 672, 990],
  [T.b2 - 0.4, 0, 0, 280, 40, 22, 672, 990],
  // s3: Bản 2, cắt đôi, nhìn thẳng vào mặt cắt
  [T.b2 + 1.5, 0, 0, 262, 6, 0, 672, 980],
  [E(3) + 0.2, 0, 0.2, 271, -4, 0, 672, 970],
  // s4: Bản 3, mống mắt và đồng tử (gần hơn, ở nửa trước)
  [T.iris - 0.2, 0, 0.5, 276, -8, 0, 672, 940],
  [T.adjust, 0, 0.5, 281, 8, 2, 672, 940],
  [E(4) + 0.2, 0, 0.3, 272, 0, 0, 672, 950],
  // s5: Bản 4, thủy tinh thể
  [T.lens - 0.3, 0, 0.2, 271, 0, 0, 672, 960],
  [E(5) + 0.2, 0, -0.1, 262, 8, 0, 672, 980],
  // s6: dày lên, mỏng đi
  [S(6) + 0.3, 0, 0.4, 276, 0, 0, 672, 945],
  [E(6) + 0.2, 0, 0.1, 263, 0, 0, 672, 970],
  // s7: Bản 5, dịch trong
  [S(7) + 0.3, 0, -0.1, 257, -8, 0, 672, 980],
  [E(7) + 0.2, 0, -0.1, 257, 6, 0, 672, 980],
  // s8: Bản 6, võng mạc
  [S(8) + 0.3, 0, -0.3, 263, 0, 0, 672, 990],
  [E(8) + 0.2, 0, -0.3, 263, 8, 0, 672, 990],
  // s9: Bản 7, dây thần kinh thị giác: mắt lên cao, đoạn dây chạy xuống góc phải
  [S(9) + 0.3, 0, -0.3, 232, 0, 0, 705, 745],
  [E(9) + 0.2, 0, -0.3, 230, -6, 0, 705, 745],
  // s10: xong, mắt bình thường
  [S(10) + 0.4, 0, -0.3, 255, 0, 0, 672, 990],
  [E(10) + 0.2, 0, -0.3, 255, 4, 0, 672, 990],
  // s11: nhãn cầu dài ra
  [S(11) + 0.5, 0, -0.45, 262, 0, 0, 672, 900],
  [T.blur + 1.0, 0, -0.55, 252, 0, 0, 672, 890],
  [E(11) + 0.2, 0, -0.6, 223, 0, 0, 672, 1050],
  // s12–s14: thẻ số liệu ở phía trên nên mắt cận nhỏ lại và xuống thấp
  [S(12) + 0.6, 0, -0.55, 209, 0, 0, 672, 1170],
  [E(14) + 0.2, 0, -0.55, 214, 6, 2, 672, 1170],
  // s15
  [S(15) + 0.6, 0, -0.55, 224, -6, 0, 672, 1090],
  [E(15) + 0.1, 0, -0.55, 224, 0, 0, 672, 1090],
  // s16: kết, mắt hoàn chỉnh nhìn từ phía trên, xoay chậm
  [S(16) + 0.9, 0, 0.1, 260, -30, 50, 540, 880],
  [E(16) + 0.5, 0, 0.1, 269, 26, 46, 540, 890],
];

const catmull = (p0: number, p1: number, p2: number, p3: number, u: number) => {
  const u2 = u * u;
  const u3 = u2 * u;
  return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3);
};

/** Giá trị kênh ch (1 = tx, 2 = ty, 3 = sc, 4 = az, 5 = el, 6 = sx, 7 = sy) tại t */
const chan = (ch: 1 | 2 | 3 | 4 | 5 | 6 | 7, t: number) => {
  const v = (i: number) => SHOTS[Math.max(0, Math.min(SHOTS.length - 1, i))][ch];
  if (t <= SHOTS[0][0]) return v(0);
  for (let i = 0; i < SHOTS.length - 1; i++) {
    const a = SHOTS[i][0];
    const b = SHOTS[i + 1][0];
    if (t < b) return catmull(v(i - 1), v(i), v(i + 1), v(i + 2), (t - a) / Math.max(1e-6, b - a));
  }
  return v(SHOTS.length - 1);
};

export const cameraAt = (t: number) => {
  const d = K / chan(3, t);
  const az = (chan(4, t) * Math.PI) / 180;
  const el = (chan(5, t) * Math.PI) / 180;
  const tgt = new THREE.Vector3(chan(1, t), chan(2, t), 0);
  const eye = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(tgt);
  return {eye, target: tgt, fov: FOV, sx: chan(6, t), sy: chan(7, t)};
};

export const configureCamera = (cam: THREE.PerspectiveCamera, t: number) => {
  const c = cameraAt(t);
  cam.position.copy(c.eye);
  cam.up.set(0, 1, 0);
  cam.lookAt(c.target);
  cam.fov = c.fov;
  cam.aspect = 1080 / 1920;
  cam.near = 0.5;
  cam.far = 200;
  // dịch khung để điểm ngắm hiện ra ở (sx, sy) thay vì giữa khung
  cam.setViewOffset(1080, 1920, 540 - c.sx, 960 - c.sy, 1080, 1920);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
};

/** Máy quay dùng để chiếu điểm 3D lên khung 1080x1920 (cho nhãn và đường chỉ ở lớp phủ 2D) */
const projCam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.5, 200);
export const project = (t: number, p: THREE.Vector3) => {
  configureCamera(projCam, t);
  const v = p.clone().project(projCam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (1 - (v.y * 0.5 + 0.5)) * 1920};
};
/** Số điểm ảnh trên mỗi cm tại điểm ngắm lúc t */
export const scaleAt = (t: number) => chan(3, t);
