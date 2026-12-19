/* Máy quay V029: quỹ đạo quanh một điểm ngắm (toạ độ thế giới = toạ độ file .glb, cm), nội suy Hermite đơn điệu (không vọt quá mốc, không khựng lúc đổi cảnh).
   az = góc quay quanh trục dọc, el = góc nhìn từ trên xuống. sc = số điểm ảnh cho mỗi cm tại điểm ngắm (nội suy theo logarit để phóng to đều tay);
   (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra: hộp tick và nhãn ở cột phải (x >= 640), chủ thể lệch trái; phụ đề ở y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';
import {STAGE_P} from './trang-thai';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

type P3 = [number, number, number];
const sh = (t: number, p: P3, sc: number, az: number, el: number, sx: number, sy: number): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];
const WHOLE: P3 = [0, -3, 1];
const TRACH: P3 = [0, 8.5, 0.6];
const CARINA: P3 = [0, 4.5, 0.2];
const BRONCH: P3 = [1, 0.3, -0.5];
const LUNGS: P3 = [0, -2, 1];
const BASE: P3 = [0, -9, 1];
const SP = (x: number, y: number, z = 0): P3 => [STAGE_P.x + 0.1 * x, STAGE_P.y + 0.1 * y, STAGE_P.z + 0.1 * z];

const SHOTS: Shot[] = [
  // s1: cả bộ phổi đã lắp, xoay chậm
  sh(0, WHOLE, 25, -28, 6, 540, 950),
  sh(T.b1 - 0.6, WHOLE, 26, 20, 6, 540, 950),
  // s2: Bản 1, khí quản rồi lùi nhẹ thấy chỗ chẻ đôi
  sh(T.b1 + 0.9, TRACH, 42, -10, 4, 380, 900),
  sh(T.enter, TRACH, 43, 6, 4, 380, 900),
  sh(T.but - 0.2, TRACH, 42, 8, 4, 380, 900),
  sh(T.oneTube + 0.6, CARINA, 34, 6, 6, 380, 900),
  // s3: Bản 2, hai phế quản gốc
  sh(T.b2 + 1.0, BRONCH, 54, -8, 6, 390, 900),
  sh(T.lead + 0.8, BRONCH, 52, 10, 6, 390, 900),
  sh(E(3) + 0.1, BRONCH, 50, 14, 6, 390, 900),
  // s4: Bản 3, cây phế quản mọc dần rồi hai lá phổi bọc quanh
  sh(T.b3 + 0.9, LUNGS, 30, 0, 6, 400, 900),
  sh(T.smallest, LUNGS, 29, 12, 6, 400, 900),
  sh(E(4), LUNGS, 29, 22, 6, 400, 900),
  // s5: Bản 4, bay vào cụm phế nang
  sh(T.b4 + 1.4, SP(0, 0.5), 700, 0, 0, 360, 900),
  sh(T.sacs, SP(0, 0.5), 720, 4, 2, 360, 900),
  sh(T.oxy + 0.5, SP(0, -0.8), 760, -4, 2, 360, 900),
  sh(E(5) + 0.1, SP(0, -0.3), 740, 0, 0, 360, 900),
  // s6: Bản 5, màng phổi: nhìn cả hai lá phổi rồi vào mặt cắt
  sh(T.b5 + 0.8, LUNGS, 30, -18, 6, 400, 900),
  sh(T.wrap + 0.4, LUNGS, 30, 10, 6, 400, 900),
  sh(T.fluid + 0.4, SP(0, 1.5), 680, 8, 10, 380, 900),
  sh(E(6) + 0.1, SP(0, 1.5), 700, 4, 8, 380, 900),
  // s7: Bản 6, cơ hoành
  sh(T.b6 + 0.9, BASE, 30, -10, 8, 400, 900),
  sh(T.pull + 0.3, BASE, 31, 6, 8, 400, 900),
  sh(E(7) + 0.1, BASE, 30, 12, 8, 400, 900),
  // s8: Bản 7, lông chuyển và chất nhầy
  sh(T.b7 + 1.0, SP(0, -1.8), 880, 0, 0, 380, 850),
  sh(E(8) + 0.1, SP(0, -1.8), 900, 0, 0, 380, 850),
  // s9: xong, cả bộ phổi nhìn từ xa
  sh(T.done + 0.8, WHOLE, 25, -14, 6, 540, 900),
  sh(E(9) + 0.2, WHOLE, 25, 16, 6, 540, 900),
  // s10 - s11: cả phổi nằm dưới thẻ chữ
  sh(S(10) + 0.5, LUNGS, 23, -12, 6, 540, 980),
  sh(E(11), LUNGS, 23, 12, 6, 540, 980),
  // s12 - s13: cảnh lông chuyển, khói thuốc rồi hồi phục (thẻ chữ ở trên)
  sh(S(12) + 1.0, SP(0, -1.8), 880, 0, 0, 380, 850),
  sh(E(13) + 0.1, SP(0, -1.8), 900, 0, 0, 380, 850),
  // s14 - s15: cả phổi dưới thẻ
  sh(S(14) + 0.6, LUNGS, 23, -10, 6, 540, 980),
  sh(E(15), LUNGS, 23, 10, 6, 540, 980),
  // s16: kết
  sh(S(16) + 0.9, WHOLE, 25, -24, 6, 540, 900),
  sh(E(16) + 0.5, WHOLE, 26, 24, 6, 540, 900),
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
