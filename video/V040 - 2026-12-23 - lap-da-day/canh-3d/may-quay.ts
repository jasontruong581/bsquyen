/* Máy quay V040: quỹ đạo quanh một điểm ngắm (toạ độ THẾ GIỚI; lát cắt thành dạ dày nằm cách cơ quan SLAB_X theo trục X nên máy quay "bay" từ cơ quan vào lát cắt và ngược lại),
   nội suy Hermite đơn điệu (không vọt quá mốc, không khựng lúc đổi cảnh). az = góc quay quanh trục dọc, el = góc nhìn từ trên xuống. sc = số điểm ảnh cho mỗi đơn vị tại điểm ngắm
   (nội suy theo logarit); (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra: hộp tick và nhãn ở cột phải (x >= 640), chủ thể lệch trái; phụ đề ở y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';
import {SLAB_X, ORGAN_TARGET, slab, type V3} from './hinh';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

const sh = (t: number, p: V3, sc: number, az: number, el: number, sx = 370, sy = 880): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];
const O = ORGAN_TARGET;
const MID: V3 = [SLAB_X / 2, 0, 0];

const SHOTS: Shot[] = [
  // s1: cơ quan thật, xoay nhẹ
  sh(0, O, 30, -24, 8, 370, 880),
  sh(T.ph1, O, 32, -14, 8, 370, 880),
  sh(T.why, O, 33, 2, 8, 370, 880),
  sh(T.wall - 0.25, O, 35, 12, 8, 370, 880),
  // bay vào lát cắt thành dạ dày
  sh(T.wall + 0.4, MID, 6.5, 0, 12, 540, 900),
  sh(T.four + 0.35, slab(0, -0.7, 0.8), 40, 8, 20, 370, 800),
  // s2: Bản 1, ba lớp cơ
  sh(T.three2 + 0.1, slab(0, -0.7, 0.8), 41, 6, 20, 370, 800),
  sh(T.obl - 0.5, slab(0, -3.9, 1.3), 62, 10, 25, 370, 810),
  sh(T.lon + 0.5, slab(0, -4.1, 1.6), 62, -6, 25, 370, 810),
  sh(T.squeeze + 0.2, slab(0, -1.8, 0.8), 42, 4, 22, 370, 800),
  sh(E(2) + 0.1, slab(0, -1.8, 0.8), 43, -4, 22, 370, 800),
  // s3: Bản 2, tuyến axit
  sh(S(3) + 0.9, slab(0, 0.5, -0.4), 52, -4, 12, 370, 800),
  sh(T.parietal - 0.5, slab(0, 0.1, -0.4), 70, 6, 10, 340, 800),
  sh(E(3) + 0.1, slab(0, 0.6, -0.4), 70, -2, 10, 340, 800),
  // s4: Bản 3, lớp chắn nhầy
  sh(S(4) + 0.9, slab(0, 3.2, -0.4), 56, 6, 12, 370, 800),
  sh(T.bic4, slab(0, 3.4, -0.4), 62, -4, 10, 370, 800),
  sh(T.lumen4 - 0.3, slab(0, 4.0, -0.4), 54, 4, 10, 370, 800),
  sh(E(4) + 0.1, slab(0, 4.0, -0.4), 54, -2, 10, 370, 800),
  // s5: Bản 4, mối nối kín (zoom vào đường nối giữa hai tế bào lót)
  sh(S(5) + 0.9, slab(1.5, 2.9, -0.4), 92, -8, 10, 370, 800),
  sh(E(5) + 0.1, slab(1.5, 3.1, -0.4), 90, 6, 10, 370, 800),
  // s6: Bản 5, lớp lót thay mới
  sh(S(6) + 0.9, slab(-1.7, 2.1, -0.4), 70, 6, 10, 370, 800),
  sh(E(6) + 0.1, slab(-1.7, 2.4, -0.4), 68, -4, 10, 370, 800),
  // s7: Bản 6, prostaglandin
  sh(S(7) + 0.9, slab(0, 0.9, -0.4), 54, -4, 12, 370, 800),
  sh(E(7) + 0.1, slab(0, 1.0, -0.4), 55, 4, 12, 370, 800),
  // s8: xong, lùi ra xoay quanh cả lát cắt
  sh(S(8) + 0.9, slab(0, -0.4, 0.8), 42, -20, 18, 370, 800),
  sh(E(8) + 0.2, slab(0, -0.4, 0.8), 42, 18, 18, 370, 800),
  // s9: lá chắn yếu đi (HP và thuốc)
  sh(S(9) + 0.9, slab(0, 3.6, -0.4), 52, -4, 10, 370, 800),
  sh(E(9) + 0.1, slab(0, 3.6, -0.4), 54, 4, 10, 370, 800),
  // s10: cơ chế làm yếu
  sh(S(10) + 0.9, slab(0, 3.3, -0.4), 60, 4, 10, 370, 800),
  sh(E(10) + 0.1, slab(0, 3.2, -0.4), 62, -4, 10, 370, 800),
  // s11: loét, rồi bay ra cơ quan
  sh(S(11) + 0.9, slab(0, 2.6, -0.4), 58, -2, 10, 370, 800),
  sh(T.ulcer11 + 0.4, slab(0, 2.3, -0.4), 62, 4, 10, 370, 800),
  sh(T.stomachW - 0.35, slab(0, 2.3, -0.4), 62, 6, 10, 370, 800),
  sh(S(12) - 0.35, MID, 6.5, 0, 12, 540, 900),
  sh(S(12) + 0.75, O, 29, -22, 8, 370, 930),
  // s12 đến s14: cơ quan thật, dưới các thẻ chữ
  sh(S(13), O, 28, -6, 8, 370, 940),
  sh(S(14), O, 28, 10, 8, 370, 940),
  sh(E(14) - 0.45, O, 28, 18, 8, 370, 940),
  // s15: quay lại câu hỏi ban đầu, bay vào lát cắt lần nữa
  sh(S(15) + 0.15, MID, 6.5, 0, 12, 540, 900),
  sh(S(15) + 1.45, slab(0, 2.9, -0.4), 46, 4, 12, 370, 800),
  sh(T.mucus15 + 0.5, slab(0, 3.0, -0.4), 52, -2, 10, 370, 800),
  sh(T.tight15 - 0.2, slab(1.5, 2.9, -0.4), 82, 4, 10, 370, 800),
  sh(T.renew15 - 0.2, slab(-1.7, 2.3, -0.4), 66, -4, 10, 370, 800),
  sh(T.pg15, slab(0, 1.0, -0.4), 54, 4, 12, 370, 800),
  sh(T.pg15 + 1.0, slab(0, 1.0, -0.4), 54, 4, 12, 370, 800),
  // ra lại cơ quan cho màn kết
  sh(E(15) + 0.2, MID, 6.5, 0, 12, 540, 900),
  sh(S(16) + 1.0, O, 30, -10, 8, 540, 900),
  sh(E(16) + 0.5, O, 32, 20, 8, 540, 900),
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
for (let i = 1; i < TS.length; i++) if (!(TS[i] > TS[i - 1])) throw new Error(`Mốc máy quay ${i} (${TS[i].toFixed(2)}) không tăng so với mốc trước (${TS[i - 1].toFixed(2)})`);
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
  cam.far = 600;
  // dịch khung để điểm ngắm hiện ra ở (sx, sy) thay vì giữa khung
  cam.setViewOffset(1080, 1920, 540 - c.sx, 960 - c.sy, 1080, 1920);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
};

/** Máy quay dùng để chiếu điểm 3D lên khung 1080x1920 (cho nhãn và đường chỉ ở lớp phủ 2D) */
const projCam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.03, 600);
export const project = (t: number, p: THREE.Vector3) => {
  configureCamera(projCam, t);
  const v = p.clone().project(projCam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (1 - (v.y * 0.5 + 0.5)) * 1920};
};
/** Số điểm ảnh trên mỗi đơn vị tại điểm ngắm lúc t */
export const scaleAt = (t: number) => Math.exp(chan(4, t));
