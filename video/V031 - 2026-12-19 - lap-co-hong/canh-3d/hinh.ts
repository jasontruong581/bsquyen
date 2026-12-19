/* Đường đi và hình dựng bằng code của V031 (hình minh hoạ): đường tâm thực quản và khí quản (đo từ mô hình BodyParts3D, trung bình đỉnh theo từng đoạn 2,5 cm),
   đường đi của miếng ăn và của hạt không khí, vòng sụn hình chữ C của khí quản, vòng cơ cuối thực quản, sóng nhu động.
   Toạ độ cm theo hệ trục của file .glb: X sang trái người, Y lên, Z ra trước, gốc giữa thanh quản (ngang sụn nhẫn). */
import * as THREE from 'three';

export type V3 = [number, number, number];

export const curve = (pts: V3[]) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.5);

/** Đường tâm thực quản (từ miệng thực quản xuống tâm vị dạ dày) */
export const ESO_PTS: V3[] = [
  [-0.13, 0.5, -1.05], [-0.03, -2.7, -1.39], [0.09, -5.2, -1.79], [-0.02, -7.7, -2.36], [0.0, -10.2, -3.13], [-0.11, -12.7, -3.41],
  [0.14, -15.2, -3.44], [0.06, -17.7, -3.23], [0.16, -20.2, -2.73], [0.49, -22.7, -1.69], [0.64, -25.2, -0.3], [1.62, -27.7, 1.1],
];
export const ESO = curve(ESO_PTS);
/** Đường tâm khí quản, từ sụn nhẫn tới chỗ chia hai phế quản gốc */
export const TRACH_PTS: V3[] = [[-0.1, -0.9, -0.38], [-0.1, -3.2, -0.54], [-0.16, -5.7, -0.96], [-0.09, -8.2, -1.46], [-0.04, -10.7, -1.92], [-0.04, -11.5, -2.0]];
export const TRACH = curve(TRACH_PTS);

/** Miếng ăn: từ lưỡi, về phía họng, qua sau thanh quản rồi vào thực quản (x lệch vào nửa còn lại sau mặt cắt để nhìn thấy) */
const XS = -0.22;
export const FOOD_HEAD: V3[] = [[XS, 5.7, 5.2], [XS, 6.2, 3.2], [XS, 5.4, 0.8], [XS, 3.6, -0.3], [XS, 1.6, -0.75], [XS, 0.1, -1.0]];
export const FOOD = curve([...FOOD_HEAD, ...ESO_PTS.slice(1).map((p): V3 => [Math.min(XS, p[0] - 0.3), p[1], p[2]])]);
const FOOD_LEN = FOOD.getLength();
const headLen = curve(FOOD_HEAD).getLength();
/** Mốc theo chiều dài đường FOOD (0..1): hết miệng, hết họng */
export const FOOD_U = {mouthEnd: 2.2 / FOOD_LEN, pharEnd: headLen / FOOD_LEN};

/** Hạt không khí: vào miệng, qua họng và nắp thanh quản, khe giữa hai dây thanh, xuống khí quản */
export const AIR = curve([[XS, 7.5, 7.2], [XS, 7.3, 4.0], [XS, 6.4, 0.9], [XS, 4.0, -0.1], [XS, 2.0, 0.0], [XS, 0.45, 0.3], [XS, -1.0, -0.38], [XS, -3.2, -0.54], [XS, -5.7, -0.96], [XS, -8.2, -1.46], [XS, -10.7, -1.92]]);

/* ---------- vòng sụn hình chữ C của khí quản (vẽ) ---------- */
export const RING_YS = [-1.2, -2.3, -3.4, -4.5, -5.6, -6.7, -7.8, -8.9, -10.0];
export const ringGeo = () => {
  const gap = 1.35; // rad, chỗ hở quay ra sau (về phía thực quản)
  const g = new THREE.TorusGeometry(1.18, 0.14, 8, 30, Math.PI * 2 - gap);
  g.rotateZ(-Math.PI / 2 + gap / 2); // khe hở đối xứng quanh -Z sau khi nằm ngang
  g.rotateX(Math.PI / 2);
  return g;
};
export const ringCenter = (y: number): V3 => {
  const p = TRACH.getPointAt(Math.min(1, Math.max(0, (-0.9 - y) / 10.6)));
  return [p.x, y, p.z];
};

/* ---------- vòng cơ cuối thực quản (vẽ) và vòng sóng nhu động: vòng đặt vuông góc với thực quản tại vị trí u (0..1) ---------- */
export const SPH_LOWER_U = 0.985;
const Z_AXIS = new THREE.Vector3(0, 0, 1);
export const esoFrame = (u: number) => {
  const c = Math.min(1, Math.max(0, u));
  const p = ESO.getPointAt(c);
  const tan = ESO.getTangentAt(c).normalize();
  return {p, q: new THREE.Quaternion().setFromUnitVectors(Z_AXIS, tan)};
};
