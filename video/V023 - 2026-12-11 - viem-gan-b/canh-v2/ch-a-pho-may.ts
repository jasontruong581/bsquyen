/* Hình học, mốc theo lời đọc và máy quay của "Phố gan" (thế giới của Chương 1 và tranh phố đêm ở Chương 8) cho khe A.
   Toạ độ thế giới (px ở độ phóng 1, lớp chủ thể): sông mạch máu lòng y 720-1040; bờ bắc y 680 (đồi, nhà máy lọc, biển thế giới); hàng nhà gan ở bờ nam, chân tường y 1310; đường phố y 1330-1460.
   Mọi hàm là hàm thuần của giây TUYỆT ĐỐI trong video (có test). */
import {makeCamera, smooth, type CamKey} from '../../src/dai/the-gioi';
import {chuongs, tuKhoa} from './moc-day-du';

export const HOME_PHO = {x: 1500, y: 700};

/* ---------- hàng nhà gan ---------- */
export const Y_NHA = 1310;
export const Y_DUONG = 1395;
export const SO_NHA = 22;
export const NHA = Array.from({length: SO_NHA}, (_, i) => ({i, x: 240 + 330 * i, w: [210, 226, 204, 220][i % 4]}));
/** nhà trong cận cảnh mở đầu Chương 1 (ô cửa sổ sáng đèn của tờ tranh ở cuối Chương 0) */
export const NHA_CAN = NHA[4];
/** nhà nhỏ của phố đêm: tối trước, sáng sau cùng ở câu "không đơn độc" */
export const NHA_NHO = 7;
export const W_NHA_NHO = 150;

/** các toạ độ cố định khác */
export const XUONG_MAY = {x: 1130, y: 424};
export const COT_MOC = {x: 3100, y: 1452};
export const LICH_C2 = {x: 3340, y: 1452};
export const LICH_C3 = {x: 4350, y: 1452};
export const BIEN = {x: 5500, y: 262, w: 1320, h: 824};
/** bản đồ trong biển: 1000x500 đơn vị bản đồ, nhân 1,18 */
export const BAN_DO = {x: 4910, y: -8, k: 1.18};
export const TRAM = [4500, 4950, 5330];

/* ---------- mốc Chương 1 ---------- */
export const T1 = Math.round(chuongs[1].start * 30) / 30;
export const T2 = Math.round(chuongs[2].start * 30) / 30;
export const P = {
  // c1-1
  virusSong: tuKhoa('c1-1', 'virus'),
  nhanGan: tuKhoa('c1-1', 'gan b', 1),
  vienTu: tuKhoa('c1-1', 'viêm gan b') + 0.4,
  viem: tuKhoa('c1-1', 'viêm và'),
  // c1-2
  haiDang: tuKhoa('c1-2', 'hai dạng'),
  cap: tuKhoa('c1-2', 'cấp'),
  ngan: tuKhoa('c1-2', 'ngắn hạn'),
  sauThang: tuKhoa('c1-2', 'sáu tháng'),
  // c1-3
  virusO: tuKhoa('c1-3', 'virus ở'),
  khongBi: tuKhoa('c1-3', 'không bị'),
  man: tuKhoa('c1-3', 'mạn'),
  suotDoi: tuKhoa('c1-3', 'suốt đời'),
  // c1-4
  theo: tuKhoa('c1-4', 'theo'),
  nam2024: tuKhoa('c1-4', '2024'),
  s240: tuKhoa('c1-4', '240'),
  tay: tuKhoa('c1-4', 'tây'),
  s5: tuKhoa('c1-4', '5%'),
  // c1-5
  tinTot: tuKhoa('c1-5', 'tin tốt'),
  phongNgua: tuKhoa('c1-5', 'phòng ngừa'),
  theoDoi: tuKhoa('c1-5', 'theo dõi'),
  dieuTri: tuKhoa('c1-5', 'điều trị'),
  /** cuối lời Chương 1: phố đứng rồi co thành tờ giấy trên bàn (nối sang Chương 2) */
  dongBang: tuKhoa('c1-5', 'điều trị') + 0.75,
  coXong: T2 - 0.2,
};

/** Các khoảng sống của nhãn viết trên cảnh Chương 1 (để test đếm nhãn cùng lúc, tối đa 2) */
export const KHOANG_NHAN_C1 = [
  [P.nhanGan, P.nhanGan + 1.6],
  [P.cap, P.cap + 1.8],
  [P.sauThang, P.sauThang + 2.2],
  [P.man, P.man + 2.0],
  [P.s5, P.s5 + 2.4],
  [P.phongNgua, P.phongNgua + 1.5],
  [P.theoDoi, P.theoDoi + 1.7],
  [P.dieuTri, P.dieuTri + 1.6],
].map(([tu, den]) => ({tu, den}));

