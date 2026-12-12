/* Hình học, mốc theo lời đọc và máy quay của "Phố gan có kho mỡ" (thế giới của Chương 1 và tranh phố đêm ở Chương 8) cho khe A.
   Toạ độ thế giới (px ở độ phóng 1, lớp chủ thể): sông mạch máu lòng y 720-1040; bờ bắc y 680 (đồi, nhà máy lọc, biển số liệu); hàng nhà gan ở bờ nam, chân tường y 1310; đường phố y 1330-1460.
   Mỗi nhà có một kho mỡ bên hông (lệch 0,92 w sang phải) nên khoảng cách nhà rộng hơn V023 (380 thay vì 330).
   Mọi hàm là hàm thuần của giây TUYỆT ĐỐI trong video (có test). */
import {makeCamera, smooth, type CamKey} from '../../src/dai/the-gioi';
import {chuongs, tuKhoa} from './moc-day-du';

export const HOME_PHO = {x: 1500, y: 700};

/* ---------- hàng nhà gan ---------- */
export const Y_NHA = 1310;
export const Y_DUONG = 1395;
export const Y_VIA = 1452;
export const SO_NHA = 20;
export const NHA = Array.from({length: SO_NHA}, (_, i) => ({i, x: 240 + 380 * i, w: [190, 206, 184, 200][i % 4]}));
/** nhà trong cận cảnh mở đầu Chương 1 (ô cửa sổ sáng đèn của tờ tranh ở cuối Chương 0) */
export const NHA_CAN = NHA[4];
/** nhà nhỏ của phố đêm: tối trước, sáng sau cùng ở câu "không đơn độc" */
export const NHA_NHO = 7;
export const W_NHA_NHO = 140;
/** nhà mệt nhẹ ở c1-2 ("thấy mệt") và nhà phủ hai biển tên ở c1-3 */
export const NHA_MET = 7;
export const NHA_BIEN = 11;

/** các toạ độ cố định khác */
export const XUONG_MAY = {x: 1130, y: 424};
/** biển gỗ có áo gile (c1-2), đứng ở khe giữa nhà 7 và nhà 8 */
export const BIEN_GILE = {x: 240 + 380 * 7.5, y: Y_VIA, w: 330, h: 520, chan: 120};
/** cột chỉ đường hai biển tên (c1-3) */
export const COT_TEN = {x: 4020, y: Y_VIA, cao: 520};
/** biển số liệu lớn trên đồi bờ bắc (c1-4) */
export const BIEN = {x: 4900, y: 330, w: 1500, h: 620};
export const TRAM = [5200, 5700, 6200];

/* ---------- mốc Chương 1 ---------- */
export const T1 = Math.round(chuongs[1].start * 30) / 30;
export const T2 = Math.round(chuongs[2].start * 30) / 30;
export const P = {
  // c1-1
  mo: tuKhoa('c1-1', 'mỡ'),
  quaNhieu: tuKhoa('c1-1', 'quá'),
  nhanGan: tuKhoa('c1-1', 'gan', 1),
  // c1-2
  khongCo: tuKhoa('c1-2', 'không'),
  neuCo: tuKhoa('c1-2', 'Nếu'),
  met: tuKhoa('c1-2', 'mệt'),
  vungBung: tuKhoa('c1-2', 'vùng'),
  phaiBen: tuKhoa('c1-2', 'phải'),
  // c1-3
  tenMoi: tuKhoa('c1-3', 'Tên', 0),
  masld: tuKhoa('c1-3', 'MASLD'),
  tenCu: tuKhoa('c1-3', 'Tên', 1),
  nafld: tuKhoa('c1-3', 'NAFLD'),
  haiTen: tuKhoa('c1-3', 'Hai'),
  cungMot: tuKhoa('c1-3', 'cùng'),
  // c1-4
  s25: tuKhoa('c1-4', '25'),
  s30: tuKhoa('c1-4', '30%'),
  nguoiLon: tuKhoa('c1-4', 'người'),
  gan: tuKhoa('c1-4', 'gan'),
  // c1-5
  tinTot: tuKhoa('c1-5', 'tin tốt'),
  tram1: tuKhoa('c1-5', 'tốt'),
  tram2: tuKhoa('c1-5', 'lối'),
  tram3: tuKhoa('c1-5', 'cải'),
  /** cuối lời Chương 1: phố đứng rồi co thành tờ giấy trên bàn (nối sang Chương 2) */
  dongBang: tuKhoa('c1-5', 'gan') + 0.6,
  coXong: T2 - 0.2,
};

/** Các khoảng sống của nhãn viết trên cảnh Chương 1 (để test đếm nhãn cùng lúc, tối đa 2): "Gan", "Thường không triệu chứng", hai biển tên, ba trạm */
export const KHOANG_NHAN_C1 = [
  [P.nhanGan, P.nhanGan + 1.5],
  [P.khongCo, P.khongCo + 2.2],
  [P.masld - 0.2, P.cungMot + 2.5],
  [P.nafld - 0.2, P.cungMot + 2.5],
  [P.tram1, P.tram1 + 1.6],
  [P.tram2, P.tram2 + 1.6],
  [P.tram3, P.tram3 + 1.5],
].map(([tu, den]) => ({tu, den}));

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const tien = (t: number, a: number, b: number) => smooth((t - a) / Math.max(1e-9, b - a));

