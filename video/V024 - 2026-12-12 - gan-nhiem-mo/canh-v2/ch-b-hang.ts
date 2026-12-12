/* Hằng số và mốc của KHE B V024: bố cục toạ độ thế giới (bàn giấy Chương 2, quảng trường Phố gan buổi sáng Chương 4) và mốc giây TUYỆT ĐỐI theo lời đọc (moc-day-du.ts, tra theo mã cảnh).
   Không import tệp có ảnh để test chạy được dưới node. Mọi hành động chính của hình rơi vào mốc của một chữ (tuKhoa theo chỉ mục chữ trong lời của cảnh), không đặt giây tay. */
import {canh, tuKhoa} from './moc-day-du';

export const FPS = 30;
/** Khung bắt đầu / hết (độc quyền) của một cảnh theo mã, tính như khungCanh ở day-du-chung.tsx (không import để khỏi kéo theo React) */
export const khungCuaCanh = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return {tu: Math.round(c.batDau * FPS), den: Math.round(c.hetCanh * FPS)};
};
export const giayCuaCanh = (id: string) => {
  const k = khungCuaCanh(id);
  return {tu: k.tu / FPS, den: k.den / FPS};
};
/** Giây hết lời của cảnh (sau đó là khoảng nghỉ không lời) */
export const ketLoiCanh = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return c.ketThuc;
};

/* ============================== CHƯƠNG 2: BÀN GIẤY ============================== */
export const HOME_BAN = {x: 960, y: 540};
export const KHUNG_CH2 = khungCuaCanh('c2-1').tu;
export const KHUNG_HET_CH2 = khungCuaCanh('c2-7').den;
export const MAU_BAN = '#e3cfa6';

/** Tờ giấy Phố gan (điểm nối từ Chương 1): 1500x844 căn giữa khung 1920x1080 khi máy quay ở HOME, độ phóng 1 */
export const TO_PHO_GAN = {x: 960, y: 540, w: 1500, h: 844};
/** Trạm A (c2-1): lịch 1980, tờ giấy ghi Mayo Clinic, nhà khoa học nét mực, hai hàng 20 lam kính, kính hiển vi với vòng thị trường mẫu mô */
export const LICH_1980 = {x: 2050, y: 500};
export const TO_MAYO = {x: 2640, y: 430, w: 440, h: 250, goc: -3};
export const NHA_KHOA_HOC = {x: 3140, y: 830};
export const LAM_KINH = {x: 3760, y: 760, cot: 10, hang: 2};
export const KINH_HIEN_VI = {x: 4300, y: 880, s: 1.25};
export const THI_TRUONG = {x: 4760, y: 520, r: 210};
/** Trạm B (c2-2, c2-3): hộp hồ sơ nhãn trống rồi nhãn NASH */
export const HOP_NASH = {x: 5300, y: 840, w: 440, h: 250};
/** Trạm C (c2-4, c2-5): hộp lớn NAFLD, chồng hồ sơ trống tên, phiếu khảo sát 10 ô */
export const HOP_NAFLD = {x: 6350, y: 830, w: 560, h: 330};
export const CHONG_HO_SO = {x: 5760, y: 890, w: 250};
export const PHIEU = {x: 7380, y: 580, w: 400, h: 540};
/** Trạm D (c2-6): lịch tháng 6 năm 2023 và tờ đồng thuận với ba con dấu */
export const LICH_2023 = {x: 8180, y: 470};
export const TO_DONG_THUAN = {x: 8900, y: 620, w: 800, h: 620, goc: -1};
export const CON_DAU = [
  {x: 8610, y: 690},
  {x: 8900, y: 690},
  {x: 9190, y: 690},
];
export const R_DAU = 100;
/** Trạm E (c2-7): hai hộp đặt cạnh nhau, nhãn mới đè nhãn cũ, con dấu 98% */
export const HOP_NAFLD2 = {x: 10180, y: 850, w: 480, h: 270};
export const HOP_NASH2 = {x: 10860, y: 850, w: 480, h: 270};
export const DAU_98 = {x: 10520, y: 470, r: 120};

