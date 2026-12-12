/* Máy quay của KHE B V024 (theo giây TUYỆT ĐỐI của video = khung / 30):
   - mayLichSu: cả Chương 2 trên bàn giấy. Mốc đầu đúng HOME (960, 540), độ phóng 1, không trôi: khung đầu khớp khung cuối Chương 1 (tờ giấy Phố gan lấp giữa bàn).
     Đi một chiều dọc bàn: lịch 1980, nhà khoa học, hai hàng lam kính, kính hiển vi, hộp hồ sơ NASH, hộp lớn NAFLD, phiếu khảo sát, ba con dấu, hai hộp nhãn mới.
   - mayQuangTruong: cả Chương 4 trên quảng trường Phố gan buổi sáng: bốn biển, khung hội chứng, toà nhà năm đèn, chuỗi xoắn, hàng hạt đậu, thang trượt, ngôi nhà ở.
     Cuối c4-8 lùi rồi dừng tới hết lời, sau đó đẩy xuyên ô cửa (cầu nối 4→5).
   Mốc đặt theo lời đọc (tuKhoa), trôi nhẹ liên tục cộng thêm sau 1,2 giây đầu, tắt ở đoạn xuyên cửa. */
import {makeCamera, smooth, type Cam, type CamKey} from '../../src/dai/the-gioi/the-gioi-math';
import {FPS, HOME_BAN, KHUNG_CH2, KHUNG_CH4, KHUNG_HET_CH2, KHUNG_HET_CH4, O_CUA, T21, T22, T23, T24, T25, T26, T27, T41, T42, T43, T44, T45, T46, T47, T48, T_XUYEN} from './ch-b-hang';

const TROI = {px: 6, zoom: 0.005};
const troi = (b: Cam, t: number, k: number): Cam => ({x: b.x + k * TROI.px * Math.sin(t * 0.8), y: b.y + k * TROI.px * 0.9 * Math.cos(t * 0.6), z: b.z * (1 + k * TROI.zoom * Math.sin(t * 1.1))});

/* ---------------- Chương 2 ---------------- */
const T_CH2 = KHUNG_CH2 / FPS;
const T_HET2 = KHUNG_HET_CH2 / FPS;
export const KHOA_LICH_SU: CamKey[] = [
  [T_CH2, HOME_BAN.x, HOME_BAN.y, 1.0, 0], // đúng khung cuối Chương 1: tờ giấy Phố gan ở giữa
  [T21.nam + 0.9, 1960, 520, 1.1], // lịch 1980
  [T21.mayo + 0.35, 2650, 560, 1.15], // tờ ghi Mayo Clinic
  [T21.ludwig + 0.15, 3080, 620, 1.2], // nhà khoa học và thẻ tên
  [T21.haiMuoi + 0.2, 3600, 640, 1.15], // hai hàng lam kính
  [T21.tonThuong + 0.7, 4400, 580, 1.1], // vòng thị trường mẫu mô
  [T22.benh + 0.2, 4750, 590, 1.1], // dấu hỏi bay lên
  [T23.viem - 0.2, 5000, 600, 1.1], // hộp hồ sơ nhãn trống cạnh thị trường
  [T23.nash - 0.4, 5200, 650, 1.3], // viết NASH lên nhãn
  [T24.vesau + 0.7, 5800, 650, 1.05], // chồng hồ sơ trống tên
  [T24.caNhom + 0.4, 6300, 640, 1.1], // hộp lớn NAFLD
  [T24.nhe - 0.2, 6380, 620, 1.22], // mở nắp, hai ngăn mẫu mô
  [T25.tenCu + 1.4, 6600, 620, 1.1],
  [T25.honMotNua + 0.4, 6740, 610, 1.05], // phiếu khảo sát, hộp NAFLD còn trong khung
  [T25.fatty + 1.2, 6960, 620, 1.12],
  [T26.thang + 0.45, 8100, 560, 1.1], // lịch tháng 6 năm 2023
  [T26.chauAu + 0.5, 8820, 620, 1.1], // ba con dấu
  [T26.congBo + 1.2, 9000, 620, 1.0],
  [T27.masld - 0.5, 9980, 650, 1.1], // hộp NAFLD, nhãn MASLD dán đè
  [T27.mash + 0.4, 10500, 650, 1.05], // hộp NASH, nhãn MASH dán đè
  [T27.p98 + 0.5, 10500, 560, 1.05], // con dấu 98%
  [T27.phuHop, 10380, 600, 0.98], // lùi dần, trượt qua hai hộp
  [T27.tenCu, 10640, 610, 0.9],
  [T_HET2 - 0.2, 10540, 620, 0.84],
];
const coLichSu = makeCamera(KHOA_LICH_SU, {troi: false});
/** Máy quay Chương 2: trôi nhẹ chỉ bật sau 1,2 s đầu để khung đầu khớp Chương 1 */
export const mayLichSu = (t: number): Cam => troi(coLichSu(t), t, smooth((t - T_CH2) / 1.2));
export const DOAN_DO_B2 = {tu: T_CH2, den: T_HET2};

