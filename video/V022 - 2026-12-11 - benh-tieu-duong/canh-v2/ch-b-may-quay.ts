/* Máy quay của KHE B (theo giây TUYỆT ĐỐI của video, = khung / 30):
   - mayLichSuTruoc: c2-1…c2-3 (khung 2213 → 2947) trên bàn giấy. Mốc đầu và mốc cuối đúng HOME (960, 540), độ phóng 1, vận tốc 0, không trôi: khung đầu khớp khung cuối Chương 1 (tờ giấy con phố ở giữa),
     khung cuối khớp khung đầu của PhanBanGiay (khung 2948).
   - mayLichSuSau: c2-4…c2-6, nối liền từ máy quay cuối của s8 (mayBanGiay) rồi lùi xa, trượt sang phải tới tờ Nobel và tờ chứng nhận.
   - mayPhongKham: c4-1…c4-5 trong phòng khám.
   Mốc tính theo khung (hàm K) và theo lời đọc; trôi nhẹ liên tục cộng thêm, tắt ở các mốc cần khớp. */
import {makeCamera, smooth, type Cam, type CamKey} from '../../src/dai/the-gioi/the-gioi-math';
import {HOME} from './ban-giay-hang';
import {mayBanGiay} from './ban-giay-may-quay';
import {CUA_SO_PK, FPS, KHUNG_C24, KHUNG_CH2, KHUNG_CH4, KHUNG_HET_CH2, KHUNG_HET_CH4, KHUNG_S6, giayThu} from './ch-b-hang';

const K = (f: number, x: number, y: number, z: number, v?: number): CamKey => [f / FPS, x, y, z, v];
const TROI = {px: 6, zoom: 0.005};

/** Trôi nhẹ liên tục nhân với hệ số `k` (0..1; 0 ở mốc cần khớp tuyệt đối) */
const troi = (b: Cam, t: number, k: number): Cam => ({x: b.x + k * TROI.px * Math.sin(t * 0.8), y: b.y + k * TROI.px * 0.9 * Math.cos(t * 0.6), z: b.z * (1 + k * TROI.zoom * Math.sin(t * 1.1))});

/* ---------------- c2-1…c2-3: bàn giấy, đi một vòng quanh tờ giấy con phố rồi về HOME ---------------- */
export const KHOA_TRUOC: CamKey[] = [
  K(KHUNG_CH2, HOME.x, HOME.y, 1.0, 0), // đúng khung cuối Chương 1: tờ giấy con phố ở giữa
  K(2250, 1780, 520, 1.0), // trượt sang phải khỏi tờ giấy
  K(2290, 2520, 520, 1.06), // tới tờ giấy năm 1889 (nghe "Oskar")
  K(2345, 2640, 500, 1.16), // "cắt tuỵ": tờ phiếu xưởng bay lên
  K(2400, 2630, 480, 1.25),
  K(2443, 2700, 500, 1.33), // "Manh mối"
  K(2520, 2660, 540, 1.38),
  K(2572, 2650, 1300, 1.06), // hạ xuống tờ giấy chiếc đĩa
  K(2640, 2700, 1370, 1.2),
  K(2692, 2650, 1390, 1.26),
  K(2735, 1900, 1420, 1.14), // sang quyển sổ tài liệu
  K(2768, 1320, 1410, 1.2),
  K(2835, 1260, 1410, 1.32),
  K(2892, 1230, 1430, 1.46),
  K(2926, 1020, 820, 1.12), // về HOME
  K(KHUNG_S6, HOME.x, HOME.y, 1.0, 0), // khung 2948: PhanBanGiay bắt đầu ở đúng đây
];
const coTruoc = makeCamera(KHOA_TRUOC, {troi: false});
const T_TRUOC0 = KHUNG_CH2 / FPS;
const T_TRUOC1 = KHUNG_S6 / FPS;
/** Máy quay c2-1…c2-3 (giây tuyệt đối); trôi nhẹ chỉ bật sau 1,2 s đầu và tắt dần 1,2 s cuối */
export const mayLichSuTruoc = (t: number): Cam => {
  const k = smooth((t - T_TRUOC0) / 1.2) * (1 - smooth((t - (T_TRUOC1 - 1.2)) / 1.2));
  return troi(coTruoc(t), t, k);
};
export const DOAN_DO_TRUOC = {tu: T_TRUOC0, den: T_TRUOC1};

