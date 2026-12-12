/* Máy quay của KHE B (theo giây TUYỆT ĐỐI của video = khung / 30):
   - mayLichSu: cả Chương 2 trên bàn giấy. Mốc đầu đúng HOME (960, 540), độ phóng 1, không trôi: khung đầu khớp khung cuối Chương 1 (tờ giấy Phố gan lấp giữa bàn).
     Đi một chiều dọc bàn: lịch 1965, nhà khoa học, bản đồ Úc, hình virus, huy chương, ống huyết tương, hai tờ 1981 và 1986, dải giấy cuộn.
   - mayNgaTu: cả Chương 4: cầu nhỏ, bốn biển ở ngã tư, con đường xanh, căn bếp, hiên nhà. Cuối c4-7 lùi rồi dừng, sau câu tiến xuyên ô cửa sổ sáng đèn.
   Mốc đặt theo lời đọc (tuKhoa), trôi nhẹ liên tục cộng thêm sau 1,2 giây đầu, tắt ở đoạn xuyên cửa. */
import {makeCamera, smooth, type Cam, type CamKey} from '../../src/dai/the-gioi/the-gioi-math';
import {HOME_BAN, FPS, HUY_CHUONG, KHUNG_CH2, KHUNG_CH4, KHUNG_HET_CH2, KHUNG_HET_CH4, O_CUA, T21, T22, T23, T24, T25, T26, T27, T41, T42, T43, T44, T45, T46, T47, T_HET_LOI_C47} from './ch-b-hang';

const TROI = {px: 6, zoom: 0.005};
const troi = (b: Cam, t: number, k: number): Cam => ({x: b.x + k * TROI.px * Math.sin(t * 0.8), y: b.y + k * TROI.px * 0.9 * Math.cos(t * 0.6), z: b.z * (1 + k * TROI.zoom * Math.sin(t * 1.1))});

/* ---------------- Chương 2 ---------------- */
const T_CH2 = KHUNG_CH2 / FPS;
const T_HET2 = KHUNG_HET_CH2 / FPS;
export const KHOA_LICH_SU: CamKey[] = [
  [T_CH2, HOME_BAN.x, HOME_BAN.y, 1.0, 0], // đúng khung cuối Chương 1: tờ giấy Phố gan ở giữa
  [T21.nam + 0.9, 1960, 520, 1.1], // tờ lịch 1965
  [T21.nhaNC + 0.55, 2780, 620, 1.22], // nhà khoa học
  [T21.congBo + 0.7, 3080, 600, 1.2],
  [T21.mau - 0.2, 3750, 560, 1.1], // bản đồ Úc, ống máu
  [T21.voiThe + 0.2, 3980, 580, 1.22],
  [T22.nhanRa - 1.9, 4620, 540, 1.1], // theo nét mực sang trạm B
  [T22.nhanRa + 1.2, 5200, 520, 1.1], // hình virus vẽ mực
  [T23.lopVo - 0.2, 5200, 520, 1.25],
  [T23.hbsag + 0.2, 5230, 520, 1.2], // ba lá cờ
  [T23.xetNghiem - 0.2, 5420, 600, 1.22], // ống xét nghiệm
  [T24.nam - 1.1, 5560, 580, 1.2],
  [T24.nam + 0.6, 6780, 520, 1.12], // lịch 1976
  [T24.nobel - 0.3, 6960, 540, 1.2], // huy chương
  [T25.ong + 0.3, 7800, 640, 1.15], // ống huyết tương
  [T25.tinhChe + 0.5, 8100, 640, 1.2], // phễu lọc
  [T25.virus + 0.1, 8200, 690, 1.2], // cờ nhỏ rơi vào lọ
  [T25.vacxin + 0.4, 8280, 760, 1.2], // lọ vắc-xin sáng
  [T26.vacxin + 0.7, 9050, 580, 1.1], // tờ 1981
  [T26.n1981 + 0.9, 9380, 580, 1.14],
  [T26.n1986 - 0.1, 10200, 580, 1.1], // trượt sang tờ 1986
  [T26.nam - 0.6, 10480, 600, 1.18],
  [T27.tu - 0.1, 10850, 590, 1.0], // sang dải giấy
  [T27.vacxin + 0.5, 12400, 580, 0.9], // chạy dọc dải
  [T27.chua, 12640, 580, 1.15], // dừng ở lọ vắc-xin đầu tiên
  [T_HET2 - 0.2, 12660, 570, 1.24],
];
const coLichSu = makeCamera(KHOA_LICH_SU, {troi: false});
/** Máy quay Chương 2: trôi nhẹ chỉ bật sau 1,2 s đầu để khung đầu khớp Chương 1 */
export const mayLichSu = (t: number): Cam => troi(coLichSu(t), t, smooth((t - T_CH2) / 1.2));
export const DOAN_DO_B2 = {tu: T_CH2, den: T_HET2};