/* ---------------- Chương 4 ---------------- */
const T_CH4 = KHUNG_CH4 / FPS;
const T_HET4 = KHUNG_HET_CH4 / FPS;
export const KHOA_QUANG_TRUONG: CamKey[] = [
  [T_CH4, 2100, 580, 1.0],
  [T41.khong, 2100, 570, 1.06], // đẩy nhẹ vào lá gan và sợi chỉ
  [T42.thua - 0.2, 1960, 575, 1.1], // sang biển một
  [T42.kham + 0.3, 2060, 575, 1.02],
  [T42.mo + 0.3, 2210, 575, 1.0],
  [T42.huyetAp + 0.4, 2330, 580, 1.0], // biển bốn
  [T43.cungNhau + 0.5, 2150, 590, 1.06], // bốn biển gom về khung
  [T43.hoiChung + 0.4, 2100, 605, 1.06], // khung hội chứng
  [T44.chanDoan + 0.4, 3300, 610, 1.0], // sang toà nhà tiêu chí
  [T44.itNhat + 0.3, 3750, 600, 1.12],
  [T44.canNang + 0.2, 3600, 640, 1.25], // ô đèn một, hai
  [T44.huyetAp + 0.7, 4000, 640, 1.15],
  [T44.chauA, 3800, 620, 1.1],
  [T44.bmi + 0.6, 3560, 630, 1.28], // ô đèn một và thẻ BMI
  [T45.gen + 0.4, 4400, 600, 1.08],
  [T45.soGen + 0.3, 4880, 590, 1.1], // chuỗi xoắn
  [T46.khongChi - 0.1, 5700, 610, 1.0],
  [T46.nguoi, 6250, 620, 1.0],
  [T46.binhThuong + 0.9, 6750, 620, 1.0], // hàng hạt đậu
  [T47.ruou + 1.5, 7700, 610, 1.0],
  [T47.gan + 0.5, 7780, 590, 1.08], // thang trượt
  [T47.benhGan + 0.3, 8020, 580, 1.12],
  [T47.caHai + 0.8, 7950, 600, 1.05], // hai vòng giao nhau
  [T48.gen + 2.0, 9050, 590, 1.05], // sang ngôi nhà ở
  [T48.gan + 0.8, 9100, 590, 1.0], // lùi
  [T_XUYEN.tu, O_CUA.x, 580, 0.92], // dừng (hết lời)
  [T_XUYEN.den, O_CUA.x, O_CUA.y, 6.5], // đẩy xuyên ô cửa
  [T_HET4, O_CUA.x, O_CUA.y, 6.5, 0],
];
const coQuangTruong = makeCamera(KHOA_QUANG_TRUONG, {troi: false});
/** Máy quay Chương 4: trôi nhẹ chỉ khi chưa đẩy xuyên cửa */
export const mayQuangTruong = (t: number): Cam => troi(coQuangTruong(t), t, smooth((t - T_CH4) / 1.2) * (1 - smooth((t - (T_XUYEN.tu - 0.2)) / 0.4)));
export const DOAN_DO_B4 = {tu: T_CH4, den: T_HET4};
void T22;
