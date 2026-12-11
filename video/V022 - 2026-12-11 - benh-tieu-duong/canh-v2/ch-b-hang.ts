/* Hằng số và mốc của KHE B: bố cục toạ độ thế giới (bàn giấy Chương 2 phần mới, phòng khám Chương 4) và mốc giây TUYỆT ĐỐI theo lời đọc (moc-day-du.ts, tra theo mã cảnh).
   Không import tệp có ảnh (png) để test chạy được dưới node. Mọi hành động chính của hình rơi vào mốc của một chữ (tuKhoa theo chỉ mục chữ), không đặt giây tay. */
import {canh, tuKhoa} from './moc-day-du';

export const FPS = 30;
/** Khung bắt đầu / hết (độc quyền) của một cảnh theo mã, tính như khungCanh ở day-du-chung.tsx (không import để khỏi kéo theo ảnh) */
export const khungCuaCanh = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return {tu: Math.round(c.batDau * FPS), den: Math.round(c.hetCanh * FPS)};
};
export const giayKhung = (f: number) => f / FPS;

/* ============================== CHƯƠNG 2: BÀN GIẤY ============================== */
/** Khung đầu của đoạn bàn giấy c2-1…c2-3 = khung đầu Chương 2 (ruy băng Chương 2 hiện ở đây) */
export const KHUNG_CH2 = khungCuaCanh('c2-1').tu;
/** Khung đầu của s6 (đoạn bàn giấy có sẵn, DoanBanGiayS6S8): c2-1…c2-3 phải kết thúc ngay trước khung này ở đúng trạng thái đầu của đoạn đó */
export const KHUNG_S6 = khungCuaCanh('s6').tu;
export const KHUNG_C24 = khungCuaCanh('c2-4').tu;
export const KHUNG_C25 = khungCuaCanh('c2-5').tu;
export const KHUNG_C26 = khungCuaCanh('c2-6').tu;
export const KHUNG_HET_CH2 = khungCuaCanh('c2-6').den;

/** Bàn giấy: tờ giấy ghi chuyện năm 1889 (tuỵ và chú chó), tờ giấy chiếc đĩa gần trống, quyển sổ tài liệu, tờ Nobel, tờ chứng nhận */
export const TO_A = {x: 2650, y: 500, w: 980, h: 700, goc: -1.2};
export const TO_B = {x: 2650, y: 1390, w: 900, h: 640, goc: 0.8};
export const SO_TAY = {x: 1250, y: 1420};
export const TO_NOBEL = {x: 9050, y: 560, w: 1180, h: 760, goc: 0.6};
export const TO_BANG = {x: 10800, y: 560, w: 1000, h: 740, goc: -0.9};

/** Mốc theo lời của c2-1…c2-3 (giây tuyệt đối) */
export const T21 = {
  nam: tuKhoa('c2-1', 2),
  oskar: tuKhoa('c2-1', 3),
  joseph: tuKhoa('c2-1', 6),
  cat: tuKhoa('c2-1', 9),
  chuBi: tuKhoa('c2-1', 16),
  manhMoi: tuKhoa('c2-1', 21),
  tuyLienQuan: tuKhoa('c2-1', 25),
  benh: tuKhoa('c2-1', 32),
};
export const T22 = {
  truoc: tuKhoa('c2-2', 0),
  dieuTri: tuKhoa('c2-2', 5),
  kieng: tuKhoa('c2-2', 13),
  khatKhe: tuKhoa('c2-2', 17),
};
export const T23 = {
  taiLieu: tuKhoa('c2-3', 0),
  mucTieu: tuKhoa('c2-3', 7),
  khongPhai: tuKhoa('c2-3', 11),
  chua: tuKhoa('c2-3', 14),
  khoi: tuKhoa('c2-3', 15),
  giam: tuKhoa('c2-3', 18),
  keoDai: tuKhoa('c2-3', 22),
  nay: tuKhoa('c2-3', 31),
};
/** Mốc của c2-4…c2-6 */
export const T24 = {
  insulin: tuKhoa('c2-4', 0),
  khongChua: tuKhoa('c2-4', 1),
  bien: tuKhoa('c2-4', 7),
  banAn: tuKhoa('c2-4', 9),
  thanh: tuKhoa('c2-4', 11),
  song: tuKhoa('c2-4', 17),
  het: tuKhoa('c2-4', 18),
};
export const T25 = {
  nam: tuKhoa('c2-5', 0),
  nobel: tuKhoa('c2-5', 3),
  banting: tuKhoa('c2-5', 9),
  macleod: tuKhoa('c2-5', 11),
  chia: tuKhoa('c2-5', 14),
  best: tuKhoa('c2-5', 18),
  collip: tuKhoa('c2-5', 20),
};
export const T26 = {
  va: tuKhoa('c2-6', 0),
  sangChe: tuKhoa('c2-6', 1),
  nhuong: tuKhoa('c2-6', 6),
  toronto: tuKhoa('c2-6', 10),
  gia: tuKhoa('c2-6', 12),
  mot: tuKhoa('c2-6', 13),
  la: tuKhoa('c2-6', 15),
};

/* Phần s6-s8 có sẵn tính theo "giây bản thử" (GIAY_BAT_DAU = 41,5 tại khung KHUNG_S6): giây bản thử = 41,5 + (khung - KHUNG_S6) / 30 */
export const GIAY_THU_TAI_KHUNG_S6 = 41.5;
export const giayThu = (frame: number) => GIAY_THU_TAI_KHUNG_S6 + (frame - KHUNG_S6) / FPS;