/** Mốc theo lời (giây tuyệt đối), chỉ số chữ trong lời của cảnh (xem timeline: c2-1 "Năm 1980, ở Mayo Clinic, Hoa Kỳ, bác sĩ Ludwig và đồng nghiệp mô tả hai mươi bệnh nhân…") */
export const T21 = {nam: tuKhoa('c2-1', 1), mayo: tuKhoa('c2-1', 3), ludwig: tuKhoa('c2-1', 9), haiMuoi: tuKhoa('c2-1', 15), benhNhan: tuKhoa('c2-1', 17), tonThuong: tuKhoa('c2-1', 21), gionghet: tuKhoa('c2-1', 23), kinh: tuKhoa('c2-1', 31)};
export const T22 = {khongUong: tuKhoa('c2-2', 4), benh: tuKhoa('c2-2', 12), chuaCo: tuKhoa('c2-2', 18), ten: tuKhoa('c2-2', 20)};
export const T23 = {datTen: tuKhoa('c2-3', 3), viem: tuKhoa('c2-3', 6), khongDoRuou: tuKhoa('c2-3', 10), viet: tuKhoa('c2-3', 13), nash: tuKhoa('c2-3', 15)};
export const T24 = {vesau: tuKhoa('c2-4', 1), nhieu: tuKhoa('c2-4', 6), caNhom: tuKhoa('c2-4', 9), nafld: tuKhoa('c2-4', 22), gom: tuKhoa('c2-4', 23), nhe: tuKhoa('c2-4', 24), cuViem: tuKhoa('c2-4', 29), nash: tuKhoa('c2-4', 33)};
export const T25 = {tenCu: tuKhoa('c2-5', 0), vuong: tuKhoa('c2-5', 5), khongDoRuou: tuKhoa('c2-5', 16), honMotNua: tuKhoa('c2-5', 20), khaoSat: tuKhoa('c2-5', 24), khongDoRuou2: tuKhoa('c2-5', 28), fatty: tuKhoa('c2-5', 33), kyThi: tuKhoa('c2-5', 39)};
export const T26 = {thang: tuKhoa('c2-6', 0), sau: tuKhoa('c2-6', 1), n2023: tuKhoa('c2-6', 3), ba: tuKhoa('c2-6', 4), hoaKy: tuKhoa('c2-6', 10), chauAu: tuKhoa('c2-6', 12), myLatinh: tuKhoa('c2-6', 15), congBo: tuKhoa('c2-6', 17), tenMoi: tuKhoa('c2-6', 21)};
export const T27 = {masld: tuKhoa('c2-7', 3), mash: tuKhoa('c2-7', 5), nash: tuKhoa('c2-7', 8), nhom: tuKhoa('c2-7', 11), doiChieu: tuKhoa('c2-7', 15), p98: tuKhoa('c2-7', 17), nafld: tuKhoa('c2-7', 22), phuHop: tuKhoa('c2-7', 24), ban: tuKhoa('c2-7', 28), tenCu: tuKhoa('c2-7', 33), hoSo: tuKhoa('c2-7', 36)};

export type KhoangNhan = {tu: number; den: number};
const C21 = giayCuaCanh('c2-1');
const C22 = giayCuaCanh('c2-2');
const C24 = giayCuaCanh('c2-4');
const C25 = giayCuaCanh('c2-5');
const C27 = giayCuaCanh('c2-7');
/** Khoảng sống của từng nhãn chữ ở Chương 2 (giây tuyệt đối): nhãn viết tay, hai tem dán trên hộp và thẻ "Hình minh họa". Thành phần vẽ dùng đúng các khoảng này; test đếm số nhãn cùng lúc (<= 2).
   Con dấu tròn, nhãn dán sẵn trên hộp (NAFLD, NASH, MASLD, MASH), lịch và thẻ tên là VẬT trên bàn, không tính. */
export const NHAN_B2 = {
  mayo: {tu: T21.mayo - 0.25, den: T21.haiMuoi - 0.15},
  haiMuoiBenhNhan: {tu: T21.haiMuoi - 0.1, den: C21.den - 1.0},
  chuaCoTen: {tu: T22.chuaCo - 0.3, den: C22.den + 1.3},
  nhe: {tu: T24.nhe - 0.15, den: T24.cuViem - 0.1},
  nashCoViem: {tu: T24.cuViem - 0.05, den: C24.den - 0.15},
  temKhongDoRuou: {tu: T25.khongDoRuou - 0.15, den: T25.kyThi + 0.9},
  temFatty: {tu: T25.fatty - 0.1, den: T25.kyThi + 0.9},
  hinhMinhHoa: {tu: T25.honMotNua - 0.2, den: T25.khongDoRuou2 - 0.2},
  nhomDoiChieu: {tu: T27.nhom - 0.15, den: C27.den - 3.0},
} satisfies Record<string, KhoangNhan>;
export const DANH_SACH_NHAN_B2: KhoangNhan[] = Object.values(NHAN_B2);
/** Dòng nguồn "Đồng thuận 2023" (c2-5), 28 px trở lên */
export const NGUON_B2 = {tu: T25.khaoSat - 0.2, den: T25.kyThi + 0.9};

