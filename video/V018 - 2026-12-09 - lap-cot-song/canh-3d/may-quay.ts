/* Camera một mạch của V018 (spline Hermite đơn điệu thay cho spline cardinal của camera-hermite.ts, thêm hai kênh: nghiêng khung hình `roll` và độ nâng điểm nhìn `lift`).
   Nghiêng khung hình cho cột sống nằm chéo, lấp kín bề ngang khung 1080 ở các cảnh toàn thân; cảnh gần thì để dựng đứng.
   Mỗi mốc: [t, phương vị (độ), góc nâng (độ), khoảng cách, x, y, z của điểm nhìn, nghiêng (độ), nâng điểm nhìn (0,26 = điểm nhìn ở y≈710 trên khung 1920)].
   Điểm nhìn tính theo toạ độ cột sống (y = 0 ở đỉnh, âm xuống dưới). Mốc lặp liền nhau để camera đứng yên. */
import * as THREE from 'three';
import {SPECS, SAC_Y, V} from './cot-song';
import {S, T} from './moc';

export type CamKey = [number, number, number, number, number, number, number, number, number];
const FOV = 32;
const CH = 8;

/* Nội suy Hermite đơn điệu (Fritsch-Butland) cho từng kênh: trơn, không vọt quá mốc khi mốc kế tiếp xa nhau, và đứng yên ở các mốc lặp liền nhau. */
const tangentCache = new WeakMap<CamKey[], number[][]>();
const tangentsOf = (keys: CamKey[]) => {
  let tg = tangentCache.get(keys);
  if (tg) return tg;
  const n = keys.length;
  tg = [];
  for (let c = 1; c <= CH; c++) {
    const h: number[] = [];
    const d: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      h.push(keys[i + 1][0] - keys[i][0]);
      d.push((keys[i + 1][c] - keys[i][c]) / h[i]);
    }
    const m: number[] = new Array(n).fill(0);
    m[0] = d[0];
    m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) {
      if (d[i - 1] * d[i] <= 0) m[i] = 0;
      else m[i] = (3 * (h[i - 1] + h[i])) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]);
    }
    tg.push(m);
  }
  tangentCache.set(keys, tg);
  return tg;
};

const spline = (keys: CamKey[], t: number): number[] => {
  const n = keys.length;
  if (t <= keys[0][0]) return keys[0].slice(1);
  if (t >= keys[n - 1][0]) return keys[n - 1].slice(1);
  let i = 0;
  while (t > keys[i + 1][0]) i++;
  const k1 = keys[i];
  const k2 = keys[i + 1];
  const h = k2[0] - k1[0];
  const u = (t - k1[0]) / h;
  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;
  const tg = tangentsOf(keys);
  const out: number[] = [];
  for (let c = 1; c <= CH; c++) out.push(h00 * k1[c] + h10 * h * tg[c - 1][i] + h01 * k2[c] + h11 * h * tg[c - 1][i + 1]);
  return out;
};
const k = (t: number, az: number, el: number, d: number, tg: readonly [number, number, number], roll = 0, lift = 0.26): CamKey => [t, az, el, d, tg[0], tg[1], tg[2], roll, lift];

/* điểm nhìn thường dùng (toạ độ cột sống) */
const p = (y: number, z = 0.3, x = 0) => [x, y, z] as const;
const MASC = p(-13.4, 1.2);
const OVER = p(-13.2, 0.4);
const NECK = p(-2.6, 0.8);
const THOR = p(-10.0, -0.5);
const LUMB = p(-19.0, 1.4);
const SACR = p(SAC_Y - 0.2, 0);
const L1Y = SPECS[19].y;
const ROLL = 58;

