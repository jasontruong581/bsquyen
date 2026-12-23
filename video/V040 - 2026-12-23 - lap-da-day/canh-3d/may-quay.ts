/* Máy quay V040: quỹ đạo quanh một điểm ngắm (toạ độ THẾ GIỚI; lát cắt thành dạ dày nằm cách cơ quan SLAB_X theo trục X nên máy quay "bay" từ cơ quan vào lát cắt và ngược lại),
   nội suy Hermite đơn điệu (không vọt quá mốc, không khựng lúc đổi cảnh). az = góc quay quanh trục dọc, el = góc nhìn từ trên xuống. sc = số điểm ảnh cho mỗi đơn vị tại điểm ngắm
   (nội suy theo logarit); (sx, sy) = vị trí trên khung 1080x1920 nơi điểm ngắm hiện ra: hộp tick và nhãn ở cột phải (x >= 640), chủ thể lệch trái; phụ đề ở y=1150. */
import * as THREE from 'three';
import {T, S, E} from './moc';
import {SLAB_X, ORGAN_TARGET, slab, type V3} from './hinh';

type Shot = [t: number, tx: number, ty: number, tz: number, sc: number, az: number, el: number, sx: number, sy: number];

export const FOV = 30;
const K = 1920 / (2 * Math.tan((FOV * Math.PI) / 360)); // d = K / sc

const sh = (t: number, p: V3, sc: number, az: number, el: number, sx = 440, sy = 810): Shot => [t, p[0], p[1], p[2], sc, az, el, sx, sy];
const O = ORGAN_TARGET;
const ST: V3 = [-1, 0, 0]; // gần tâm dạ dày, lệch trái để chừa chỗ cho hộp tick
const MID: V3 = [SLAB_X / 2, 0, 0];
const SL = (x: number, y: number, z = -0.3): V3 => slab(x, y, z);

/* Khung hình: chủ thể chiếm khoảng 60-75% chiều ngang, nằm giữa vùng an toàn (y 250-1150); hộp tick ở góc phải trên, nhãn ở dải trên (cảnh lát cắt)
   hoặc cột phải (cảnh cơ quan); phụ đề y=1150. Cảnh lát cắt lấy cận (sc 84-190) và xoay nhẹ theo chi tiết đang được nhắc tới. */