/* ============================== CHƯƠNG 4: QUẢNG TRƯỜNG PHỐ GAN BUỔI SÁNG ============================== */
export const KHUNG_CH4 = khungCuaCanh('c4-1').tu;
export const KHUNG_HET_CH4 = khungCuaCanh('c4-8').den;
export const HOME_QT = {x: 2100, y: 540};
/** Mặt đất (đường lát đá), đáy khung nhìn */
export const MAT_DAT = 880;
/** Lá gan nằm cố định trên màn hình (toạ độ màn hình 1920x1080), co lại từ giữa trời lên đỉnh khung */
export const GAN_LON = {x: 960, y: 330, w: 560};
export const GAN_NHO = {x: 960, y: 150, w: 240};
/** Bốn biển gỗ yếu tố nguy cơ: tâm cột; bảng cao 250 trên cột 330; hai tầng gộp thành khung hội chứng */
export const BIEN_X = [1500, 1900, 2300, 2700];
export const BIEN_BANG = {w: 300, h: 250, cao: 330};
export const KHUNG_HC = {x: 2100, y: 640, w: 760, h: 480};
/** Ô của bốn biển trong khung hội chứng (lệch so với tâm khung, thứ tự thừa cân, đường huyết, mỡ máu, huyết áp) */
export const O_KHUNG: [number, number][] = [
  [-190, -125],
  [190, -125],
  [-190, 125],
  [190, 125],
];
/** Hạt móc đầu sợi chỉ ở c4-1: bốn móc dưới đầu bốn biển và ba móc khác (không sợi nào đậm hơn) */
export const MOC_SOI = [
  {x: 1280, y: 690},
  {x: 1500, y: 440},
  {x: 1900, y: 440},
  {x: 2100, y: 700},
  {x: 2300, y: 440},
  {x: 2700, y: 440},
  {x: 2930, y: 690},
];
/** Toà nhà tiêu chí (c4-4): mặt tiền, năm ô đèn */
export const TOA = {x: 3900, y: MAT_DAT, w: 1300, h: 470};
export const O_DEN_X = [3440, 3670, 3900, 4130, 4360];
export const O_DEN_Y = 700;
export const O_DEN = {w: 200, h: 220};
/** Chuỗi xoắn (c4-5) */
export const XOAN = {x: 4880, y: 640};
/** Hàng hạt đậu (c4-6): bảy hạt đi qua phố; x thế giới = X0 + chỉ số * KHOANG + V * (t - mốc đầu) */
export const HANG_HAT = {x0: 5200, khoang: 190, v: 170, n: 7};
/** Thang trượt ba nấc (c4-7) */
export const THANG = {x: 7900, y: 640, w: 940};
/** Ngôi nhà ở nhỏ cuối phố (c4-8): ô cửa vuông, tâm ô cửa; máy quay đẩy xuyên ô cửa này */
export const NHA_O = {x: 9100, y: MAT_DAT, w: 580};
export const O_CUA = {x: 9100, y: 680, w: 340, h: 280};
export const MAU_AN_SANG = '#fff3d9';

