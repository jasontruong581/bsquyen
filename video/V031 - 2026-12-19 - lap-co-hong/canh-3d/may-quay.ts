/* Máy quay V031: quỹ đạo quanh một điểm ngắm (toạ độ thế giới = toạ độ file .glb, cm), nội suy Hermite đơn điệu (không vọt quá mốc, không khựng lúc đổi cảnh).
   az = góc quay quanh trục dọc (90 = nhìn từ bên trái người, mặt cắt dọc giữa), el = góc nhìn từ trên xuống. sc = số điểm ảnh cho mỗi cm tại điểm ngắm (nội suy theo logarit để phóng to đều tay);
   (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra: hộp tick và nhãn ở cột phải (x >= 640), chủ thể lệch trái; phụ đề ở y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

type P3 = [number, number, number];
const sh = (t: number, p: P3, sc: number, az: number, el: number, sx: number, sy: number): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];
const HOOK: P3 = [-0.5, -1.0, 0.5];
const MOUTH: P3 = [-0.3, 6.0, 3.0];
const PHAR: P3 = [-0.3, 3.5, 0.0];
const EPI: P3 = [-0.1, 2.2, 0.4];
const LARYNX: P3 = [-0.1, 0.9, 0.3];
const NECK: P3 = [-0.1, -4.0, -0.6];
const TRACH: P3 = [-0.1, -6.5, -0.8];
const AIRWAY: P3 = [-0.2, -1.0, -0.5];

const SHOTS: Shot[] = [
  // s1: cả cổ họng đã lắp, xoay chậm
  sh(0, HOOK, 29, 55, 6, 390, 800),
  sh(T.b1 - 0.6, HOOK, 31, 108, 6, 390, 800),
  // s2: Bản 1, miệng và lưỡi
  sh(T.b1 + 0.9, MOUTH, 66, 84, 4, 370, 860),
  sh(T.push, MOUTH, 68, 90, 4, 370, 860),
  sh(E(2) + 0.1, MOUTH, 66, 96, 4, 370, 860),
  // s3: Bản 2, họng
  sh(S(3) + 1.0, PHAR, 62, 92, 4, 370, 870),
  sh(E(3) + 0.1, PHAR, 64, 98, 4, 370, 870),
  // s4: Bản 3, nắp thanh quản
  sh(S(4) + 1.0, EPI, 92, 78, 8, 380, 880),
  sh(T.flip, EPI, 96, 84, 8, 380, 880),
  sh(E(4) + 0.1, EPI, 94, 92, 8, 380, 880),
  // s5: Bản 4, thanh quản và dây thanh (nhìn lệch từ trên xuống), rồi lùi ra thấy khí quản và thực quản
  sh(S(5) + 0.9, LARYNX, 150, 62, 16, 380, 890),
  sh(T.above - 0.3, LARYNX, 150, 70, 14, 380, 890),
  sh(T.above + 0.7, NECK, 78, 90, 4, 380, 880),
  sh(T.breath - 0.5, NECK, 80, 90, 4, 380, 880),
  sh(T.breath + 0.4, LARYNX, 150, 58, 18, 380, 890),
  sh(E(5) + 0.1, LARYNX, 152, 52, 20, 380, 890),
  // s6: Bản 5, khí quản
  sh(S(6) + 0.9, TRACH, 82, 90, 3, 380, 880),
  sh(T.lungs, [-0.1, -9.0, -1.2], 66, 90, 3, 380, 880),
  sh(T.rings, [-0.1, -6.0, -0.8], 82, 74, 8, 380, 880),
  sh(E(6) + 0.1, [-0.1, -5.0, -0.8], 84, 62, 10, 380, 880),
  // s7: Bản 6, thực quản (từ trên xuống, kéo ra khi nói độ dài)
  sh(S(7) + 0.9, [0.0, -4.5, -1.2], 78, 92, 3, 380, 880),
  sh(T.long - 0.4, [0.4, -14.0, -1.2], 32, 92, 3, 380, 850),
  sh(T.stomach + 0.2, [2.0, -24.0, 1.0], 40, 90, 4, 380, 880),
  // s8: nhu động theo miếng ăn
  sh(S(8) + 0.4, [0.0, -8.0, -2.0], 50, 92, 3, 380, 880),
  sh(T.perist, [0.1, -15.0, -3.0], 50, 92, 3, 380, 880),
  sh(T.ring - 0.2, [1.0, -23.5, -0.5], 54, 90, 4, 380, 880),
  sh(E(8) + 0.1, [2.5, -27.5, 1.0], 52, 90, 6, 380, 880),
  // s9: Bản 7, phản xạ ho
  sh(S(9) + 0.9, AIRWAY, 62, 90, 3, 380, 880),
  sh(E(9) + 0.1, AIRWAY, 64, 92, 3, 380, 880),
  // s10: xong, cả cổ họng nhìn từ xa
  sh(T.done + 0.8, [-0.2, -4.0, 0.0], 40, 80, 6, 380, 880),
  sh(E(10) + 0.2, [-0.2, -4.0, 0.0], 40, 100, 6, 380, 880),
  // s11 - s14: cổ họng nằm dưới thẻ chữ (thẻ cao tới y~700)
  sh(S(11) + 0.4, [-0.2, -2.0, 0.5], 31, 70, 6, 400, 960),
  sh(E(14), [-0.2, -2.0, 0.5], 32, 112, 6, 400, 960),
  // s15: kết
  sh(S(15) + 0.9, HOOK, 29, 60, 6, 390, 800),
  sh(E(15) + 0.5, HOOK, 31, 112, 6, 390, 800),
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
const CH = [1, 2, 3, 4, 5, 6, 7, 8].map((c) => SHOTS.map((s) => (c === 4 ? Math.log(s[c]) : s[c])));
const chan = (c: number, t: number) => interp(TS, CH[c - 1], t);

export const cameraAt = (t: number) => {
  const sc = Math.exp(chan(4, t));
  const d = K / sc;
  const az = (chan(5, t) * Math.PI) / 180;
  const el = (chan(6, t) * Math.PI) / 180;
  const tgt = new THREE.Vector3(chan(1, t), chan(2, t), chan(3, t));
  const eye = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(tgt);
  return {eye, target: tgt, fov: FOV, sx: chan(7, t), sy: chan(8, t), d, sc};
};

export const configureCamera = (cam: THREE.PerspectiveCamera, t: number) => {
  const c = cameraAt(t);
  cam.position.copy(c.eye);
  cam.up.set(0, 1, 0);
  cam.lookAt(c.target);
  cam.fov = c.fov;
  cam.aspect = 1080 / 1920;
  cam.near = Math.max(0.03, c.d * 0.2);
  cam.far = 400;
  // dịch khung để điểm ngắm hiện ra ở (sx, sy) thay vì giữa khung
  cam.setViewOffset(1080, 1920, 540 - c.sx, 960 - c.sy, 1080, 1920);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
};

/** Máy quay dùng để chiếu điểm 3D lên khung 1080x1920 (cho nhãn và đường chỉ ở lớp phủ 2D) */
const projCam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.03, 400);
export const project = (t: number, p: THREE.Vector3) => {
  configureCamera(projCam, t);
  const v = p.clone().project(projCam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (1 - (v.y * 0.5 + 0.5)) * 1920};
};
/** Số điểm ảnh trên mỗi cm tại điểm ngắm lúc t */
export const scaleAt = (t: number) => Math.exp(chan(4, t));
