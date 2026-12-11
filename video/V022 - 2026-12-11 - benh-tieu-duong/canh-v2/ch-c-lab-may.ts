/* Mốc, máy quay và trạng thái thuần (không React) của Chương 5 "Chẩn đoán" (khe C). Mọi giây là giây TUYỆT ĐỐI trong video, lấy từ lời đọc (tuKhoa theo chỉ mục chữ).
   Thế giới: con phố sáng sớm kéo dài sang phải; mỗi cách chẩn đoán là một "trạm xét nghiệm" ven đường, máy quay lia dọc phố nối các trạm (không cắt).
   Có test: ch-c-lab-may.test.ts. */
import {lerp, makeCamera, smooth} from '../../src/dai/the-gioi';
import {canh, tuKhoa} from './moc-day-du';

const giay = (id: string) => canh.find((c) => c.id === id)!.batDau;
const cuoi = (id: string) => canh.find((c) => c.id === id)!.hetCanh;

export const T5 = {
  dau: giay('c5-1'),
  het: cuoi('c5-7'),
  c52: giay('c5-2'),
  c53: giay('c5-3'),
  c54: giay('c5-4'),
  c55: giay('c5-5'),
  c56: giay('c5-6'),
  c57: giay('c5-7'),
  // c5-1: "Theo Hiệp hội Đái tháo đường Hoa Kỳ, có ba cách chính"
  ada: tuKhoa('c5-1', 9),
  ba: tuKhoa('c5-1', 18),
  // c5-2: đường huyết lúc đói
  doi: tuKhoa('c5-2', 0),
  gio8: tuKhoa('c5-2', 5),
  so126: tuKhoa('c5-2', 12),
  // c5-3: HbA1c
  hba1c: tuKhoa('c5-3', 3),
  so65: tuKhoa('c5-3', 5),
  // c5-4: sau 2 giờ, 75 gam glucose, 200
  sau2: tuKhoa('c5-4', 4),
  g75: tuKhoa('c5-4', 10),
  so200: tuKhoa('c5-4', 14),
  // c5-5: hai kết quả bất thường
  hai: tuKhoa('c5-5', 8),
  batThuong: tuKhoa('c5-5', 11),
  // c5-6: vùng giữa
  vungGiua: tuKhoa('c5-6', 6),
  hba1c2: tuKhoa('c5-6', 10),
  so57: tuKhoa('c5-6', 12),
  so64: tuKhoa('c5-6', 14),
  tien: tuKhoa('c5-6', 18),
  day: tuKhoa('c5-6', 21),
  thay: tuKhoa('c5-6', 24),
  cham: tuKhoa('c5-6', 31),
  // c5-7: tầm soát
  tuoi35: tuKhoa('c5-7', 4),
  moi3: tuKhoa('c5-7', 15),
  thuaCan: tuKhoa('c5-7', 19),
  goc: tuKhoa('c5-7', 29),
  bmi: tuKhoa('c5-7', 32),
  som: tuKhoa('c5-7', 39),
};

/** vị trí x (thế giới) của các trạm và vật */
export const X5 = {
  rack: 650,
  tram1: 1500,
  tram2: 2500,
  tram3: 3500,
  bang: 4500,
  dongHo: 5500,
  nga: 6600,
  bien35: 7500,
  lich: 8200,
  can: 8950,
  goc: 9700,
};
export const Y_SAN = 800;
/** tâm đồng hồ đo của mỗi trạm, lệch phải so với tâm trạm */
export const DH_LECH = 170;

/** vị trí kim 0..1 theo vùng (0 xanh, 0,4 vàng, 0,7 đỏ); luôn dao động nhẹ để đồng hồ "sống" */
const dao = (t: number, a = 0.012) => a * Math.sin(t * 2.3) + a * 0.6 * Math.sin(t * 5.1 + 1);
const keo = (t: number, t0: number, t1: number, k0: number, k1: number) => lerp(k0, k1, smooth((t - t0) / (t1 - t0)));
export const kimTram = (t: number, t0: number, k1 = 0.86) => keo(t, t0 - 0.05, t0 + 0.95, 0.22, k1) + dao(t);
export const kimDoi = (t: number) => kimTram(t, T5.so126);
export const kimHba = (t: number) => kimTram(t, T5.so65 + 0.1);
export const kimSau2 = (t: number) => kimTram(t, T5.so200);
/** đồng hồ lớn ở c5-6: từ vùng xanh lên vùng giữa theo "5,7 đến 6,4", dừng giữa vùng vàng */
export const kimLon = (t: number) => {
  const a = keo(t, T5.hba1c2 + 0.3, T5.so64 + 0.9, 0.12, 0.55);
  const lac = (1 - smooth((t - (T5.tien - 0.4)) / 1.0)) * 0.02 * Math.sin((t - T5.hba1c2) * 3.1);
  return a + lac + dao(t, 0.006);
};

/** đồng hồ giờ: góc quét 0..1 của kim giờ theo lời */
export const quetGio8 = (t: number) => smooth((t - (T5.gio8 - 0.1)) / 2.0);
export const quetGio2 = (t: number) => smooth((t - (T5.sau2 - 0.1)) / 1.0);

/* ---------- máy quay ---------- */
export const CAM5_HOME = {x: 960, y: 540};
export const camPho5 = makeCamera([
  [256.04, 560, 600, 1.1],
  [259.0, 850, 600, 1.16],
  [261.0, 1160, 590, 1.2],
  [263.4, 1480, 585, 1.26],
  [265.3, 1640, 585, 1.3],
  [267.0, 1770, 585, 1.3],
  [269.0, 2560, 585, 1.28],
  [270.8, 2690, 585, 1.3],
  [272.9, 3560, 585, 1.26],
  [275.0, 3680, 585, 1.3],
  [277.4, 3830, 585, 1.3],
  [279.4, 4500, 585, 1.2],
  [281.6, 4640, 585, 1.22],
  [283.6, 5700, 520, 1.1],
  [286.0, 5800, 520, 1.2],
  [287.6, 5890, 520, 1.27],
  [289.2, 5990, 520, 1.2],
  [291.0, 6500, 560, 1.1],
  [293.6, 6950, 560, 1.05],
  [294.9, 7400, 560, 1.05],
  [297.4, 8150, 580, 1.08],
  [298.9, 8900, 580, 1.08],
  [301.3, 9650, 580, 1.08],
  [304.4, 9800, 580, 1.0],
  [T5.het, 10080, 580, 0.94],
]);

/** khoảng sống của các nhãn nổi (không tính bảng hiệu trạm và dòng nguồn): dùng cho test "tối đa 2 nhãn cùng lúc" */
export const NHAN5 = [
  {ten: 'itNhat8', tu: T5.gio8 - 0.1, den: T5.so126 + 0.6},
  {ten: 'g75', tu: T5.g75 - 0.15, den: T5.so200 + 1.2},
  {ten: 'haiKetQua', tu: T5.hai - 0.2, den: T5.c56 - 0.1},
  {ten: 'tien', tu: T5.tien - 0.1, den: T5.day + 1.2},
];

export const T_NGUON = {tu: T5.ada - 0.1, den: T5.c55 - 0.2};