/* ---------- virus (không mắt, chỉ lăn/trượt/co/biến mất) ---------- */
export const R_VIRUS = 50;
export const R_VIRUS_SONG = 58;
export const Y_VIRUS = 1395;
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const tien = (t: number, a: number, b: number) => smooth((t - a) / Math.max(1e-9, b - a));
/** x của virus trên đường ở các đoạn c1-2 và c1-3; null = chưa/không có mặt */
export const virusDuong = (t: number): {x: number; y: number; goc: number; co: number} | null => {
  // c1-2 (thể cấp): lăn ngang qua vài nhà, qua cột mốc rồi co lại biến mất
  const a0 = P.haiDang + 0.5;
  const a1 = P.sauThang + 2.1;
  if (t >= a0 && t <= a1) {
    const x = 2000 + 300 * (t - a0);
    const co = tien(t, a0, a0 + 0.4) * (1 - tien(t, a1 - 0.7, a1));
    return {x, y: Y_VIRUS, goc: (x / R_VIRUS) * 57.3, co};
  }
  // c1-3 (thể mạn): lăn tới trước một nhà rồi ở lại
  const b0 = P.virusO - 0.2;
  const nha = NHA[11];
  if (t >= b0) {
    const xDung = nha.x;
    const x = Math.min(xDung, 3500 + 190 * (t - b0));
    const co = tien(t, b0, b0 + 0.4) * (1 - tien(t, P.theo + 1.2, P.theo + 1.8));
    if (co <= 0.01) return null;
    return {x, y: Y_VIRUS, goc: (x / R_VIRUS) * 57.3, co};
  }
  return null;
};
/** virus trôi theo sông ở c1-1 */
export const virusSong = (t: number) => {
  const a0 = P.virusSong - 0.5;
  if (t < a0 || t > P.viem + 2.6) return null;
  const x = 520 + 150 * (t - a0);
  const co = tien(t, a0, a0 + 0.5) * (1 - tien(t, P.viem + 1.8, P.viem + 2.6));
  return {x, y: 880 + 10 * Math.sin(t * 1.3), goc: (x / R_VIRUS_SONG) * 57.3, co};
};

/* ---------- máy quay Chương 1 ---------- */
const KHOA_PHO: CamKey[] = [
  // cận cảnh ô cửa sổ sáng đèn (đúng khung của tờ tranh ở cuối Chương 0), rồi lùi lên cao thấy cả phố
  [T1, NHA_CAN.x - 40, Y_NHA - 120, 2.45],
  [T1 + 1.5, NHA_CAN.x - 30, Y_NHA - 330, 1.25],
  [P.nhanGan + 0.6, 1520, 790, 0.58],
  [P.viem + 1.2, 1600, 800, 0.6],
  // c1-2: theo virus sang phải tới cột mốc
  [P.cap, 2350, 1160, 0.85],
  [P.sauThang, 3000, 1190, 0.9],
  [P.sauThang + 2.2, 3420, 1200, 0.92],
  // c1-3: đường kéo dài, virus ở lại trước một nhà
  [P.khongBi, 3800, 1200, 0.95],
  [P.suotDoi + 0.6, 4200, 1190, 0.9],
  [P.theo, 4300, 1180, 0.86],
  // c1-4: bay lên tấm biển thế giới, rồi tiến vào khu Tây Thái Bình Dương
  [P.nam2024 - 0.1, 5320, 380, 0.92],
  [P.s240 + 1.4, 5520, 262, 1.0],
  [P.tay + 0.3, 5720, 246, 1.15],
  [P.s5 + 0.5, 5900, 242, 1.7],
  [P.s5 + 1.6, 5910, 242, 1.78],
  // c1-5: xuống đường, đi qua ba trạm
  [P.tinTot + 1.2, 5000, 1100, 0.9],
  [P.phongNgua, TRAM[0] + 60, 1160, 0.9],
  [P.dieuTri + 0.3, TRAM[2] - 60, 1160, 0.9],
  [P.dongBang, TRAM[2] - 120, 1165, 0.9],
];
export const mayPho = makeCamera(KHOA_PHO);

/* ---------- ánh sáng của các nhà ---------- */
/** nhà i có đang nằm gần virus (0..1): dùng cho "nhà hơi mệt" lúc virus đi ngang */
export const ganVirus = (x: number, vx: number, ban = 300) => Math.max(0, 1 - Math.abs(vx - x) / ban);

/** Độ sáng cửa sổ (0..1) và vẻ mệt (0..1) của nhà i ở giây t trong Chương 1 (ban ngày: nền 0,55, "phố sáng lên" ở c1-5) */
export const nhaC1 = (i: number, t: number) => {
  const sangLen = tien(t, P.tinTot, P.tinTot + 1.4);
  let sang = 0.5 + 0.5 * sangLen;
  let ton = 0;
  const v = virusDuong(t);
  const nha = NHA[i];
  // thể cấp: nhà gần virus dịu đèn rồi tươi lại khi virus đi qua
  if (v && t < P.haiDang + 12 && t < P.virusO - 0.3) {
    const k = ganVirus(nha.x, v.x) * v.co;
    ton = Math.max(ton, 0.8 * k);
    sang -= 0.4 * k;
  }
  // thể mạn: nhà trước mặt virus mệt nhẹ và dịu đèn kéo dài
  if (i === 11) {
    const k = tien(t, P.virusO + 0.8, P.virusO + 2.2) * (1 - tien(t, P.theo + 1.4, P.theo + 2.2));
    ton = Math.max(ton, 0.55 * k);
    sang -= 0.28 * k;
  }
  return {sang: Math.max(0.1, Math.min(1, sang)), ton};
};
/** Vầng cam nhạt "viêm" quanh các nhà ở c1-1 (lan nhẹ từ nhà 5 sang hai bên), mờ đi trước c1-2 */
export const viemC1 = (i: number, t: number) => {
  const k = tien(t, P.viem - 0.2, P.viem + 1.2) * (1 - tien(t, P.cap - 0.8, P.cap + 0.8));
  const d = Math.abs(i - 5);
  return k * Math.max(0, 1 - d / 2.4) * (i === 5 ? 1 : 0.8);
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
  [T8, 1760, 940, 0.6],
  [T8 + 14, 1820, 960, 0.64],
  [T8 + 24, 1930, 990, 0.7],
  [D8.khongLoi - 0.2, 2020, 1030, 0.82],
  [D8.doc + 0.6, 2470, 1190, 1.2],
  [T8 + 44, 2480, 1195, 1.25],
]);

/** Phần của một mốc tăng 0..1 trong [a, b] (làm mượt) */
export const tienMuot = tien;
export {lerp};
