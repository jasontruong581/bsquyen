/* Máy quay V033: quỹ đạo quanh một điểm ngắm (toạ độ cm trong hệ trục BÀN TAY của file .glb, tự đổi sang thế giới theo tư thế bàn tay lúc t để máy quay đi theo bàn tay khi nó lật hay nằm xuống bàn),
   nội suy Hermite đơn điệu (không vọt quá mốc, không khựng lúc đổi cảnh). az = góc quay quanh trục dọc, el = góc nhìn từ trên xuống. sc = số điểm ảnh cho mỗi cm tại điểm ngắm (nội suy theo logarit);
   (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra: hộp tick và nhãn ở cột phải (x >= 640), chủ thể lệch trái; phụ đề ở y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';
import {handToWorld} from './trang-thai';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

type P3 = [number, number, number];
const sh = (t: number, p: P3, sc: number, az: number, el: number, sx: number, sy: number): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];
const HAND: P3 = [1.5, 5.5, 0.5];
const FINGERS: P3 = [1.2, 8, 0.5];
const WRIST: P3 = [0, 0, 0.4];
const PALM: P3 = [1, 4, 1.2];
const ARM: P3 = [0.3, -5.5, 0.5];
const DORSUM: P3 = [0.5, 1, -0.6];

const SHOTS: Shot[] = [
  // s1: bàn tay nằm úp trên bàn, nhìn từ phía đầu ngón, hơi chếch
  sh(0, [1, 6, 1.5], 34, 128, 18, 540, 720),
  sh(T.fold - 0.3, [1, 6, 1.5], 36, 122, 16, 540, 720),
  sh(T.b1 - 1.0, [1, 6, 1.5], 36, 116, 16, 540, 720),
  // s2: Bản 1, xương cổ tay
  sh(T.b1 + 0.9, WRIST, 104, -14, 8, 380, 890),
  sh(T.rows + 0.5, WRIST, 98, 8, 8, 380, 890),
  sh(E(2) + 0.1, WRIST, 100, 12, 8, 380, 890),
  // s3: Bản 2, xương bàn tay
  sh(S(3) + 1.0, [0.8, 3.6, 1.0], 64, 14, 6, 380, 890),
  sh(E(3) + 0.1, [0.8, 3.6, 1.0], 66, 4, 6, 380, 890),
  // s4: Bản 3, xương ngón
  sh(S(4) + 1.0, HAND, 48, -8, 6, 400, 890),
  sh(E(4) + 0.1, HAND, 50, 2, 6, 400, 890),
  // s5: Bản 4, ngón cái đối diện
  sh(S(5) + 1.0, [3.5, 6, 2], 54, -22, 10, 400, 890),
  sh(T.touch, [3.5, 7, 3], 54, -26, 10, 400, 890),
  sh(E(5) + 0.1, [2.5, 7, 3], 56, -14, 10, 400, 890),
  // s6: Bản 5, gân gấp: từ bàn tay lùi ra thấy cả cẳng tay
  sh(S(6) + 1.2, PALM, 44, 8, 6, 400, 890),
  sh(T.cross - 0.1, [0.5, -4, 1], 28, 4, 6, 400, 890),
  sh(E(6) + 0.2, ARM, 23, 0, 6, 390, 900),
  // s7: Bản 6, mu bàn tay (đã lật): gân duỗi
  sh(S(7) + 1.0, DORSUM, 40, 0, 6, 400, 890),
  sh(T.four, [0.5, 3, -0.6], 46, -6, 6, 400, 890),
  sh(E(7) + 0.1, [0.5, 4, -0.6], 50, 6, 6, 400, 890),
  // s8: cơ duỗi riêng của ngón trỏ và ngón út
  sh(S(8) + 0.8, FINGERS, 56, 0, 6, 400, 890),
  sh(E(8) + 0.1, [0.8, 6.5, -0.4], 60, 6, 6, 400, 890),
  // s9: dải nối giữa các gân duỗi
  sh(S(9) + 0.8, [0.5, 5.6, -0.5], 84, -4, 8, 390, 890),
  sh(E(9) + 0.2, [0.5, 5.6, -0.5], 88, 6, 8, 390, 890),
  // s10: Bản 7, ống cổ tay và dây thần kinh giữa (đã lật lại lòng bàn tay)
  sh(S(10) + 1.5, [0, -2.5, 1.6], 66, 6, 6, 390, 890),
  sh(T.nerve, [0.2, -1, 1.8], 62, 0, 6, 390, 890),
  sh(T.thumb10 - 0.3, [1.5, 3, 2.5], 48, -4, 6, 400, 890),
  sh(E(10) + 0.1, [1.5, 4, 2.5], 48, 6, 6, 400, 890),
  // s11: xong, xoay một vòng
  sh(T.done + 0.8, [1, 1, 0.5], 30, 0, 6, 400, 900),
  sh(E(11) + 0.2, [1, 1, 0.5], 31, 0, 6, 400, 900),
  // s12: quay lại trò ban đầu
  sh(S(12) + 1.0, [1, 6, 1.5], 34, 128, 18, 540, 720),
  sh(T.joined, [0.2, 6, 0.5], 44, 150, 26, 480, 760),
  sh(T.when, [1, 6, 1.5], 36, 124, 16, 540, 720),
  sh(E(12) + 0.2, [1, 6, 1.5], 37, 118, 16, 540, 720),
  // s13: 27 xương, dưới thẻ chữ
  sh(S(13) + 1.0, [1.5, 5.5, 1.5], 31, -8, 8, 440, 930),
  sh(E(13) + 0.2, [1.5, 5.5, 1.5], 32, 8, 8, 440, 930),
  // s14: cơ ở cẳng tay
  sh(S(14) + 0.8, [0.3, -5, 0.5], 22, 0, 6, 390, 920),
  sh(E(14) + 0.2, [0.3, -5, 0.5], 23, 0, 6, 390, 920),
  // s15: ống cổ tay, dưới thẻ chữ
  sh(S(15) + 1.0, [0.3, -1, 1.6], 40, 6, 8, 420, 940),
  sh(E(15) + 0.2, [0.3, -1, 1.6], 42, -6, 8, 420, 940),
  // s16: kết
  sh(S(16) + 0.9, [1.2, 0.5, 0.8], 31, 0, 8, 540, 900),
  sh(E(16) + 0.5, [1.2, 0.5, 0.8], 33, 0, 8, 540, 900),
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
  const tgt = handToWorld(t, new THREE.Vector3(chan(1, t), chan(2, t), chan(3, t)));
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


