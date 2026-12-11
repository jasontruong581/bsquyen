/* Chuyển chương MƯỢT cho khung ghép toàn video V022: "dip to cream" quanh ranh chương.
   Một lớp màu kem phủ lên cảnh (nằm TRONG khung ghép, dưới dấu thương hiệu và phụ đề nên chữ không bị mờ): mờ vào trong khoảng nghỉ không lời cuối chương,
   kín đúng ở ranh (2 khung: ranh-1 và ranh), rồi mờ ra ở đầu chương kế. Không mờ chéo hai cảnh vì mỗi khung chỉ dựng một khe.
   Các ranh Chương 0→1, 1→2 và 7→8 đã nối bằng vật nên KHÔNG có trong bảng. Hàm thuần: tách khỏi React để có test. */
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {FPS} from '../../src/timeline';
import {chuongs} from './moc-day-du';

/** Khung bắt đầu chương i: cùng công thức khungBatDauChuong ở day-du-chung.tsx (không import để tệp này thuần, chạy được trong test không cần ảnh) */
const khungBatDauChuong = (i: number) => Math.round(chuongs[i].start * FPS);

const KEM = '#fbf1e1'; // kem giấy của thương hiệu (cùng KEM trong src/dai/the-gioi)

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
  /** Có thì lúc MỜ VÀO lớp phủ sáng lên từ điểm này (toạ độ 0..1 trên khung) thay vì phủ đều */
  tam?: {x: number; y: number};
};

/** Bảng ranh. Chương 4→5 (tối sang sáng) dài hơn và dùng màu kem ấm sáng, sáng lên từ ô cửa của câu "Bệnh không phải là lỗi của người mắc". */
export const RANH_CHUYEN: RanhChuyen[] = [
  {chuong: 3, vao: 14, ra: 12, mau: KEM}, // 2→3 giấy sang phố
  {chuong: 4, vao: 14, ra: 12, mau: KEM}, // 3→4 kem sang kem, vẫn là cắt cứng nếu không có lớp phủ
  {chuong: 5, vao: 20, ra: 16, mau: '#fff3d9', tam: {x: 0.48, y: 0.49}}, // 4→5 tối sang sáng, gắt nhất
  {chuong: 6, vao: 14, ra: 12, mau: KEM}, // 5→6 phố ban ngày sang phòng ăn
  {chuong: 7, vao: 12, ra: 10, mau: '#f1e2c8'}, // 6→7 vào chương cấp cứu: ngắn, kem trầm
];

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

const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

/** Kiểu CSS của lớp phủ ở khung `frame` (opacity và nền); null khi không che gì. Có `tam` và đang mờ vào thì nền là gradient hướng tâm lan ra từ tâm tới phủ kín. */
export const kieuLopChuyen = (frame: number, bang: RanhChuyen[] = RANH_CHUYEN, batDau: (chuong: number) => number = khungBatDauChuong) => {
  const r = ranhTaiKhung(frame, bang, batDau);
  if (!r) return null;
  const b = batDau(r.chuong);
  const a = heSoRanh(frame, b, r.vao, r.ra);
  if (a <= 0) return null;
  if (r.tam && frame < b) {
    const dac = Math.round(100 * a * 10) / 10; // phần đặc lan từ tâm tới 100% khi a = 1
    return {
      opacity: a,
      background: `radial-gradient(circle farthest-corner at ${r.tam.x * 100}% ${r.tam.y * 100}%, ${rgba(r.mau, 1)} 0%, ${rgba(r.mau, 1)} ${dac}%, ${rgba(r.mau, 0)} ${dac + 45}%)`,
    };
  }
  return {opacity: a, background: r.mau};
};
