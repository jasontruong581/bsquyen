/* Máy quay V021: quỹ đạo quanh một điểm ngắm (toạ độ thế giới = toạ độ file .glb, cm), nội suy Hermite đơn điệu (không vọt quá mốc, không khựng lúc đổi cảnh).
   az = góc quay quanh trục dọc, el = góc nhìn từ trên xuống. sc = số điểm ảnh cho mỗi cm tại điểm ngắm (nội suy theo logarit để phóng to đều tay);
   (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra: hộp tick và nhãn ở cột phải (x >= 640), chủ thể lệch trái; phụ đề ở y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';
import {nephWorld} from './trang-thai';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

type P3 = [number, number, number];
const sh = (t: number, p: P3, sc: number, az: number, el: number, sx: number, sy: number): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];
const WHOLE: P3 = [0, -9.5, 1.2];
const K0: P3 = [-5.7, -1.4, 0.8];
const PAIR: P3 = [0, -0.8, 0.8];
const NW = (x: number, y: number, z = 0): P3 => {
  const v = nephWorld(x, y, z);
  return [v.x, v.y, v.z];
};

const SHOTS: Shot[] = [
  // s1: cả hệ tiết niệu trên đã lắp, xoay chậm
  sh(0, WHOLE, 38, -30, 8, 540, 880),
  sh(T.b1 - 0.6, WHOLE, 40, 18, 8, 540, 880),
  // s2: Bản 1, thân thận (thận phải), rồi lùi ra thấy cả hai quả
  sh(T.b1 + 0.9, K0, 106, -12, 8, 380, 890),
  sh(T.fist, K0, 108, 6, 8, 380, 890),
  sh(T.both - 0.1, K0, 106, 10, 8, 380, 890),
  sh(T.both + 0.9, PAIR, 53, 0, 6, 520, 1085),
  sh(T.noBlood + 0.2, PAIR, 54, 6, 6, 520, 1085),
  // s3: Bản 2, động mạch thận
  sh(S(3) + 1.2, [-3.3, 0.3, 2.2], 92, 22, 6, 375, 900),
  sh(E(3) + 0.1, [-3.3, 0.3, 2.2], 94, 30, 6, 375, 900),
  // s4: Bản 3, bên trong thận (mặt cắt)
  sh(S(4) + 1.0, K0, 108, -6, 4, 380, 890),
  sh(T.pelvis, K0, 110, 3, 4, 380, 890),
  sh(T.b4 - 0.1, K0, 110, 4, 4, 380, 890),
  // s5: Bản 4, bay vào một nephron
  sh(T.b4 + 1.5, NW(0.4, -1.0), 880, 0, 0, 345, 900),
  sh(T.glom - 0.7, NW(0.4, -1.0), 880, 0, 0, 345, 900),
  sh(T.glom + 0.3, NW(0, 1.5), 2200, 0, 0, 380, 880),
  sh(T.waterOut + 0.4, NW(0.2, 0.5), 1700, 0, 0, 380, 880),
  sh(T.tubuleIn + 0.6, NW(1.0, -1.0), 1050, 0, 0, 350, 900),
  // s6: ống thận trả lại nước và chất cần thiết
  sh(T.giveBack + 0.4, NW(1.2, -1.8), 1000, 0, 0, 350, 900),
  sh(T.mineral + 0.4, NW(1.8, -2.8), 1000, 0, 0, 350, 900),
  sh(T.rest + 0.1, NW(3.0, -4.2), 950, 0, 0, 350, 900),
  // s7: Bản 5, quay ra mặt cắt rồi tới tĩnh mạch thận
  sh(S(7) + 0.5, K0, 108, 0, 4, 380, 890),
  sh(T.vein + 0.9, [-3.0, 0.9, 2.4], 72, 22, 6, 430, 880),
  sh(E(7) + 0.1, [-3.0, 1.0, 2.4], 74, 30, 6, 430, 880),
  // s8: Bản 6, theo niệu quản xuống bàng quang
  sh(T.ureter, [-3.8, -3.2, 1.2], 60, -6, 4, 430, 900),
  sh(T.carry + 0.3, [-3.5, -11.5, 2.5], 52, 4, 4, 430, 880),
  sh(E(8), [-2.0, -16.5, 1.5], 48, 8, 8, 430, 880),
  // s9: Bản 7, bàng quang
  sh(S(9) + 0.9, [0.0, -19.0, 1.0], 72, 10, 14, 400, 900),
  sh(E(9) + 0.2, [0.0, -19.0, 1.0], 74, 16, 14, 400, 900),
  // s10: xong, cả hệ nhìn từ xa
  sh(T.done + 0.8, WHOLE, 38, -12, 8, 540, 900),
  sh(E(10) + 0.2, WHOLE, 38, 18, 8, 540, 900),
  // s11 - s15: hai quả thận nằm dưới thẻ chữ (thẻ cao tới y~700)
  sh(S(11) + 0.4, PAIR, 55, -14, 6, 540, 1085),
  sh(E(15), PAIR, 55, 14, 6, 540, 1085),
  // s16: kết
  sh(S(16) + 0.9, WHOLE, 40, -24, 8, 540, 900),
  sh(E(16) + 0.5, WHOLE, 41, 24, 8, 540, 900),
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
