/* Hằng số và mốc của KHE B: bố cục toạ độ thế giới (bàn giấy Chương 2, Ngã tư và bếp nhà Chương 4) và mốc giây TUYỆT ĐỐI theo lời đọc (moc-day-du.ts, tra theo mã cảnh).
   Không import tệp có ảnh để test chạy được dưới node. Mọi hành động chính của hình rơi vào mốc của một chữ (tuKhoa theo chỉ mục chữ), không đặt giây tay. */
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

/* ============================== CHƯƠNG 2: BÀN GIẤY ============================== */
export const HOME_BAN = {x: 960, y: 540};
export const KHUNG_CH2 = khungCuaCanh('c2-1').tu;
export const KHUNG_HET_CH2 = khungCuaCanh('c2-7').den;
export const MAU_BAN = '#e3cfa6';

/** Tờ giấy Phố gan (điểm nối từ Chương 1): 1500x844 căn giữa khung 1920x1080 khi máy quay ở HOME, độ phóng 1 */
export const TO_PHO_GAN = {x: 960, y: 540, w: 1500, h: 844};
/** Trạm A (c2-1): tờ lịch năm 1965, nhà khoa học nét mực, tờ bản đồ nước Úc và ống máu */
export const LICH_1965 = {x: 2050, y: 500};
export const NHA_KHOA_HOC = {x: 2880, y: 800};
export const TO_UC = {x: 3700, y: 520, w: 820, h: 640, goc: -1.2};
export const ONG_MAU_UC = {x: 4180, y: 740};
/** Trạm B (c2-2, c2-3): hình virus vẽ mực rồi tô màu; ống xét nghiệm nhỏ */
export const VIRUS_MUC = {x: 5200, y: 520, r: 150};
export const ONG_XN = {x: 5680, y: 700};
/** Trạm C (c2-4): tờ lịch 1976 và huy chương */
export const LICH_1976 = {x: 6500, y: 480};
export const HUY_CHUONG = {x: 7050, y: 520};
/** Trạm D (c2-5): ống huyết tương, phễu lọc, lọ vắc-xin */
export const ONG_HT = {x: 7800, y: 790};
export const PHEU = {x: 8200, y: 520};
export const LO_VX = {x: 8200, y: 1000};
/** Trạm E (c2-6): hai tờ giấy: huyết tương 1981 và bình ủ nấm men 1986 */
export const TO_1981 = {x: 9250, y: 540, w: 820, h: 700, goc: 0.8};
export const LO_HT = {x: 9450, y: 840};
export const LICH_1981 = {x: 9090, y: 440};
export const TO_1986 = {x: 10450, y: 540, w: 820, h: 700, goc: -0.9};
export const BINH_NAM = {x: 10680, y: 850};
export const LICH_1986 = {x: 10290, y: 440};
/** Trạm F (c2-7): dải giấy cuộn ngang, bốn mốc trên dải, đích là lọ vắc-xin */
export const DAI = {x0: 11150, x1: 12750, y: 560, h: 340};
export const MOC_DAI = [DAI.x0 + 150, DAI.x0 + 620, DAI.x0 + 1090, DAI.x1 - 120];

/** Mốc theo lời (giây tuyệt đối), chỉ số chữ trong lời của cảnh */
export const T21 = {nam: tuKhoa('c2-1', 1), nhaNC: tuKhoa('c2-1', 3), blumberg: tuKhoa('c2-1', 5), congBo: tuKhoa('c2-1', 7), kn: tuKhoa('c2-1', 10), mau: tuKhoa('c2-1', 16), banDia: tuKhoa('c2-1', 20), uc: tuKhoa('c2-1', 22), voiThe: tuKhoa('c2-1', 23), gocKn: tuKhoa('c2-1', 29)};
export const T22 = {nhanRa: tuKhoa('c2-2', 3), gan: tuKhoa('c2-2', 8), tacNhan: tuKhoa('c2-2', 12), virus: tuKhoa('c2-2', 18)};
export const T23 = {lopVo: tuKhoa('c2-3', 3), ngoai: tuKhoa('c2-3', 5), beMat: tuKhoa('c2-3', 16), hbsag: tuKhoa('c2-3', 20), denNay: tuKhoa('c2-3', 21), xetNghiem: tuKhoa('c2-3', 26), nhiem: tuKhoa('c2-3', 34)};
export const T24 = {nam: tuKhoa('c2-4', 0), n1976: tuKhoa('c2-4', 1), blumberg: tuKhoa('c2-4', 2), nobel: tuKhoa('c2-4', 6), yhoc: tuKhoa('c2-4', 7)};
export const T25 = {ong: tuKhoa('c2-5', 0), tinhChe: tuKhoa('c2-5', 8), huyetTuong: tuKhoa('c2-5', 14), virus: tuKhoa('c2-5', 19), moDuong: tuKhoa('c2-5', 20), vacxin: tuKhoa('c2-5', 23)};
export const T26 = {vacxin: tuKhoa('c2-6', 0), huyetTuong: tuKhoa('c2-6', 3), my: tuKhoa('c2-6', 9), n1981: tuKhoa('c2-6', 11), tu: tuKhoa('c2-6', 12), n1986: tuKhoa('c2-6', 14), taiToHop: tuKhoa('c2-6', 16), nam: tuKhoa('c2-6', 22), thayThe: tuKhoa('c2-6', 25)};
export const T27 = {tu: tuKhoa('c2-7', 0), den: tuKhoa('c2-7', 4), vacxin: tuKhoa('c2-7', 5), dauTien: tuKhoa('c2-7', 6), chua: tuKhoa('c2-7', 9)};

