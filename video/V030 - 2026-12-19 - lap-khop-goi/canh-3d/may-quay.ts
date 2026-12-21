/* Máy quay V030: quỹ đạo quanh một điểm ngắm (toạ độ thế giới = toạ độ file .glb, cm), nội suy Hermite đơn điệu (không vọt quá mốc, không khựng lúc đổi cảnh).
   az = góc quay quanh trục dọc, el = góc nhìn từ trên xuống. sc = số điểm ảnh cho mỗi cm tại điểm ngắm (nội suy theo logarit để phóng to đều tay);
   (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra: hộp tick và nhãn ở cột phải (x >= 640), chủ thể lệch trái; phụ đề ở y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

type P3 = [number, number, number];
const sh = (t: number, p: P3, sc: number, az: number, el: number, sx: number, sy: number): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];
const WHOLE: P3 = [0, -0.5, 0.5];
const JOINT: P3 = [0, 0.3, 0];
const LOW: P3 = [0, 2.0, 0.3];

const RAW: Shot[] = [
  // s1: cả khớp gối đã lắp, xoay chậm
  sh(0, WHOLE, 31, -30, 8, 540, 860),
  sh(T.b1 - 0.6, WHOLE, 33, 18, 8, 540, 860),
  // s2: Bản 1, hai khúc xương lớn, rồi cọ vào nhau
  sh(T.b1 + 0.9, [0, 1.5, 0], 40, -10, 6, 420, 880),
  sh(T.femur + 0.4, [0, 1.0, 0], 44, 0, 6, 420, 880),
  sh(T.bare - 0.2, JOINT, 72, 6, 6, 390, 900),
  sh(T.rub + 0.6, JOINT, 76, 10, 6, 390, 900),
  // s3: Bản 2, sụn khớp
  sh(S(3) + 1.0, [0, 0.4, 0.8], 80, 12, 8, 385, 900),
  sh(T.layer, [0, 0.4, 0.8], 84, -6, 10, 385, 900),
  sh(T.skate, [0, 0.4, 0.5], 80, -12, 8, 385, 880),
  sh(E(3) + 0.1, [0, 0.4, 0.5], 80, 4, 8, 385, 880),
  // s4: Bản 3, sụn chêm (nhìn từ trên xuống mâm chày)
  sh(S(4) + 0.9, [0, 0.4, 0], 64, -16, 18, 385, 900),
  sh(T.menisc + 0.4, [0, 0.2, -0.2], 70, 6, 28, 385, 900),
  sh(T.between + 0.2, [0, 1.0, 0], 64, 14, 10, 385, 900),
  sh(E(4) + 0.1, [0, 0.6, 0], 66, 20, 8, 385, 900),
  // s5: Bản 4, hai dây chằng chéo (xương mờ)
  sh(S(5) + 1.0, [0, 1.4, -0.4], 84, 4, 4, 385, 900),
  sh(T.control, [0, 1.4, -0.4], 84, -12, 6, 385, 900),
  sh(E(5) + 0.1, [0, 1.4, -0.4], 84, -22, 8, 385, 900),
  // s6: Bản 5, dây chằng bên (nhìn thẳng từ trước, thấy cả hai mặt trong và ngoài)
  sh(S(6) + 1.0, [0, 0, 0], 64, 0, 2, 380, 900),
  sh(T.sway, [0, -0.5, 0], 62, 8, 4, 380, 900),
  sh(E(6) + 0.1, [0, -0.5, 0], 62, 14, 4, 380, 900),
  // s7: Bản 6, xương bánh chè, gân và cơ đùi
  sh(S(7) + 1.0, [0, 2.0, 2.0], 52, 20, 6, 400, 880),
  sh(T.quadTendon, [0, 4.0, 2.0], 42, 24, 6, 400, 860),
  sh(T.pTendon - 0.2, [0, 0.5, 2.0], 52, 20, 6, 400, 880),
  sh(E(7) + 0.1, [0, 0.0, 2.0], 52, 28, 6, 400, 880),
  // s8: Bản 7, màng hoạt dịch
  sh(S(8) + 0.9, [0, 0.8, 0], 60, -22, 10, 385, 900),
  sh(T.film, [0, 0.8, 0.5], 64, 8, 8, 385, 900),
  sh(E(8) + 0.1, [0, 0.8, 0.5], 62, 16, 8, 385, 900),
  // s9: xong, cả khớp nhìn từ xa
  sh(T.done + 0.6, [0, 1.5, 0.5], 40, -14, 8, 420, 880),
  sh(E(9) + 0.1, [0, 1.5, 0.5], 40, 24, 8, 420, 880),
  // s10 - s14: khớp gối nằm dưới thẻ chữ (thẻ cao tới y~700)
  sh(S(10) + 0.4, LOW, 36, 22, 6, 470, 1000),
  sh(E(11), LOW, 36, -8, 6, 470, 1000),
  sh(T.pressure - 0.6, [0, 0.5, 0], 52, -6, 8, 440, 980),
  sh(E(12), [0, 0.5, 0], 52, 12, 8, 440, 980),
  sh(S(13) + 0.4, LOW, 36, 14, 6, 470, 1000),
  sh(E(14), LOW, 36, -14, 6, 470, 1000),
  // s15: kết
  sh(S(15) + 0.9, WHOLE, 33, -24, 8, 540, 900),
  sh(E(15) + 0.5, WHOLE, 34, 24, 8, 540, 900),
];
// mốc lấy từ lời đọc: sắp xếp và ép cách nhau ít nhất 0,06 s để nội suy không chia cho 0
const SHOTS: Shot[] = RAW.slice().sort((a, b) => a[0] - b[0]);
for (let i = 1; i < SHOTS.length; i++) if (SHOTS[i][0] < SHOTS[i - 1][0] + 0.06) SHOTS[i] = [SHOTS[i - 1][0] + 0.06, ...SHOTS[i].slice(1)] as Shot;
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
