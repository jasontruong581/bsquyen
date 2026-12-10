/* Máy quay V020: quỹ đạo quanh một điểm ngắm (toạ độ thế giới; các mốc dưới đây viết theo hệ mô hình rồi đổi sang thế giới bằng L(...)), nội suy Hermite đơn điệu
   (không vọt quá mốc, không khựng lúc đổi cảnh). az = góc quay quanh trục dọc, el = góc nhìn từ trên xuống.
   sc = số điểm ảnh cho mỗi cm tại điểm ngắm; (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra, để chừa chỗ cho hộp tick bên trái và phụ đề y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';
import {CAMERA_PIVOT, STAGE, STAGE_WINDOWS, toWorld, yawAt} from './trang-thai';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

const L = (x: number, y: number, z = 0): [number, number, number] => {
  const v = toWorld(x, y, z);
  return [v.x, v.y, v.z];
};
const ST: [number, number, number] = [STAGE.x + 0.5, STAGE.y + 0.1, STAGE.z];
const sh = (t: number, p: [number, number, number], sc: number, az: number, el: number, sx: number, sy: number): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];

const [A1, A2] = STAGE_WINDOWS;
const SHOTS: Shot[] = [
  // s1: cả chiếc tai đã lắp, nhìn từ phía trước, xoay chậm, phủ gần hết chiều cao khung
  sh(0, L(6.6, -0.2), 86, -48, 26, 600, 990),
  sh(T.b1 - 0.7, L(6.6, -0.2), 88, -12, 26, 590, 990),
  // s2: Bản 1, vành tai và ống tai
  sh(T.b1 + 0.9, L(1.9, -0.3), 140, -22, 20, 600, 960),
  sh(E(2) + 0.2, L(2.3, -0.3), 150, -14, 18, 600, 960),
  // s3: Bản 2, màng nhĩ (phóng to cuối ống tai)
  sh(T.b2 + 0.9, L(3.2, -0.3), 400, -12, 14, 600, 960),
  sh(E(3) + 0.2, L(3.6, -0.3), 440, -4, 12, 600, 960),
  // s4: Bản 3, ba xương nhỏ
  sh(T.b3 + 0.9, L(4.0, 0.0), 540, -6, 12, 600, 960),
  sh(E(4) + 0.2, L(4.3, 0.0), 570, 4, 12, 600, 960),
  // s5: Bản 4, ốc tai
  sh(T.b4 + 0.9, L(5.6, -0.15, 0.2), 470, -6, 16, 600, 960),
  sh(A1[0] - 0.1, L(5.95, -0.2, 0.3), 500, 6, 20, 600, 960),
  // s6: Bản 5, bay vào mô hình phóng to tế bào lông rồi về
  sh(A1[0] + 0.9, ST, 225, -16, 26, 640, 900),
  sh(A1[1] - 1.5, ST, 235, 10, 30, 640, 900),
  sh(A1[1] - 0.55, ST, 238, 12, 30, 640, 900),
  // s7: Bản 6, ống bán khuyên
  sh(A1[1] - 0.1, L(5.7, 0.4), 330, -14, 22, 600, 960),
  sh(T.loops - 0.2, L(5.45, 0.8), 350, -12, 22, 600, 960),
  sh(E(7) + 0.2, L(5.5, 0.7), 365, 10, 22, 600, 960),
  // s8: Bản 7, dây thần kinh tới não
  sh(T.b7 + 0.6, L(8.0, -0.4), 260, -10, 16, 600, 960),
  sh(T.brain, L(9.4, 0.4), 190, 0, 16, 600, 960),
  sh(E(8) + 0.2, L(10.6, 0.9), 170, 6, 18, 600, 960),
  // s9: xong, cả chiếc tai nhìn từ xa
  sh(S(9) + 0.9, L(6.6, -0.2), 76, -14, 26, 590, 1060),
  sh(E(9) + 0.2, L(6.6, -0.2), 75, 14, 26, 590, 1060),
  // s10: tế bào lông và âm thanh quá lớn
  sh(A2[0] + 0.9, ST, 225, -10, 24, 640, 900),
  sh(S(11) - 0.25, ST, 235, 8, 28, 640, 900),
  // s11 - s15: cả chiếc tai nằm dưới thẻ chữ (thẻ cao tới y~620)
  sh(S(11) + 0.2, L(6.6, -0.2), 60, -10, 26, 560, 1130),
  sh(E(15), L(6.6, -0.2), 60, 12, 26, 560, 1130),
  // s16: kết
  sh(S(16) + 0.9, L(6.6, -0.2), 80, -30, 28, 590, 1040),
  sh(E(16) + 0.5, L(6.6, -0.2), 82, 24, 28, 590, 1040),
];

/** Hermite đơn điệu (Fritsch-Carlson) qua các mốc (t, v): trơn, không vọt quá giá trị mốc */
const interp = (ts: number[], vs: number[], t: number) => {
  const n = ts.length;
  if (t <= ts[0]) return vs[0];
  if (t >= ts[n - 1]) return vs[n - 1];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) d.push((vs[i + 1] - vs[i]) / Math.max(1e-6, ts[i + 1] - ts[i]));
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        m[i] = (3 * a * d[i]) / h;
        m[i + 1] = (3 * b * d[i]) / h;
      }
    }
  }
  let i = 0;
  while (t >= ts[i + 1]) i++;
  const h = ts[i + 1] - ts[i];
  const u = (t - ts[i]) / h;
  const u2 = u * u;
  const u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * vs[i] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * vs[i + 1] + (u3 - u2) * h * m[i + 1];
};

