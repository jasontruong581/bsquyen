/* Chuyển chương cho khung ghép toàn video V028: mọi ranh là "dip to cream" (lớp kem phủ lên cảnh, dưới dấu thương hiệu và phụ đề).
   Mờ vào trong khoảng nghỉ không lời cuối chương (nghiSau 2,4 s trong script.json), kín ở hai khung quanh ranh, rồi mờ ra ở đầu chương kế.
   Hàm thuần (có test, không import React). Cùng công thức với V023 (chuyen-chuong.ts của V023), khác bảng ranh.
     0→1, 1→2, 2→3, 3→4, 4→5, 5→6, 8   dip kem
     6→7  dip ngắn, kem trầm (vào chương đi khám sớm)
     7→8  dip kem, mờ ra chậm hơn (ra khỏi chương nghiêm) */
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {FPS} from '../../src/timeline';
import {chuongs} from './moc-day-du';

/** Khung bắt đầu chương i: cùng công thức khungBatDauChuong ở day-du-chung.tsx (không import để tệp này thuần) */
const khungBatDauChuong = (i: number) => Math.round(chuongs[i].start * FPS);

const KEM = '#fbf1e1';

/** Một ranh chương cần chuyển mượt */
export type RanhChuyen = {
  /** Chương BẮT ĐẦU ở ranh này (3 = ranh 2→3) */
  chuong: number;
  /** Số khung mờ vào, kết thúc ở khung ranh-1 */
  vao: number;
  /** Số khung mờ ra, kể từ khung ranh */
  ra: number;
  mau: string;
};

export const RANH_CHUYEN: RanhChuyen[] = [
  {chuong: 1, vao: 14, ra: 12, mau: KEM},
  {chuong: 2, vao: 14, ra: 12, mau: KEM},
  {chuong: 3, vao: 14, ra: 12, mau: KEM},
  {chuong: 4, vao: 14, ra: 12, mau: KEM},
  {chuong: 5, vao: 14, ra: 12, mau: KEM},
  {chuong: 6, vao: 14, ra: 12, mau: KEM},
  {chuong: 7, vao: 12, ra: 10, mau: '#f1e2c8'},
  {chuong: 8, vao: 14, ra: 18, mau: KEM},
];

/** Độ che của một ranh tại khung `frame`; `b` là khung đầu chương kế. 0 ngoài cửa sổ [b-vao, b+ra], 1 ở khung b-1 và b. */
export const heSoRanh = (frame: number, b: number, vao: number, ra: number) => {
  if (frame < b - vao || frame > b + ra) return 0;
  if (frame < b) return smooth((frame - (b - vao)) / Math.max(1, vao - 1));
  return 1 - smooth((frame - b) / ra);
};

export const ranhTaiKhung = (frame: number, bang: RanhChuyen[] = RANH_CHUYEN, batDau: (chuong: number) => number = khungBatDauChuong) =>
  bang.find((r) => {
    const b = batDau(r.chuong);
    return frame >= b - r.vao && frame <= b + r.ra;
  });

export const heSoChuyenChuong = (frame: number, bang: RanhChuyen[] = RANH_CHUYEN, batDau: (chuong: number) => number = khungBatDauChuong) => {
  const r = ranhTaiKhung(frame, bang, batDau);
  return r ? heSoRanh(frame, batDau(r.chuong), r.vao, r.ra) : 0;
};

/** Kiểu CSS của lớp phủ ở khung `frame`; null khi không che gì */
export const kieuLopChuyen = (frame: number, bang: RanhChuyen[] = RANH_CHUYEN, batDau: (chuong: number) => number = khungBatDauChuong) => {
  const r = ranhTaiKhung(frame, bang, batDau);
  if (!r) return null;
  const a = heSoRanh(frame, batDau(r.chuong), r.vao, r.ra);
  return a > 0 ? {opacity: a, background: r.mau} : null;
};