/** Khoảng sống của từng nhãn chữ ở Chương 2 (giây tuyệt đối). Thành phần vẽ dùng đúng các khoảng này; test đếm số nhãn cùng lúc (≤ 2) */
export type KhoangNhan = {tu: number; den: number};
const C21 = giayCuaCanh('c2-1');
const C22 = giayCuaCanh('c2-2');
const C23 = giayCuaCanh('c2-3');
const C24 = giayCuaCanh('c2-4');
const C25 = giayCuaCanh('c2-5');
const C26 = giayCuaCanh('c2-6');
const C27 = giayCuaCanh('c2-7');
export const NHAN_B2 = {
  nam1965: {tu: T21.nam - 0.1, den: T21.blumberg + 0.4},
  blumberg: {tu: T21.blumberg - 0.3, den: T21.mau + 0.4},
  khangNguyenUc: {tu: T21.gocKn - 0.2, den: C22.tu + 2.2},
  hbsag: {tu: T23.hbsag - 0.1, den: T23.xetNghiem + 1.0},
  nam1976: {tu: T24.n1976 - 0.1, den: T24.nobel - 0.2},
  nobel: {tu: T24.nobel - 0.1, den: C24.den - 0.1},
  tinhChe: {tu: T25.tinhChe - 0.1, den: T25.moDuong - 0.1},
  huyetTuong: {tu: T26.huyetTuong - 0.1, den: T26.n1981 + 1.2},
  nam1981: {tu: T26.n1981 - 0.1, den: T26.n1986 - 0.2},
  nam1986: {tu: T26.n1986 - 0.1, den: T26.nam + 1.6},
  namMen: {tu: T26.nam - 0.1, den: C26.den - 0.1},
  nam1965Dai: {tu: T27.tu - 0.1, den: T27.dauTien},
} satisfies Record<string, KhoangNhan>;
export const DANH_SACH_NHAN_B2: KhoangNhan[] = Object.values(NHAN_B2);

/* ============================== CHƯƠNG 4: NGÃ TƯ VÀ BẾP NHÀ ============================== */
export const KHUNG_CH4 = khungCuaCanh('c4-1').tu;
export const KHUNG_HET_CH4 = khungCuaCanh('c4-7').den;
export const HOME_NT = {x: 3000, y: 560};
/** Mặt đất (đường), đáy khung nhìn */
export const MAT_DAT = 880;
/** Cầu nhỏ qua suối: hai bờ, hai bóng hạt đậu, căn nhà nhỏ có ô cửa */
export const CAU = {x0: 780, x1: 1340, yMat: 800, cao: 70};
export const BONG_TRAI = {x: 520, y: MAT_DAT - 6};
export const BONG_PHAI = {x: 1560, y: MAT_DAT - 6};
export const NHA_NHO = {x: 1960, y: MAT_DAT, w: 260};
/** Bốn biển ở ngã tư: tâm cột, và tâm ngã tư */
export const NGA_TU = {x: 3010};
export const BIEN_X = [2350, 2720, 3320, 3680];
/** Con đường xanh "không lây": bắt đầu, kết thúc, sáu biểu tượng, vạch virus trượt qua */
export const DUONG_XANH = {x0: 3880, x1: 6520, y: 985};
export const ICON_X = [4300, 4700, 5100, 5500, 5900, 6250];
export const VACH_X = 5650;
/** Căn bếp (cắt ngang): tường trái có cửa, tường phải có cửa ra hiên */
export const BEP = {x0: 6560, x1: 8300};
export const BAN_AN = {x: 7400, y: 800, w: 760};
/** Bốn thành viên ngồi sau bàn (từ trái) kèm bé: x chân, tỉ lệ, màu */
export const NGUOI_BEP = [
  {ten: 'ong', x: 7090, co: 0.92, mau: '#9fc5e8'},
  {ten: 'ba', x: 7250, co: 0.8, mau: '#f0b6a2'},
  {ten: 'be', x: 7360, co: 0.52, mau: '#f2c063'},
  {ten: 'cha', x: 7520, co: 1.0, mau: '#c4d3a0'},
  {ten: 'me', x: 7670, co: 0.94, mau: '#c9b3e6'},
] as const;
export const TRAM_XN = {x: 8000, y: MAT_DAT};
/** Hiên nhà: cửa ra, đèn lồng, ô cửa sổ sáng đèn (cùng hình học với cảnh phòng xét nghiệm đầu Chương 5) */
export const CUA_RA = {x: 8300};
export const O_CUA = {x: 9500, y: 500, w: 440, h: 580};
/** Mốc ánh sáng ấm cuối chương: khung nhìn phủ kín màu này, khớp đầu Chương 5 */
export const MAU_AN_SANG = '#fff3d9';

