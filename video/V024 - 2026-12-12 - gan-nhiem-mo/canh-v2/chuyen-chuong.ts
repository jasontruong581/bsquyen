/* Chuyển chương cho khung ghép toàn video V024: bảng ranh RIÊNG (không dùng RANH_CHUYEN của V022 hay V023) và lớp "dip to cream" quanh ranh.
   Một lớp màu kem phủ lên cảnh (nằm TRONG khung ghép, dưới dấu thương hiệu và phụ đề nên chữ không bị mờ): mờ vào trong khoảng nghỉ không lời cuối chương,
   kín đúng ở ranh (2 khung: ranh-1 và ranh), rồi mờ ra ở đầu chương kế. Không mờ chéo hai cảnh vì mỗi khung chỉ dựng một khe. Hàm thuần: có test, không import React.

   Bảng ranh theo thiết kế (plans/261212-0730-video-gan-nhiem-mo/huong-hinh-va-bang-canh-gan-nhiem-mo.md, mục 4.1; cùng tỉ lệ V023: 3 vật, 1 cửa sổ, 4 dip):
     0→1  vật   tờ tranh Phố gan (cửa sổ sáng, có kho mỡ nhỏ) lớn dần lấp khung (khe A vẽ, cuối Chương 0)
     1→2  vật   Phố gan co thành tờ giấy trên bàn (khe A vẽ cuối Chương 1, khe B vẽ đầu Chương 2)
     2→3  dip   bàn bàn giấy sang phố chiều muộn
     3→4  dip   phố chiều muộn sang phố buổi sáng
     4→5  cửa sổ  máy quay đẩy xuyên ô cửa của NGÔI NHÀ Ở cuối c4-8 (không phải nhà gan có chấm mắt) vào phòng xét nghiệm (khe B vẽ ô cửa, khe D vẽ phòng).
                  Tới khi cầu nối có cảnh thật thì tạm dip kem ấm sáng, sáng lên từ giữa khung.
     5→6  dip   phòng xét nghiệm sang phố ban ngày
     6→7  dip   sang chương cấp cứu: ngắn, kem trầm
     7→8  vật   tờ giấy co về 50% rồi mở thành tờ trục thời gian (day-du-tong.tsx, heSoNoi78)
   Khi khe B và khe D vẽ xong cầu nối 4→5, đổi CAU_NOI_4_5_DA_CO_VAT thành true: ranh 4→5 rời khỏi RANH_CHUYEN. */
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {FPS} from '../../src/timeline';
import {chuongs} from './moc-day-du';

/** Khung bắt đầu chương i: cùng công thức khungBatDauChuong ở day-du-chung.tsx (không import để tệp này thuần, chạy được trong test không cần React) */
const khungBatDauChuong = (i: number) => Math.round(chuongs[i].start * FPS);

const KEM = '#fbf1e1'; // kem giấy của thương hiệu (cùng KEM trong src/dai/the-gioi)

/** Cầu nối 4→5 xuyên ô cửa sổ đã được vẽ bằng cảnh thật chưa (false = tạm dùng lớp kem ấm sáng) */
export const CAU_NOI_4_5_DA_CO_VAT = false;

/** Cách nối vào chương: 'vat' nối bằng vật (khe/khung ghép vẽ), 'cua-so' cầu nối xuyên cửa sổ (vật nếu đã làm, tạm dip nếu chưa), 'dip' dip-to-cream */
export type KieuRanh = 'vat' | 'cua-so' | 'dip';
export const KIEU_RANH: {chuong: number; kieu: KieuRanh}[] = [
  {chuong: 1, kieu: 'vat'},
  {chuong: 2, kieu: 'vat'},
  {chuong: 3, kieu: 'dip'},
  {chuong: 4, kieu: 'dip'},
  {chuong: 5, kieu: 'cua-so'},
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
  /** Có thì lúc MỜ VÀO lớp phủ sáng lên từ điểm này (toạ độ 0..1 trên khung) thay vì phủ đều */
  tam?: {x: number; y: number};
};

/** Cửa sổ chuyển của từng ranh dip (và ranh 4→5 tạm). Ranh vật không có ở đây. */
const THONG_SO_DIP: Record<number, Omit<RanhChuyen, 'chuong'>> = {
  3: {vao: 14, ra: 12, mau: KEM}, // 2→3 bàn giấy sang phố chiều muộn
  4: {vao: 14, ra: 12, mau: KEM}, // 3→4 phố chiều muộn sang phố buổi sáng
  5: {vao: 20, ra: 16, mau: '#fff3d9', tam: {x: 0.5, y: 0.45}}, // 4→5 tạm: kem ấm sáng lan ra từ ô cửa sổ giữa khung
  6: {vao: 14, ra: 12, mau: KEM}, // 5→6 phòng xét nghiệm sang phố ban ngày
  7: {vao: 12, ra: 10, mau: '#f1e2c8'}, // 6→7 vào chương cấp cứu: ngắn, kem trầm
};

/** Bảng ranh dip của V024: 2→3, 3→4, 4→5 (tạm, đến khi có cầu nối vật), 5→6, 6→7 */
export const RANH_CHUYEN: RanhChuyen[] = KIEU_RANH.filter((r) => r.kieu === 'dip' || (r.kieu === 'cua-so' && !CAU_NOI_4_5_DA_CO_VAT)).map((r) => ({chuong: r.chuong, ...THONG_SO_DIP[r.chuong]}));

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