/* ============================== CHƯƠNG 4: PHÒNG KHÁM ============================== */
export const KHUNG_CH4 = khungCuaCanh('c4-1').tu;
export const KHUNG_HET_CH4 = khungCuaCanh('c4-5').den;
export const HOME_PK = {x: 2400, y: 560};
/** Mặt quầy (y), đáy sàn */
export const QUAY_Y = 860;
export const SAN_Y = 1060;
export const QUAY_X0 = -300;
export const QUAY_X1 = 3700;
export const BANG_PK = {x: 1050, y: 520, w: 620, h: 470};
/** Trục xoay của bàn cân (chân đế ở QUAY_Y) */
export const CAN_PK = {x: 2000, y: 330};
/** Chỗ thùng "không trực tiếp gây bệnh": tâm đáy */
export const THUNG_PK = {x: 2950, y: QUAY_Y};
/** Người hạt đậu ở c4-1 (chân chạm sàn) và ba người ở c4-5 */
export const NGUOI_C41 = {x: 520, y: SAN_Y - 30};
export const NGUOI_C45 = [
  {x: 3300, y: SAN_Y + 50, kieu: 'manh' as const},
  {x: 3580, y: SAN_Y + 50, kieu: 'tron' as const},
  {x: 3840, y: SAN_Y + 50, kieu: 'tron' as const},
];
export const CUA_SO_PK = {x: 5000, y: 470, w: 440, h: 580};

export const T41 = {
  taiSao: tuKhoa('c4-1', 8),
  mat: tuKhoa('c4-1', 10),
  voi1: tuKhoa('c4-1', 12),
  tuMien: tuKhoa('c4-1', 20),
  chuaAi: tuKhoa('c4-1', 27),
  phongNgua: tuKhoa('c4-1', 31),
};
export const T42 = {
  voi2: tuKhoa('c4-2', 0),
  yeuTo: tuKhoa('c4-2', 16),
  nguyCo: tuKhoa('c4-2', 20),
};
/** Chữ đầu của từng yếu tố nguy cơ trong c4-3, và độ nghiêng (độ) mỗi quả cân thêm */
export const T43 = [
  {chu: tuKhoa('c4-3', 0), goc: 3.4},
  {chu: tuKhoa('c4-3', 5), goc: 2.4},
  {chu: tuKhoa('c4-3', 8), goc: 2.6},
  {chu: tuKhoa('c4-3', 14), goc: 2.6},
  {chu: tuKhoa('c4-3', 25), goc: 2.2},
];
/** Quả cân chạm đĩa sau chữ đầu của yếu tố chừng này giây (rơi 0,5 s, vào đúng lúc nghe tên yếu tố) */
export const DO_TRE_CAN = 0.4;
export const T44 = {
  an: tuKhoa('c4-4', 1),
  coGay: tuKhoa('c4-4', 4),
  khong: tuKhoa('c4-4', 8),
  toChuc: tuKhoa('c4-4', 9),
  anDuong: tuKhoa('c4-4', 16),
  khongTrucTiep: tuKhoa('c4-4', 18),
  gayRa: tuKhoa('c4-4', 21),
  nhung: tuKhoa('c4-4', 25),
  doUong: tuKhoa('c4-4', 26),
  coDuong: tuKhoa('c4-4', 28),
  lienQuan: tuKhoa('c4-4', 30),
  type2: tuKhoa('c4-4', 34),
  tangCan: tuKhoa('c4-4', 38),
};
export const T45 = {
  va: tuKhoa('c4-5', 0),
  nhieu: tuKhoa('c4-5', 3),
  type2: tuKhoa('c4-5', 6),
  canNang: tuKhoa('c4-5', 9),
  trongKhi: tuKhoa('c4-5', 13),
  thuaCan: tuKhoa('c4-5', 17),
  khongBenh: tuKhoa('c4-5', 21),
  benh: tuKhoa('c4-5', 24),
  loi: tuKhoa('c4-5', 28),
  mac: tuKhoa('c4-5', 31),
};

/** Khoảng hiện của từng nhãn chữ trong phòng khám (giây tuyệt đối). Thành phần vẽ dùng đúng các khoảng này; test đếm số nhãn cùng lúc (≤ 2) */
export type KhoangNhan = {tu: number; den: number};
const HET_C41 = khungCuaCanh('c4-1').den / FPS;
export const NHAN_PK = {
  hoi1: {tu: T41.taiSao, den: T41.voi1 + 0.1},
  type1: {tu: T41.voi1, den: HET_C41},
  tuMien: {tu: T41.tuMien, den: T41.chuaAi - 0.05},
  hoi2: {tu: T41.chuaAi, den: HET_C41},
  type2: {tu: T42.voi2, den: T44.an - 0.1},
  yeuTo: T43.map((x, i): KhoangNhan => ({tu: x.chu - 0.1, den: i + 1 < T43.length ? T43[i + 1].chu - 0.1 : T44.an - 0.2})),
  bien: {tu: T44.khongTrucTiep, den: T44.doUong + 0.1},
  lienQuan: {tu: T44.lienQuan, den: T44.type2 + 1.4},
  type2b: {tu: T45.type2, den: T45.thuaCan + 0.2},
  thua: {tu: T45.thuaCan, den: T45.khongBenh + 0.05},
  khong: {tu: T45.khongBenh, den: T45.benh - 0.2},
};
export const DANH_SACH_NHAN_PK: KhoangNhan[] = [
  NHAN_PK.hoi1, NHAN_PK.type1, NHAN_PK.tuMien, NHAN_PK.hoi2, NHAN_PK.type2, ...NHAN_PK.yeuTo, NHAN_PK.bien, NHAN_PK.lienQuan, NHAN_PK.type2b, NHAN_PK.thua, NHAN_PK.khong,
];