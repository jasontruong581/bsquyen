/* Bố cục hình học của V040. Hai "sân khấu" trong cùng một cảnh 3D:
   - cơ quan: mô hình thật BodyParts3D (dạ dày, thực quản, tá tràng, cm) đặt ở gốc toạ độ;
   - lát cắt thành dạ dày (hình minh hoạ vẽ bằng mã lệnh, to hơn thật): một khối dày 1,2 đơn vị ở phần niêm mạc, các lớp cơ nhô dần về phía máy quay thành bậc thang
     để thấy hướng sợi của từng lớp. Đặt lệch SLAB_X theo trục X để máy quay bay qua lại giữa hai sân khấu.
   Trục lát cắt: X sang phải, Y lên (phía lòng dạ dày), Z ra phía máy quay. */
export const SLAB_X = 32;
export type V3 = [number, number, number];

/** Chuyển toạ độ cục bộ của lát cắt sang thế giới */
export const slab = (x: number, y: number, z: number): V3 => [SLAB_X + x, y, z];

export const HALF_W = 4.5; // lát cắt rộng x ∈ [-4,5; 4,5]
export const ZB = -1.2; // mặt sau
export const ZF = 0; // mặt trước của phần niêm mạc
export const ZC = (ZB + ZF) / 2;

/** Các lớp, [đáy, đỉnh] theo Y; zf = mặt trước (các lớp cơ nhô ra) */
export const LAYERS = {
  serosa: {y: [-5.7, -5.4], zf: 4.2},
  lon: {y: [-5.4, -4.5], zf: 3.6},
  circ: {y: [-4.5, -3.6], zf: 2.4},
  obl: {y: [-3.6, -2.7], zf: 1.2},
  sub: {y: [-2.7, -1.9], zf: ZF},
  muc: {y: [-1.9, 1.9], zf: ZF},
  epi: {y: [1.9, 2.9], zf: ZF},
  mucus: {y: [2.9, 3.7], zf: ZF},
} as const;
export const MUCUS_TOP = 3.7;
export const SURFACE_Y = 2.9;

/** Tuyến vị: ba ống đứng, miệng mở ra mặt trong dạ dày qua các hố giữa các tế bào lót */
export const GLANDS = [-3, 0, 3];
export const GLAND_R = 0.52;
export const GLAND_Y = [-1.7, 1.9] as const;
/** Tế bào thành (xanh tím), tế bào chính (nâu nhạt, đáy tuyến), tế bào nhầy cổ tuyến (hổ phách), tế bào mầm (xanh lá, vùng cổ tuyến) */
export const PARIETAL = [
  {y: 0.85, dx: -0.3},
  {y: 0.3, dx: 0.3},
  {y: -0.3, dx: -0.3},
  {y: -0.9, dx: 0.3},
];
export const CHIEF = [
  {y: -1.35, dx: -0.2},
  {y: -1.35, dx: 0.2},
];
export const STEM = [
  {y: 1.5, dx: -0.3},
  {y: 1.5, dx: 0.3},
];

/** Tế bào lót mặt trong: giữa các hố (x = -3, 0, 3) */
export const CELLS = [-3.95, -2.05, -0.95, 0.95, 2.05, 3.95].map((x) => ({x, w: 1.1}));
/** Đường nối giữa hai tế bào lót kề nhau (mối nối chặt) và mép hố */
export const SEAMS = [-1.5, 1.5];
export const LIPS = [-3.4, -2.6, -0.4, 0.4, 2.6, 3.4];

/** Cơ quan (cm): dạ dày thật quanh gốc, thực quản vào từ trên, tá tràng ra phía trái màn hình */
export const ORGAN_TARGET: V3 = [-1.8, -1.5, 0];