export const T41 = {virus: tuKhoa('c4-1', 4), lay: tuKhoa('c4-1', 11), mau: tuKhoa('c4-1', 13), dich: tuKhoa('c4-1', 15), nhiem: tuKhoa('c4-1', 20), vao: tuKhoa('c4-1', 22), chuaNhiem: tuKhoa('c4-1', 26)};
export const T42 = {bon: tuKhoa('c4-2', 1), mot: tuKhoa('c4-2', 6), me: tuKhoa('c4-2', 8), sinh: tuKhoa('c4-2', 12), hai: tuKhoa('c4-2', 13), quanHe: tuKhoa('c4-2', 14), khongAnToan: tuKhoa('c4-2', 18)};
export const T43 = {ba: tuKhoa('c4-3', 0), kim: tuKhoa('c4-3', 3), bon: tuKhoa('c4-3', 10), dinh: tuKhoa('c4-3', 13), dao: tuKhoa('c4-3', 18), banChai: tuKhoa('c4-3', 20), xam: tuKhoa('c4-3', 29), khuyen: tuKhoa('c4-3', 30)};
export const T44 = {con: tuKhoa('c4-4', 0), khongLay: tuKhoa('c4-4', 3), khongLay2: tuKhoa('c4-4', 10), an: tuKhoa('c4-4', 13), uong: tuKhoa('c4-4', 15), chenDua: tuKhoa('c4-4', 19), batTay: tuKhoa('c4-4', 21), om: tuKhoa('c4-4', 23), hon: tuKhoa('c4-4', 24), ho: tuKhoa('c4-4', 25)};
/** Giây từng biểu tượng "không lây" bật (ăn, uống, chén đũa, bắt tay, ôm, ho/hắt hơi) */
export const T_ICON = [T44.an, T44.uong, T44.chenDua, T44.batTay, T44.om, T44.ho];
export const T45 = {mot: tuKhoa('c4-5', 0), anCom: tuKhoa('c4-5', 7), giaDinh: tuKhoa('c4-5', 9), omCon: tuKhoa('c4-5', 12), batTay: tuKhoa('c4-5', 14), khongAi: tuKhoa('c4-5', 18), xaLanh: tuKhoa('c4-5', 22)};
export const T46 = {nguoiThan: tuKhoa('c4-6', 0), xetNghiem: tuKhoa('c4-6', 6), vacxin: tuKhoa('c4-6', 10), mienDich: tuKhoa('c4-6', 14)};
export const T47 = {va: tuKhoa('c4-7', 0), nhiem: tuKhoa('c4-7', 3), khongPhai: tuKhoa('c4-7', 7), ai: tuKhoa('c4-7', 12), nhieu: tuKhoa('c4-7', 13), moiSinh: tuKhoa('c4-7', 18), gi: tuKhoa('c4-7', 24)};

const D41 = giayCuaCanh('c4-1');
const D42 = giayCuaCanh('c4-2');
const D43 = giayCuaCanh('c4-3');
const D44 = giayCuaCanh('c4-4');
const D45 = giayCuaCanh('c4-5');
const D46 = giayCuaCanh('c4-6');
const D47 = giayCuaCanh('c4-7');
/** Hết lời cảnh c4-7 (giây): sau đó là khoảng nghỉ không lời, máy quay tiến xuyên ô cửa */
export const T_HET_LOI_C47 = timelineEnd('c4-7');
function timelineEnd(id: string) {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return c.ketThuc;
}
/** Giây bắt đầu Chương 5 (khung = Math.round(giây x 30)): mọi hình Chương 4 hết ở khung KHUNG_HET_CH4 - 1 */
export const T_HET_CH4 = KHUNG_HET_CH4 / FPS;

export const NHAN_B4 = {
  mauDich: {tu: T41.mau - 0.1, den: T41.nhiem + 1.4},
  meSangCon: {tu: T42.me - 0.1, den: T42.hai + 0.1},
  tinhDuc: {tu: T42.quanHe - 0.1, den: D42.den + 0.8},
  kimTiem: {tu: T43.kim - 0.2, den: T43.bon - 0.1},
  dungCuMau: {tu: T43.dinh - 0.1, den: T43.dinh + 3.0},
  khongLay: {tu: T44.khongLay - 0.1, den: T44.khongLay2 + 1.4},
  hinhMinhHoa: {tu: T45.anCom - 0.1, den: T45.khongAi + 2.3},
  xetNghiem: {tu: T46.xetNghiem - 0.1, den: T46.vacxin - 0.05},
  vacxin: {tu: T46.vacxin - 0.1, den: D46.den + 0.2},
  khongLoi: {tu: T47.khongPhai - 0.5, den: T_HET_LOI_C47 + 0.5},
} satisfies Record<string, KhoangNhan>;
export const DANH_SACH_NHAN_B4: KhoangNhan[] = Object.values(NHAN_B4);
export const CANH_B4 = {D41, D42, D43, D44, D45, D46, D47};
export const CANH_B2 = {C21, C22, C23, C24, C25, C26, C27};
