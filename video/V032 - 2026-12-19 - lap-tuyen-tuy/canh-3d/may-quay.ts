/* Máy quay V032: quỹ đạo quanh một điểm ngắm (toạ độ thế giới = toạ độ file .glb, cm), nội suy Hermite đơn điệu (không vọt quá mốc, không khựng lúc đổi cảnh).
   az = góc quay quanh trục dọc, el = góc nhìn từ trên xuống. sc = số điểm ảnh cho mỗi cm tại điểm ngắm (nội suy theo logarit để phóng to đều tay);
   (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra: hộp tick và nhãn ở cột phải (x >= 640), chủ thể lệch trái; phụ đề ở y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';
import {STAGE_E, STAGE_I, STAGE_SCALE} from './hinh';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

type P3 = [number, number, number];
const sh = (t: number, p: P3, sc: number, az: number, el: number, sx: number, sy: number): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];
const WHOLE: P3 = [-1.2, 3.4, 0.6];
const PAN: P3 = [0.3, 0.6, 0.3];
const PAN_HEAD: P3 = [-3.6, -0.6, 0.9];
const PAN_TAIL: P3 = [3.4, 2.0, -0.8];
const DUO: P3 = [-4.2, 0.4, 1.4];
const LIVER: P3 = [-3.2, 3.6, 1.0];
const ST = (c: THREE.Vector3, x = 0, y = 0, z = 0): P3 => [c.x + STAGE_SCALE * x, c.y + STAGE_SCALE * y, c.z + STAGE_SCALE * z];

const SHOTS: Shot[] = [
  // s1: cả vùng bụng trên đã lắp, xoay chậm
  sh(0, WHOLE, 40, -30, 8, 440, 900),
  sh(T.b1 - 0.6, WHOLE, 42, 18, 8, 440, 900),
  // s2: Bản 1, thân tuỵ (nhìn thẳng), rồi quay ngang thấy dạ dày ở trước và cột sống ở sau
  sh(T.b1 + 0.9, PAN, 45, -6, 8, 380, 900),
  sh(T.cm15 - 0.2, PAN, 46, 6, 8, 380, 900),
  sh(T.behindStomach - 0.3, PAN, 40, 20, 10, 380, 900),
  sh(T.spine + 0.5, [0.0, 1.5, 0.0], 36, 62, 10, 380, 900),
  sh(E(2) + 0.1, [0.0, 1.5, 0.0], 36, 70, 10, 380, 900),
  // s3: đầu tuỵ ôm trong tá tràng, đuôi tuỵ gần lách
  sh(T.head - 0.1, PAN_HEAD, 70, -8, 8, 380, 900),
  sh(T.tail - 0.3, PAN_HEAD, 66, 0, 8, 380, 900),
  sh(T.tail + 0.8, PAN_TAIL, 66, 10, 8, 380, 900),
  sh(E(3) + 0.1, [1.4, 1.4, 0.0], 44, 6, 8, 380, 900),
  // s4: Bản 2, ống tuỵ và ống mật đổ vào tá tràng
  sh(T.duct - 0.2, [0.6, 0.8, 0.8], 50, 4, 8, 380, 900),
  sh(T.bile + 0.2, DUO, 62, -4, 8, 370, 900),
  sh(E(4) + 0.1, DUO, 64, 4, 8, 370, 900),
  // s5: Bản 3, lít dịch tuỵ rồi bay vào cảnh men cắt thức ăn
  sh(T.n1 - 0.4, DUO, 58, 2, 8, 370, 900),
  sh(T.cut - 0.9, DUO, 60, 0, 6, 370, 900),
  sh(T.cut + 0.4, ST(STAGE_E, -0.4, 0.2), 504, 0, 0, 345, 900),
  sh(E(5) + 0.1, ST(STAGE_E, 0.3, 0.2), 493, 0, 0, 345, 900),
  // s6: Bản 4, tiểu đảo rải khắp tuỵ rồi bay vào một tiểu đảo
  sh(S(6) + 0.4, PAN, 46, -6, 8, 380, 900),
  sh(T.hormone - 1.0, PAN, 48, 0, 8, 380, 900),
  sh(T.hormone + 0.4, ST(STAGE_I, -1.0, 0.8), 493, 0, 0, 345, 900),
  sh(E(6) + 0.1, ST(STAGE_I, -1.0, 0.8), 504, 0, 0, 345, 900),
  // s7: Bản 5, tế bào beta, đường vào máu, insulin
  sh(T.beta + 0.5, ST(STAGE_I, -1.2, 0.2), 482, 0, 0, 345, 900),
  sh(T.rise, ST(STAGE_I, -0.2, -0.6), 448, 0, 0, 345, 900),
  sh(E(7) + 0.1, ST(STAGE_I, -0.4, -0.5), 459, 0, 0, 345, 900),
  // s8: chìa khoá mở cửa tế bào
  sh(S(8) + 0.6, ST(STAGE_I, -0.3, 0), 448, 0, 0, 345, 900),
  sh(T.glucoseIn, ST(STAGE_I, 0.2, 0), 470, 0, 0, 345, 900),
  sh(E(8) + 0.1, ST(STAGE_I, 0.2, 0), 470, 0, 0, 345, 900),
  // s9: Bản 6, tế bào an-pha trong tiểu đảo rồi lùi ra thấy gan
  sh(S(9) + 0.5, ST(STAGE_I, -1.0, 0.5), 482, 0, 0, 345, 900),
  sh(T.makeGlucagon + 0.6, ST(STAGE_I, -0.6, 0.2), 470, 0, 0, 345, 900),
  sh(T.tellLiver - 0.1, ST(STAGE_I, -0.6, 0.2), 470, 0, 0, 345, 900),
  sh(T.tellLiver + 0.9, LIVER, 40, -4, 8, 400, 900),
  sh(E(9) + 0.1, LIVER, 41, 6, 8, 400, 900),
  // s10: Bản 7, vòng điều hoà (thang đường máu ở lớp phủ), tuỵ nằm thấp trong khung
  sh(S(10) + 0.8, [-0.5, 2.2, 0.6], 36, -10, 8, 420, 1010),
  sh(E(10) + 0.1, [-0.5, 2.2, 0.6], 37, 10, 8, 420, 1010),
  // s11: xong, cả cụm từ xa
  sh(T.done + 0.8, WHOLE, 30, -14, 8, 540, 900),
  sh(E(11) + 0.2, WHOLE, 31, 14, 8, 540, 900),
  // s12 - s15: cụm tuỵ nằm dưới thẻ chữ (thẻ cao tới y~700)
  sh(S(12) + 0.4, [-0.5, 2.0, 0.6], 36, -14, 8, 540, 1090),
  sh(E(15), [-0.5, 2.0, 0.6], 36, 14, 8, 540, 1090),
  // s16: kết
  sh(S(16) + 0.9, WHOLE, 31, -24, 8, 540, 900),
  sh(E(16) + 0.5, WHOLE, 32, 24, 8, 540, 900),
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

/* Hai mốc quá gần nhau (< 0,15 giây) sẽ làm đường cong gập: dồn mốc sau ra xa */
const FIXED = SHOTS.map((s, i) => (i > 0 && s[0] - SHOTS[i - 1][0] < 0.15 ? ([SHOTS[i - 1][0] + 0.15, ...s.slice(1)] as Shot) : s));
const TS = FIXED.map((s) => s[0]);
const CH = [1, 2, 3, 4, 5, 6, 7, 8].map((c) => FIXED.map((s) => (c === 4 ? Math.log(s[c]) : s[c])));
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
