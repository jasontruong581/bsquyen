/* Hình dựng bằng code của V032 (hình minh hoạ): đường đi của dịch tuỵ và dịch mật, các chấm "tiểu đảo" rải trong tuỵ, bàn đóng vai "kính lúp" phóng to
   (tiểu đảo, tế bào, đường, insulin, glucagon, cửa tế bào; men cắt thức ăn), đường tâm các cơ quan thật đo từ mô hình BodyParts3D
   (toạ độ cm theo hệ trục của file tuy-day-du.glb: X sang trái người, Y lên, Z ra trước, gốc giữa tuỵ). */
import * as THREE from 'three';

export type V3 = [number, number, number];
const v3 = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
export const curve = (pts: V3[], tension = 0.5) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', tension);

/* ---------- đường tâm các cơ quan thật (đo từ mô hình, cm) ---------- */
/** Đường tâm tuỵ từ đầu (bên phải người) tới đuôi (gần lách) */
export const PANCREAS_AXIS = curve([[-5.2, -0.9, 0.6], [-3.1, -1.0, 1.2], [-0.9, 0.7, 1.35], [1.0, 1.4, 0.05], [2.9, 2.1, -1.0], [5.0, 2.8, -1.8]]);
/** Ống tuỵ chính: từ đuôi về đầu rồi đổ vào tá tràng */
export const DUCT_PATH = curve([[4.5, 2.17, -1.71], [3.11, 1.81, -1.14], [0.9, 1.41, 0.53], [-1.09, 0.75, 1.65], [-3.18, 0.05, 1.51], [-4.65, -0.77, 0.7], [-5.3, -2.0, 0.1], [-5.7, -3.3, 0.2]]);
/** Dịch mật: từ túi mật xuống ống mật chủ rồi cùng đổ vào tá tràng */
export const BILE_PATH = curve([[-3.57, 6.29, 2.16], [-3.3, 4.2, 1.6], [-4.0, 2.0, 0.9], [-4.8, 0.0, 0.4], [-5.3, -2.0, 0.05], [-5.7, -3.3, 0.2]]);
/** Glucagon "nhắn" gan: từ thân tuỵ lên gan (đường vẽ minh hoạ, không phải mạch thật) */
export const TO_LIVER = curve([[-0.5, 1.2, 1.6], [-2.0, 3.6, 3.0], [-4.5, 6.2, 3.6], [-7.6, 6.8, 3.0], [-9.4, 5.4, 1.4]]);
/** Đường từ gan trở lại dòng máu (đường vẽ minh hoạ) */
export const FROM_LIVER = curve([[-9.4, 4.6, 1.8], [-7.6, 2.0, 3.4], [-4.4, -1.6, 3.8], [-0.5, -2.4, 3.4], [3.6, -1.4, 2.4]]);
/** Điểm đặt kính lúp tiểu đảo (trước thân tuỵ) và kính lúp men cắt thức ăn (trước tá tràng) */
export const STAGE_I = v3(0.3, 0.9, 4.2);
export const STAGE_E = v3(-4.3, -2.4, 4.8);
export const LIVER_C = v3(-8.0, 4.8, 0.2);
export const SPLEEN_C = v3(7.4, 4.2, -2.8);
export const STOMACH_C = v3(2.4, 5.7, 2.0);
export const DUODENUM_C = v3(-3.2, -1.1, 1.2);
export const GALLBLADDER_C = v3(-6.0, 2.8, 3.5);

/* ---------- chấm "tiểu đảo" rải trong tuỵ (mỗi chấm đại diện cho một cụm; hình minh hoạ) ---------- */
export const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const ISLET_DOTS: {p: THREE.Vector3; r: number; ph: number}[] = Array.from({length: 46}, (_, i) => {
  const u = 0.04 + 0.92 * ((i * 0.618034) % 1);
  const c = PANCREAS_AXIS.getPointAt(u);
  return {p: c.clone().add(v3((hash(i + 1) - 0.5) * 0.9, (hash(i + 7) - 0.5) * 1.1, (hash(i + 13) - 0.5) * 1.1)), r: 0.1 + 0.07 * hash(i + 21), ph: hash(i + 31) * 6.28};
});

