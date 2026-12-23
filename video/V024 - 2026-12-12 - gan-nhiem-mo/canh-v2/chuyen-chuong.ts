/* Chuyển chương cho khung ghép toàn video V024: bảng ranh RIÊNG (không dùng RANH_CHUYEN của V022 hay V023) và lớp "dip to cream" quanh ranh.
   Một lớp màu kem phủ lên cảnh (nằm TRONG khung ghép, dưới dấu thương hiệu và phụ đề nên chữ không bị mờ): mờ vào trong khoảng nghỉ không lời cuối chương,
   kín đúng ở ranh (2 khung: ranh-1 và ranh), rồi mờ ra ở đầu chương kế. Không mờ chéo hai cảnh vì mỗi khung chỉ dựng một khe. Hàm thuần: có test, không import React.

   Bảng ranh (bản làm lại hình 23/12/2026: bỏ các cầu nối bằng tranh phố, mọi ranh 0→1 … 6→7 là dip kem):
     0→1 … 5→6  dip kem
     6→7        dip kem trầm, ngắn (vào chương cấp cứu)
     7→8        vật: cả khung co về 50% rồi mở thành Chương 8 (day-du-tong.tsx, heSoNoi78)
   Tiếng chuyển giữ nguyên bản đã duyệt: swoosh ở ranh 0→1 và 1→2, window-open ở ranh 4→5 (nhac-bang-day-du.ts). */
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {FPS} from '../../src/timeline';
import {chuongs} from './moc-day-du';

/** Khung bắt đầu chương i: cùng công thức khungBatDauChuong ở day-du-chung.tsx (không import để tệp này thuần, chạy được trong test không cần React) */
const khungBatDauChuong = (i: number) => Math.round(chuongs[i].start * FPS);

const KEM = '#fbf1e1'; // kem giấy của thương hiệu (cùng KEM trong src/dai/the-gioi)

/** Cách nối vào chương: 'vat' nối bằng vật (khung ghép vẽ), 'dip' dip-to-cream */
export type KieuRanh = 'vat' | 'dip';
export const KIEU_RANH: {chuong: number; kieu: KieuRanh}[] = [
  {chuong: 1, kieu: 'dip'},
  {chuong: 2, kieu: 'dip'},
  {chuong: 3, kieu: 'dip'},
  {chuong: 4, kieu: 'dip'},
  {chuong: 5, kieu: 'dip'},
  {chuong: 6, kieu: 'dip'},
  {chuong: 7, kieu: 'dip'},
  {chuong: 8, kieu: 'vat'},
];

/** Một ranh chương cần chuyển mượt */
export type RanhChuyen = {
  /** Chương BẮT ĐẦU ở ranh này (3 = ranh 2→3) */
  chuong: number;
  /** Số khung mờ vào, kết thúc ở khung ranh-1 (cuối khoảng nghỉ không lời) */
  vao: number;
  /** Số khung mờ ra, kể từ khung ranh (kín) tới khung ranh+ra (hết) */
  ra: number;
  /** Màu lớp phủ */
  mau: string;
};

/** Cửa sổ chuyển của từng ranh dip */
const THONG_SO_DIP: Record<number, Omit<RanhChuyen, 'chuong'>> = {
  1: {vao: 16, ra: 12, mau: KEM},
  2: {vao: 16, ra: 12, mau: KEM},
  3: {vao: 14, ra: 12, mau: KEM},
  4: {vao: 14, ra: 12, mau: KEM},
  5: {vao: 16, ra: 12, mau: KEM},
  6: {vao: 14, ra: 12, mau: KEM},
  7: {vao: 12, ra: 10, mau: '#f1e2c8'}, // vào chương cấp cứu: ngắn, kem trầm
};

/** Bảng ranh dip của V024: 0→1 tới 6→7 */
export const RANH_CHUYEN: RanhChuyen[] = KIEU_RANH.filter((r) => r.kieu === 'dip').map((r) => ({chuong: r.chuong, ...THONG_SO_DIP[r.chuong]}));

/** Độ che của một ranh tại khung `frame`; `b` là khung đầu chương kế. 0 ngoài cửa sổ [b-vao, b+ra], 1 ở khung b-1 và b. */
export const heSoRanh = (frame: number, b: number, vao: number, ra: number) => {
  if (frame < b - vao || frame > b + ra) return 0;
  if (frame < b) return smooth((frame - (b - vao)) / Math.max(1, vao - 1));
  return 1 - smooth((frame - b) / ra);
};

/** Ranh nào đang chi phối khung `frame` (cửa sổ [b-vao, b+ra]); không có thì undefined. `batDau(chuong)` mặc định là khungBatDauChuong. */
export const ranhTaiKhung = (frame: number, bang: RanhChuyen[] = RANH_CHUYEN, batDau: (chuong: number) => number = khungBatDauChuong) =>
  bang.find((r) => {
    const b = batDau(r.chuong);
    return frame >= b - r.vao && frame <= b + r.ra;
  });

/** Độ che 0..1 của lớp chuyển chương tại khung `frame` (0 = không che gì) */
export const heSoChuyenChuong = (frame: number, bang: RanhChuyen[] = RANH_CHUYEN, batDau: (chuong: number) => number = khungBatDauChuong) => {
  const r = ranhTaiKhung(frame, bang, batDau);
  return r ? heSoRanh(frame, batDau(r.chuong), r.vao, r.ra) : 0;
};

/** Kiểu CSS của lớp phủ ở khung `frame` (opacity và nền); null khi không che gì */
export const kieuLopChuyen = (frame: number, bang: RanhChuyen[] = RANH_CHUYEN, batDau: (chuong: number) => number = khungBatDauChuong) => {
  const r = ranhTaiKhung(frame, bang, batDau);
  if (!r) return null;
  const a = heSoRanh(frame, batDau(r.chuong), r.vao, r.ra);
  if (a <= 0) return null;
  return {opacity: a, background: r.mau};
};