const TS = SHOTS.map((s) => s[0]);
const CH = [1, 2, 3, 4, 5, 6, 7, 8].map((c) => SHOTS.map((s) => s[c]));
const chan = (c: number, t: number) => interp(TS, CH[c - 1], t);

export const cameraAt = (t: number) => {
  const d = K / chan(4, t);
  const az = (chan(5, t) * Math.PI) / 180;
  const el = (chan(6, t) * Math.PI) / 180;
  const tgt = new THREE.Vector3(chan(1, t), chan(2, t), chan(3, t));
  const eye = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(tgt);
  return {eye, target: tgt, fov: FOV, sx: chan(7, t), sy: chan(8, t)};
};

export const configureCamera = (cam: THREE.PerspectiveCamera, t: number) => {
  const c = cameraAt(t);
  cam.position.copy(c.eye);
  cam.up.set(0, 1, 0);
  cam.lookAt(c.target);
  cam.fov = c.fov;
  cam.aspect = 1080 / 1920;
  cam.near = 0.5;
  cam.far = 400;
  // dịch khung để điểm ngắm hiện ra ở (sx, sy) thay vì giữa khung
  cam.setViewOffset(1080, 1920, 540 - c.sx, 960 - c.sy, 1080, 1920);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
};

/** Điểm trong hệ mô hình -> hệ thế giới tại thời điểm t (có tính góc xoay đầu ở Bản 6) */
export const modelToWorld = (t: number, v: THREE.Vector3) => toWorld(v.x, v.y, v.z).sub(CAMERA_PIVOT).applyAxisAngle(new THREE.Vector3(0, 1, 0), yawAt(t)).add(CAMERA_PIVOT);

/** Máy quay dùng để chiếu điểm 3D lên khung 1080x1920 (cho nhãn và đường chỉ ở lớp phủ 2D) */
const projCam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.5, 400);
export const project = (t: number, p: THREE.Vector3) => {
  configureCamera(projCam, t);
  const v = p.clone().project(projCam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (1 - (v.y * 0.5 + 0.5)) * 1920};
};
/** Số điểm ảnh trên mỗi cm tại điểm ngắm lúc t */
export const scaleAt = (t: number) => chan(4, t);