/* ---------------- c2-4…c2-6: nối từ máy quay cuối của s8 ---------------- */
/** Thời điểm (giây tuyệt đối) mà máy quay s8 còn lại là máy quay của PhanBanGiay: c2-4 bắt đầu */
export const T_C24 = KHUNG_C24 / FPS;
/** Máy quay cơ sở của PhanBanGiay (không trôi nhẹ) tại giây bản thử tb: bỏ phần trôi mà mayBanGiay đã cộng (k = 1 sau 1,2 s đầu) */
const coSoBanGiay = (tb: number): Cam => {
  const c = mayBanGiay(tb);
  return {x: c.x - TROI.px * Math.sin(tb * 0.8), y: c.y - TROI.px * 0.9 * Math.cos(tb * 0.6), z: c.z / (1 + TROI.zoom * Math.sin(tb * 1.1))};
};
const cam24 = coSoBanGiay(giayThu(KHUNG_C24));
export const KHOA_SAU: CamKey[] = [
  [T_C24, cam24.x, cam24.y, cam24.z],
  K(4000, 6450, 880, 0.63), // tiếp tục lùi xa: bàn còn ánh đèn, ô cửa trong hình vẽ sáng
  K(4050, 7050, 780, 0.62),
  K(4086, 7900, 640, 0.7), // "Năm 1923": trượt sang phải
  K(4112, 8760, 600, 0.96, 0.5),
  K(4160, 9010, 600, 1.06), // tấm huy chương
  K(4192, 9180, 520, 1.12), // "Banting và Macleod"
  K(4246, 9230, 640, 1.16), // "chia tiền thưởng"
  K(4298, 9260, 760, 1.12),
  K(4316, 9500, 700, 1.04), // sang tờ chứng nhận
  K(4350, 10500, 600, 0.98),
  K(4390, 10760, 570, 1.1),
  K(4436, 10900, 560, 1.06), // "với giá một đô la"
  K(4480, 10980, 600, 1.0),
  K(KHUNG_HET_CH2, 10800, 620, 0.9), // nghỉ 2,4 s: lùi chậm
];
const coSau = makeCamera(KHOA_SAU, {troi: false});
/** Trôi nhẹ liên tục, dùng cùng pha (theo giây bản thử) với mayBanGiay để không khựng ở chỗ nối */
export const mayLichSuSau = (t: number): Cam => {
  const tb = giayThu(t * FPS);
  const b = coSau(t);
  return {x: b.x + TROI.px * Math.sin(tb * 0.8), y: b.y + TROI.px * 0.9 * Math.cos(tb * 0.6), z: b.z * (1 + TROI.zoom * Math.sin(tb * 1.1))};
};
export const DOAN_DO_SAU = {tu: T_C24, den: KHUNG_HET_CH2 / FPS};

/* ---------------- Chương 4: phòng khám ---------------- */
export const KHOA_PK: CamKey[] = [
  K(KHUNG_CH4, 700, 690, 1.1), // mở bằng chuyển động tại chỗ: người bệnh và tấm bảng
  K(6430, 820, 670, 1.16),
  K(6472, 1000, 600, 1.28), // "Với type 1": tấm bảng
  K(6540, 1060, 545, 1.31),
  K(6605, 1170, 520, 1.38), // độ phóng ≤ 1,38: tấm bảng Type 1 và bàn cân không vượt 70% bề ngang; trượt sang phải thay cho phóng thêm
  K(6650, 1330, 520, 1.32),
  K(6710, 1750, 520, 1.1), // sang bàn cân
  K(6760, 1900, 500, 1.04),
  K(6809, 2030, 490, 1.14),
  K(6870, 1950, 485, 1.22), // quả cân rơi lên đĩa trái
  K(6930, 1800, 480, 1.14),
  K(7040, 1900, 500, 1.0),
  K(7090, 2150, 560, 1.04), // viên đường
  K(7150, 2450, 600, 1.05),
  K(7200, 2700, 560, 1.12), // vào thùng "không trực tiếp gây bệnh"
  K(7262, 2450, 520, 1.2),
  K(7320, 2150, 520, 1.12), // đồ uống và quả cân "có liên quan"
  K(7373, 1950, 520, 1.16),
  K(7420, 3100, 880, 1.25), // sang ba người hạt đậu
  K(7480, 3450, 880, 1.3),
  K(7525, 3600, 860, 1.32),
  K(7570, 4700, 540, 1.0), // ô cửa sáng đèn
  K(KHUNG_HET_CH4, CUA_SO_PK.x + 40, CUA_SO_PK.y + 10, 1.22),
];
const coPk = makeCamera(KHOA_PK, {troi: {px: 6, zoom: 0.005}});
export const mayPhongKham = (t: number): Cam => coPk(t);
export const DOAN_DO_PK = {tu: KHUNG_CH4 / FPS, den: KHUNG_HET_CH4 / FPS};