/* ---------- kính lúp: hệ toạ độ cục bộ, đơn vị tuỳ ý; nhóm được thu nhỏ 0,1 cm/đơn vị khi đặt vào cảnh ---------- */
export const STAGE_SCALE = 0.1;
export const DISC_R = 6.9;

/** Tiểu đảo phóng to: cụm các tế bào (beta nhiều nhất, an-pha, còn lại) quanh tâm */
export type Cell = {p: V3; r: number; kind: 'beta' | 'alpha' | 'other'};
export const ISLET_C: V3 = [-1.4, 0.9, 0];
export const ISLET_R = 3.0;
export const CELLS: Cell[] = (() => {
  // ném điểm ngẫu nhiên (cố định theo hash) vào khối elip, nhận điểm nào không đè lên các tế bào đã có
  const out: Cell[] = [];
  const N = 58;
  for (let k = 0; k < 6000 && out.length < N; k++) {
    const x = (hash(k * 3 + 1) * 2 - 1) * ISLET_R;
    const y = (hash(k * 3 + 2) * 2 - 1) * ISLET_R;
    const z = (hash(k * 3 + 3) * 2 - 1) * ISLET_R;
    if (x * x + y * y + z * z > ISLET_R * ISLET_R) continue;
    const p: V3 = [ISLET_C[0] + x * 1.05, ISLET_C[1] + y * 0.92, ISLET_C[2] + z * 0.7];
    if (out.some((o) => Math.hypot(o.p[0] - p[0], o.p[1] - p[1], o.p[2] - p[2]) < 1.12)) continue;
    const h = hash(out.length + 5);
    out.push({p, r: 0.62 + 0.14 * hash(out.length + 9), kind: h < 0.56 ? 'beta' : h < 0.84 ? 'alpha' : 'other'});
  }
  return out;
})();
/** Mạch máu nhỏ chạy sát tiểu đảo (trái dưới tới phải trên); hạt đường chạy dọc mạch này */
export const CAPILLARY = curve([[-7.0, -4.2, 0.4], [-4.0, -3.8, 0.8], [-0.6, -3.5, 1.0], [2.8, -2.7, 0.8], [5.0, -0.6, 0.4], [7.0, 1.6, 0.2]]);
export const CAP_R = 0.62;
/** Điểm trên mạch gần nhất với một tế bào (để hạt insulin / glucagon rơi vào mạch) */
export const capillaryNear = (p: V3) => {
  let best = 0;
  let bd = 1e9;
  for (let i = 0; i <= 60; i++) {
    const q = CAPILLARY.getPoint(i / 60);
    const d = q.distanceTo(new THREE.Vector3(...p));
    if (d < bd) {
      bd = d;
      best = i / 60;
    }
  }
  return best;
};

/** Cảnh cửa tế bào: máu bên trái, tường tế bào ở giữa có cửa, nội bào bên phải */
export const WALL_X = 1.0;
export const WALL_W = 1.3;
export const DOOR_H = 3.6;
export const BLOOD_CHANNEL = curve([[-6.8, 5.0, 0.2], [-5.0, 2.0, 0.3], [-3.5, 0.0, 0.3], [-3.2, -2.5, 0.3], [-4.2, -5.0, 0.2]]);

/** Cảnh men cắt thức ăn: ba khối thức ăn lớn (bột đường, chất béo, chất đạm) và nơi men rơi vào */
export type Food = {id: 'carb' | 'fat' | 'protein'; p: V3; r: number; color: string; pieces: number};
export const FOODS: Food[] = [
  {id: 'carb', p: [-3.4, 2.7, 0.2], r: 1.55, color: '#F5A540', pieces: 7},
  {id: 'fat', p: [2.5, 3.0, 0.2], r: 1.55, color: '#FFE066', pieces: 7},
  {id: 'protein', p: [-0.3, -2.9, 0.2], r: 1.55, color: '#E0607A', pieces: 7},
];
export const ENZYME_FROM: V3 = [4.6, 4.9, 0.6];

/* ---------- hình ống ---------- */
export const tube = (c: THREE.Curve<THREE.Vector3>, radius: number, seg = 120, radial = 10) => new THREE.TubeGeometry(c, seg, radius, radial, false);