/* ---------------- Chương 4 ---------------- */
const T_CH4 = KHUNG_CH4 / FPS;
const T_HET4 = KHUNG_HET_CH4 / FPS;
/** Khoảng đẩy xuyên cửa: bắt đầu khi hết lời, kín ánh sáng trước ranh một chút */
export const T_XUYEN = {tu: T_HET_LOI_C47 + 0.05, den: T_HET4 - 0.7};
export const KHOA_NGA_TU: CamKey[] = [
  [T_CH4, 900, 650, 1.08],
  [T41.virus + 1.5, 1000, 640, 1.12],
  [T41.mau + 0.9, 1050, 620, 1.14], // giữ cả hai hạt đậu trong khung khi giọt qua cầu
  [T41.vao + 0.6, 1130, 620, 1.1],
  [T41.chuaNhiem + 0.5, 1300, 610, 1.06],
  [T42.bon, 1900, 600, 1.1],
  [T42.mot, 2450, 600, 1.14], // biển một và hai
  [T42.hai + 0.6, 2650, 600, 1.12],
  [T43.ba, 3100, 590, 1.05],
  [T43.kim + 0.8, 3350, 580, 1.12], // biển ống tiêm
  [T43.bon + 0.6, 3650, 590, 1.22], // giá dụng cụ
  [T43.xam, 3700, 590, 1.25],
  [T44.con - 0.2, 3750, 640, 1.1],
  [T44.khongLay + 1.4, 4100, 650, 1.05], // con đường xanh
  [T44.an, 4750, 650, 1.05],
  [T44.chenDua, 5250, 650, 1.05],
  [T44.hon, 5750, 650, 1.05],
  [T45.mot - 0.15, 6200, 640, 1.05], // tới cửa nhà
  [T45.mot + 1.05, 6900, 640, 1.12], // vào bếp
  [T45.omCon + 0.1, 7300, 650, 1.2],
  [T45.khongAi, 7400, 650, 1.22],
  [T45.xaLanh + 1.2, 7500, 645, 1.2],
  [T46.nguoiThan + 0.5, 7700, 650, 1.2],
  [T46.vacxin + 0.1, 7900, 645, 1.28], // trạm nhỏ cạnh bàn ăn
  [T46.mienDich + 0.1, 8050, 650, 1.2],
  [T47.va + 0.8, 8700, 580, 1.0], // ra hiên
  [T47.nhiem + 0.7, 9300, 540, 1.15],
  [T47.khongPhai + 0.5, 9460, 520, 1.3], // ô cửa sáng đèn
  [T47.nhieu + 0.6, 9500, 530, 1.1], // lùi
  [T47.moiSinh + 0.5, 9500, 540, 0.95],
  [T_XUYEN.tu, 9500, 540, 0.9], // dừng
  [T_XUYEN.den, O_CUA.x, O_CUA.y, 6.5], // tiến xuyên ô cửa
  [T_HET4, O_CUA.x, O_CUA.y, 6.5, 0],
];
const coNgaTu = makeCamera(KHOA_NGA_TU, {troi: false});
/** Máy quay Chương 4: trôi nhẹ chỉ khi chưa tiến xuyên cửa */
export const mayNgaTu = (t: number): Cam => troi(coNgaTu(t), t, smooth((t - T_CH4) / 1.2) * (1 - smooth((t - (T_XUYEN.tu - 0.2)) / 0.4)));
export const DOAN_DO_B4 = {tu: T_CH4, den: T_HET4};
void HUY_CHUONG;