const KEYS: CamKey[] = [
  // s1, s2: một đốt sống đứng một mình ở giữa khung
  k(0, -10, 5, 17, MASC),
  k(3.4, -4, 5, 16.5, MASC),
  k(S(2) + 2.5, 10, 6, 16, MASC),
  k(T.cannot + 1.0, 22, 6, 15, MASC),
  k(S(3) + 0.2, 10, 6, 15, MASC),
  // s3: lùi ra xem cả chồng 24 đốt, nghiêng chéo cho vừa bề ngang
  k(S(3) + 1.0, 4, 8, 38, OVER, 16),
  k(T.n24 + 1.4, 6, 8, 88, p(-13.2, 0.4, 2.5), ROLL),
  k(T.n12, 14, 7, 88, p(-13.2, 0.4, 2.5), ROLL),
  k(S(4) - 0.1, 20, 7, 87, p(-13.2, 0.4, 2.5), ROLL),
  // s4: áp sát vùng thắt lưng khi xương cọ vào xương, rồi đĩa đệm chèn vào
  k(S(4) + 0.9, 20, 6, 32, p(-14.5, 1.0), 24),
  k(T.disc - 2.8, 22, 6, 32, p(-14.5, 1.0), 24),
  k(T.disc - 0.8, 24, 6, 30, LUMB, 24),
  k(T.disc + 0.6, 30, 6, 38, p(-18.4, 1.4, 1.9), 14),
  k(S(5) - 0.2, 30, 6, 38, p(-18.4, 1.4, 1.9), 14),
  // s5: nhìn ngang để thấy đĩa thắt lưng dày, rồi lên cổ thấy đĩa mỏng
  k(S(5) + 0.6, 78, 3, 24, p(-19.2, 1.4), 18),
  k(T.thick + 0.5, 82, 3, 24, p(-19.2, 1.4), 18),
  k(T.neckDisc - 0.1, 82, 3, 16, NECK, 12),
  k(S(6) - 0.2, 80, 3, 16, NECK, 12),
  // s6: xương cùng, xương cụt
  k(S(6) + 0.8, 26, 6, 27, SACR, 18),
  k(T.coccyx + 0.5, 22, 6, 23, p(SAC_Y - 0.9, 0), 16),
  k(T.base - 0.3, 34, 7, 26, p(SAC_Y + 0.3, 0), 16),
  k(S(7) - 0.2, 50, 5, 78, OVER, 48),
  // s7: cột thẳng → nhìn nghiêng thấy đường cong chữ S
  k(S(7) + 1.0, 80, 3, 66, OVER, 38),
  k(T.letterS + 0.3, 88, 2, 62, OVER, 40),
  k(S(8) - 0.2, 88, 2, 60, OVER, 40),
  // s8: dây chằng chạy từ trên xuống
  k(S(8) + 0.6, 62, 8, 36, p(-5.0, 0.8), 22),
  k(T.back, 42, 8, 38, p(-13.0, 0.6), 22),
  k(S(9) - 0.2, 40, 8, 44, p(-17.0, 0.8), 22),
  // s9: cơ lưng (nhìn từ phía sau), cơ bụng (vòng ra phía trước)
  k(S(9) + 0.8, -128, 10, 50, p(-14.0, -1.0), 28),
  k(T.muscles + 0.6, -118, 10, 50, p(-14.0, -1.0), 28),
  k(T.hug - 0.2, -40, 10, 54, p(-14.0, 2.0), 24),
  k(T.hug + 1.2, 38, 8, 56, p(-14.0, 2.5), 24),
  k(S(10) - 0.3, 50, 8, 56, p(-14.0, 2.5), 24),
  // s10: ống sống, tủy sống chạy xuống tới L1
  k(S(10) + 0.6, 30, 6, 34, p(-8.0, 0.8), 10),
  k(T.cord + 2.4, 20, 6, 34, p(-8.0, 0.8), 10),
  k(T.endL1 + 0.4, 18, 6, 22, p(L1Y + 1.0, 0.8), 8),
  k(S(11) - 0.1, 16, 6, 21, p(L1Y + 0.5, 0.8), 8),
  // s11: 31 cặp rễ thần kinh, quét từ cổ xuống thắt lưng
  k(S(11) + 0.3, 36, 6, 20, p(-3.6, 0.8), 12),
  k(T.n31 + 1.4, 22, 6, 24, p(-9.0, 0.8), 12),
  k(T.gap + 1.5, -18, 6, 27, p(-16.0, 0.8), 12),
  k(S(12) - 0.1, -10, 8, 34, p(-14.0, 0.8), 18),
  // s12: toàn cảnh nằm chéo cho bảng số liệu ở nửa dưới
  k(S(12) + 1.5, 6, 8, 98, p(-13.2, 0.4, 2.8), 62, 0.43),
  k(T.common + 2.0, -8, 8, 98, p(-13.2, 0.4, 2.8), 62, 0.43),
  k(S(13) - 0.2, -6, 8, 98, p(-13.2, 0.4, 2.8), 62, 0.43),
  // s13: nhìn ngang để thấy gù lưng rồi đứng thẳng lại
  k(S(13) + 1.0, 58, 4, 52, p(-13.4, 0.2), 30, 0.3),
  k(T.badPosture + 1.2, 80, 3, 50, p(-13.4, 0.2), 30, 0.3),
  k(T.standUp + 1.0, 84, 3, 50, p(-13.4, 0.2), 30, 0.3),
  k(S(14) - 0.2, 70, 4, 56, p(-13.4, 0.2), 38, 0.3),
  // s14: lùi lại, bảng "đi khám" ở nửa dưới
  k(S(14) + 0.8, 40, 6, 98, p(-13.2, 0.4, 2.8), 62, 0.43),
  k(T.party - 0.4, 30, 6, 98, p(-13.2, 0.4, 2.8), 62, 0.43),
  // s15: chúc mừng
  k(T.party + 1.2, 12, 8, 98, p(-13.2, 0.4, 2.8), ROLL, 0.08),
  k(T.party + 9, -10, 8, 98, p(-13.2, 0.4, 2.8), ROLL, 0.08),
];

export const cameraAt = (t: number) => {
  const [az, el, d, tx, ty, tz, roll, lift] = spline(KEYS, t);
  const a = THREE.MathUtils.degToRad(az);
  const e = THREE.MathUtils.degToRad(el);
  const target = V(tx, ty, tz);
  const eye = target.clone().add(V(Math.sin(a) * Math.cos(e) * d, Math.sin(e) * d, Math.cos(a) * Math.cos(e) * d));
  const q0 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(eye, target, V(0, 1, 0)));
  const quat = q0.multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), THREE.MathUtils.degToRad(roll)));
  const up = V(0, 1, 0).applyQuaternion(quat);
  eye.addScaledVector(up, -lift * d * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
  return {eye, quat, fov: FOV, az: a};
};

/** Chiếu một điểm 3D lên màn hình 1080x1920 (cho lớp phủ 2D) */
const projCam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.03, 160);
export const project = (t: number, pt: THREE.Vector3) => {
  const c = cameraAt(t);
  projCam.position.copy(c.eye);
  projCam.quaternion.copy(c.quat);
  projCam.updateMatrixWorld(true);
  const v = pt.clone().project(projCam);
  return {x: (v.x * 0.5 + 0.5) * 1080, y: (1 - (v.y * 0.5 + 0.5)) * 1920};
};