export const T41 = {gan: tuKhoa('c4-1', 0), yeuTo: tuKhoa('c4-1', 5), gop: tuKhoa('c4-1', 8), khong: tuKhoa('c4-1', 10), thuPham: tuKhoa('c4-1', 13)};
export const T42 = {thua: tuKhoa('c4-2', 6), kham: tuKhoa('c4-2', 11), mo: tuKhoa('c4-2', 18), huyetAp: tuKhoa('c4-2', 23)};
export const T43 = {khi: tuKhoa('c4-3', 0), cungNhau: tuKhoa('c4-3', 4), hoiChung: tuKhoa('c4-3', 9), nguyCo: tuKhoa('c4-3', 13)};
export const T44 = {chanDoan: tuKhoa('c4-4', 1), masld: tuKhoa('c4-4', 3), itNhat: tuKhoa('c4-4', 12), nam: tuKhoa('c4-4', 16), canNang: tuKhoa('c4-4', 21), duongHuyet: tuKhoa('c4-4', 26), huyetAp: tuKhoa('c4-4', 28), haiLoai: tuKhoa('c4-4', 31), moMau: tuKhoa('c4-4', 33), chauA: tuKhoa('c4-4', 37), bmi: tuKhoa('c4-4', 45), tu23: tuKhoa('c4-4', 47)};
/** Mốc từng ô đèn sáng: cân nặng, đường huyết, huyết áp, mỡ máu thứ nhất và thứ hai */
export const T_DEN = [T44.canNang, T44.duongHuyet, T44.huyetAp, T44.haiLoai, T44.moMau];
export const T45 = {gen: tuKhoa('c4-5', 0), soGen: tuKhoa('c4-5', 5), dePhai: tuKhoa('c4-5', 12)};
export const T46 = {khongChi: tuKhoa('c4-6', 4), nguoiBeo: tuKhoa('c4-6', 8), nguoi: tuKhoa('c4-6', 10), canNang: tuKhoa('c4-6', 12), binhThuong: tuKhoa('c4-6', 14)};
export const T47 = {ruou: tuKhoa('c4-7', 0), khongPhai: tuKhoa('c4-7', 5), gan: tuKhoa('c4-7', 11), metald: tuKhoa('c4-7', 21), nhieuHon: tuKhoa('c4-7', 23), benhGan: tuKhoa('c4-7', 26), ban: tuKhoa('c4-7', 30), caHai: tuKhoa('c4-7', 34)};
export const T48 = {gen: tuKhoa('c4-8', 0), khongDoBan: tuKhoa('c4-8', 7), gan: tuKhoa('c4-8', 11), khongPhai: tuKhoa('c4-8', 14), ai: tuKhoa('c4-8', 18)};

const D41 = giayCuaCanh('c4-1');
const D42 = giayCuaCanh('c4-2');
const D43 = giayCuaCanh('c4-3');
const D44 = giayCuaCanh('c4-4');
const D45 = giayCuaCanh('c4-5');
const D46 = giayCuaCanh('c4-6');
const D47 = giayCuaCanh('c4-7');
const D48 = giayCuaCanh('c4-8');
/** Hết lời cảnh c4-8 (giây): sau đó là khoảng nghỉ không lời, máy quay đẩy xuyên ô cửa */
export const T_HET_LOI_C48 = ketLoiCanh('c4-8');
/** Giây bắt đầu Chương 5 (khung = Math.round(giây x 30)): mọi hình Chương 4 hết ở khung KHUNG_HET_CH4 - 1 */
export const T_HET_CH4 = KHUNG_HET_CH4 / FPS;
export const T_XUYEN = {tu: T_HET_LOI_C48 + 0.05, den: T_HET_CH4 - 0.7};

/** Khoảng sống của các nhãn viên thuốc (NhanThe) và chữ viết tay ở Chương 4 (giây tuyệt đối). Thang trượt: ba nhãn nối nhau; cuối cảnh hai vòng giao nhau mang hai nhãn. */
export const NHAN_B4 = {
  thua: {tu: T42.thua - 0.15, den: T42.kham - 0.2},
  kham: {tu: T42.kham - 0.15, den: T42.mo - 0.2},
  mo: {tu: T42.mo - 0.15, den: T42.huyetAp - 0.15},
  huyetAp: {tu: T42.huyetAp - 0.1, den: D42.den - 0.1},
  hoiChung: {tu: T43.hoiChung - 0.1, den: D43.den + 0.2},
  bmi: {tu: T44.chauA - 0.5, den: D44.den},
  gen: {tu: T45.gen - 0.1, den: D45.den - 0.2},
  hinhMinhHoa: {tu: T46.khongChi - 0.1, den: D46.den - 0.2},
  masld: {tu: T47.gan - 0.15, den: T47.metald - 0.3},
  metald: {tu: T47.metald - 0.1, den: T47.benhGan - 0.2},
  benhGanDoRuou: {tu: T47.benhGan - 0.1, den: T47.ban - 0.35},
  giaoMasld: {tu: T47.caHai - 0.5, den: D47.den + 0.1},
  giaoBenhGan: {tu: T47.caHai - 0.5, den: D47.den + 0.1},
  khongLoi: {tu: T48.khongPhai - 0.6, den: T_HET_LOI_C48 + 0.5},
} satisfies Record<string, KhoangNhan>;
export const DANH_SACH_NHAN_B4: KhoangNhan[] = Object.values(NHAN_B4);
/** Dòng nguồn "Hướng dẫn châu Âu 2024" (c4-4), 28 px trở lên */
export const NGUON_B4 = {tu: T44.chauA - 0.3, den: D44.den + 0.2};
export const CANH_B4 = {D41, D42, D43, D44, D45, D46, D47, D48};