/* ---------- máy quay Chương 1 ---------- */
const KHOA_PHO: CamKey[] = [
  // cận cảnh ô cửa sổ sáng đèn (đúng khung của tờ tranh ở cuối Chương 0), rồi lùi lên cao thấy cả phố
  [T1, NHA_CAN.x - 40, Y_NHA - 120, 2.45],
  [T1 + 1.4, NHA_CAN.x - 20, Y_NHA - 330, 1.25],
  [P.nhanGan + 0.4, 1750, 800, 0.54],
  [P.nhanGan + 1.3, 1850, 860, 0.58],
  // c1-2: trôi sang phải tới biển gỗ có áo gile
  [P.neuCo, 2700, 1130, 0.78],
  [P.met, 3000, 1180, 0.96],
  [P.phaiBen + 0.6, 3300, 1190, 1.02],
  // c1-3: ngã ba, hai biển tên, rồi phủ lên một ngôi nhà
  [P.tenMoi + 0.6, 3450, 1180, 0.98],
  [P.masld - 0.5, 3700, 1170, 0.98],
  [P.tenCu, 3900, 1175, 1.0],
  [P.nafld, 4100, 1160, 0.98],
  [P.cungMot + 0.2, 4250, 1090, 0.86],
  [P.cungMot + 1.6, 4380, 1100, 0.82],
  // c1-4: bay lên biển số liệu trên đồi, nhìn xuống cả phố
  [P.s25 - 0.5, 4700, 800, 0.66],
  [P.s30 + 0.8, 4950, 700, 0.62],
  [P.nguoiLon + 1.9, 5100, 690, 0.6],
  [P.gan + 2.0, 5200, 700, 0.6],
  // c1-5: xuống đường, đi qua ba trạm
  [P.tinTot - 0.5, 5040, 1110, 0.9],
  [P.tram1, TRAM[0] + 40, 1150, 0.9],
  [P.tram3 + 0.3, TRAM[2] - 40, 1150, 0.9],
  [P.dongBang, TRAM[2] - 90, 1155, 0.9],
];
export const mayPho = makeCamera(KHOA_PHO);

/* ---------- kho mỡ và ánh sáng của các nhà ---------- */
/** Mực mỡ trong kho nhà i ở giây t (Chương 1): thấp lúc tờ tranh Chương 0, đầy dần từ trái sang phải ở c1-1 ("mỡ tích tụ quá nhiều") rồi giữ vừa */
export const khoC1 = (i: number, t: number) => {
  const b = P.mo + Math.min(i, 9) * 0.1;
  return lerp(0.3, 0.68, tien(t, b, b + 0.9));
};
/** Độ sáng cửa sổ (0..1) và vẻ mệt (0..1) của nhà i ở giây t trong Chương 1: nền 0,7; "nhiều nhà sáng đèn" ở c1-4; "phố sáng lên" ở c1-5; nhà 7 mệt nhẹ ở "thấy mệt" */
export const nhaC1 = (i: number, t: number) => {
  let sang = 0.7 + 0.2 * tien(t, P.s25 - 0.4, P.s25 + 1.0) + 0.1 * tien(t, P.tinTot, P.tinTot + 1.4);
  let ton = 0;
  if (i === NHA_MET) {
    const k = tien(t, P.met, P.met + 0.5) * (1 - tien(t, P.met + 1.0, P.met + 1.9));
    ton = 0.55 * k;
    sang -= 0.25 * k;
  }
  if (i === NHA_BIEN) {
    // phủ hai biển tên lên nhà: nhà sáng ấm hơn một chút
    sang = Math.min(1, sang + 0.12 * tien(t, P.cungMot, P.cungMot + 0.8));
  }
  return {sang: Math.max(0.1, Math.min(1, sang)), ton};
};

/* ---------- Chương 8: phố đêm ---------- */
const T8 = chuongs[8].start;
export const D8 = {
  khongLoi: tuKhoa('c8-4', 'không có lỗi'),
  khongDon: tuKhoa('c8-4', 'không đơn'),
  doc: tuKhoa('c8-4', 'độc'),
};
/** nhà nào còn tối lúc đầu (khoảng 1/3 số nhà trong khung), cùng giây bật đèn */
export const batDenDem = (i: number): number => {
  if (i === NHA_NHO) return D8.doc + 0.05;
  if (i % 3 === 1 && i !== 4) return D8.khongLoi + 0.35 + ((i * 7) % 5) * 0.2;
  return 0;
};
export const mayDem = makeCamera([
  [T8, 2300, 960, 0.6],
  [T8 + 14, 2350, 975, 0.64],
  [T8 + 24, 2420, 990, 0.7],
  [D8.khongLoi - 0.2, 2560, 1030, 0.8],
  [D8.doc + 0.6, 2870, 1190, 1.15],
  [T8 + 44, 2880, 1195, 1.2],
]);

/** Phần của một mốc tăng 0..1 trong [a, b] (làm mượt) */
export const tienMuot = tien;
export {lerp};