const SHOTS: Shot[] = [
  // s1: cơ quan thật, xoay nhẹ
  sh(0, O, 38, -26, 8, 380, 870),
  sh(T.ph1, O, 40, -14, 8, 380, 870),
  sh(T.why, O, 41, 4, 8, 380, 870),
  sh(E(1) + 0.25, ST, 45, 8, 8, 375, 870),
  // s2: Bản 1, ba lớp cơ bóc từng lớp ngay trên dạ dày
  sh(T.wall, ST, 45, 10, 10, 375, 870),
  sh(T.four, ST, 45, -4, 10, 375, 870),
  sh(T.obl - 0.3, ST, 45, -14, 12, 375, 870),
  sh(T.circ, ST, 45, -2, 14, 375, 870),
  sh(T.lon, ST, 45, 12, 14, 375, 870),
  sh(T.squeeze + 0.4, ST, 45, 22, 12, 375, 870),
  sh(E(2) - 0.2, ST, 45, 4, 10, 375, 870),
  // bay vào lát cắt thành dạ dày
  sh(E(2) + 0.25, MID, 22, 0, 12, 540, 900),
  // s3: Bản 2, tuyến axit
  sh(S(3) + 0.9, SL(0, 1.0), 84, -10, 14),
  sh(T.inner3 + 0.3, SL(0, 0.2), 92, 12, 12, 440, 800),
  sh(T.parietal - 0.4, SL(0.3, 0.2), 111, 20, 9, 430, 790),
  sh(T.hcl, SL(0.2, 0.4), 114, -14, 10, 430, 790),
  sh(T.ph3 - 0.1, SL(0, 1.2), 88, 4, 14),
  sh(E(3) + 0.1, SL(0, 1.5), 90, -8, 14),
  // s4: Bản 3, lớp chắn nhầy
  sh(S(4) + 0.9, SL(0, 3.0), 90, 8, 16),
  sh(T.mucus4, SL(1.2, 3.3), 108, 24, 12),
  sh(T.bic4, SL(-0.6, 3.3), 111, -10, 10),
  sh(T.near4, SL(1.5, 3.1), 122, -26, 8, 440, 800),
  sh(T.lumen4 - 0.3, SL(0.5, 3.6), 95, 14, 12),
  sh(E(4) + 0.1, SL(0, 3.8), 90, -6, 14),
  // s5: Bản 4, mối nối kín (cận vào đường nối giữa hai tế bào lót)
  sh(S(5) + 0.9, SL(1.5, 2.9), 114, -18, 12, 440, 800),
  sh(T.join5 - 0.2, SL(1.2, 2.8), 140, 6, 10, 440, 790),
  sh(T.acid5 - 0.2, SL(1.5, 3.0), 140, 24, 8, 440, 790),
  sh(E(5) + 0.1, SL(1.5, 3.0), 120, 10, 10, 440, 800),
  // s6: Bản 5, lớp lót thay mới
  sh(S(6) + 0.9, SL(-2.5, 1.8), 100, 14, 12),
  sh(T.stem6, SL(-2.7, 1.6), 122, 16, 10, 440, 790),
  sh(T.push6, SL(-1.9, 2.4), 125, -16, 10, 440, 790),
  sh(T.fast6 - 0.2, SL(-1.5, 2.5), 100, 8, 14),
  sh(E(6) + 0.1, SL(-1.2, 2.4), 95, -6, 14),
  // s7: Bản 6, prostaglandin
  sh(S(7) + 0.9, SL(0, 1.3), 90, -16, 14),
  sh(T.body7, SL(0, 1.6), 96, 12, 12),
  sh(T.mucus7, SL(0.5, 2.6), 106, 26, 12),
  sh(T.blood7, SL(1.2, -0.3), 95, -14, 12),
  sh(E(7) + 0.1, SL(0, 0.8), 85, 6, 14),
  // s8: xong, xoay quanh cả lát cắt
  sh(S(8) + 0.9, SL(0, -0.4, 0.8), 84, -34, 20, 450, 830),
  sh(T.four8, SL(0, -0.4, 0.8), 84, 8, 22, 450, 830),
  sh(T.tight8, SL(0, -0.2, 0.8), 86, 34, 20, 450, 830),
  sh(E(8) + 0.2, SL(0, 0.2, 0.8), 86, 10, 18, 450, 830),
  // s9: lá chắn yếu đi (HP và thuốc)
  sh(S(9) + 0.9, SL(0, 3.4), 90, -10, 14),
  sh(T.hp9 - 0.3, SL(-0.4, 3.8), 110, 14, 12, 440, 800),
  sh(T.drug9 - 0.2, SL(1.2, 4.6), 95, -10, 12, 440, 800),
  sh(E(9) + 0.1, SL(0.5, 3.6), 95, 6, 12),
  // s10: cơ chế làm yếu
  sh(S(10) + 0.9, SL(0, 3.4), 100, 14, 12),
  sh(T.block10, SL(1.2, 3.6), 106, -12, 12),
  sh(T.weak10 - 0.2, SL(0, 3.2), 96, 8, 14),
  sh(E(10) + 0.1, SL(0, 3.2), 96, -4, 14),
  // s11: loét, cận vào chỗ tổn thương (không lùi ra cơ quan, chỉ bay nhanh ở cuối cảnh)
  sh(S(11) + 0.9, SL(0, 3.0), 100, -8, 12),
  sh(T.hurt11, SL(0, 2.3), 114, 12, 12, 440, 800),
  sh(T.ulcer11, SL(0, 2.0), 140, -14, 10, 440, 790),
  sh(T.stomachW, SL(0, 2.0), 140, 6, 9, 440, 790),
  sh(S(12) - 0.3, SL(0, 2.0), 140, 10, 9, 440, 790),
  sh(S(12) + 0.05, MID, 22, 0, 12, 540, 900),
  sh(S(12) + 0.8, O, 41, -22, 8, 380, 1040),
  // s12 đến s14: cơ quan thật, dưới các thẻ chữ
  sh(S(13), O, 41, -8, 8, 380, 1040),
  sh(S(14), O, 41, 8, 8, 380, 1040),
  sh(E(14) - 0.45, O, 41, 18, 8, 380, 1040),
  // s15: quay lại câu hỏi ban đầu, bay vào lát cắt lần nữa
  sh(S(15) + 0.15, MID, 22, 0, 12, 540, 900),
  sh(S(15) + 1.45, SL(0, 3.0), 90, 8, 14),
  sh(T.mucus15, SL(0.8, 3.3), 108, 24, 12),
  sh(T.tight15 - 0.2, SL(1.5, 2.9), 130, -16, 10, 440, 800),
  sh(T.renew15 - 0.2, SL(-1.6, 2.5), 106, 12, 12),
  sh(T.pg15, SL(0, 1.3), 90, -12, 14),
  sh(T.pg15 + 1.0, SL(0, 1.3), 90, 6, 14),
  // ra lại cơ quan cho màn kết
  sh(E(15) + 0.2, MID, 22, 0, 12, 540, 900),
  sh(S(16) + 1.0, O, 48, -10, 8, 540, 870),
  sh(E(16) + 0.5, O, 50, 20, 8, 540, 870),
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
