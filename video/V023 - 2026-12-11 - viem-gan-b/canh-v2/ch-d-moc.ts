/* Mốc, máy quay và nhãn của khe D (Chương 5 "Chẩn đoán" và Chương 6 "Xử lý và phòng ngừa"). Mọi giây là giây TUYỆT ĐỐI trong video,
   lấy từ lời đọc qua tuKhoa (không đặt giây tay). Chương 5: dãy trạm xét nghiệm ven phố buổi sáng, máy quay lia dọc, không cắt.
   Chương 6: "Phố gan ban ngày", máy quay đi dọc phố qua các trạm (vắc-xin, nôi, trạm thuốc, trạm theo dõi, ba cổng nhóm). */
import {makeCamera, nhanDongThoiToiDa, type CamKey, type KhoangNhan} from '../../src/dai/the-gioi/the-gioi-math';
import {CHU_D as C} from './chu-d';
import {canh, tuKhoa} from './moc-day-du';

const batDau = (id: string) => canh.find((c) => c.id === id)!.batDau;
const hetCanh = (id: string) => canh.find((c) => c.id === id)!.hetCanh;

export const GIAY_DAU_CH5 = batDau('c5-1');
export const GIAY_HET_CH5 = hetCanh('c5-8');
export const GIAY_DAU_CH6 = batDau('c6-1');
export const GIAY_HET_CH6 = hetCanh('c6-10');

export const HOME_D = {x: 960, y: 540};
export const Y_SAN = 800;

/* ============================ Chương 5: mốc theo lời ============================ */
export const T5 = {
  c51: batDau('c5-1'),
  c52: batDau('c5-2'),
  c53: batDau('c5-3'),
  c54: batDau('c5-4'),
  c55: batDau('c5-5'),
  c56: batDau('c5-6'),
  c57: batDau('c5-7'),
  c58: batDau('c5-8'),
  // c5-1: ống mẫu hạ xuống giá
  xet: tuKhoa('c5-1', 'xét'),
  mau: tuKhoa('c5-1', 'máu'),
  // c5-2: HBsAg
  ba: tuKhoa('c5-2', 'ba'),
  hbsag: tuKhoa('c5-2', 'HBsAg'),
  duong: tuKhoa('c5-2', 'dương'),
  dangCo: tuKhoa('c5-2', 'đang có virus'),
  lay: tuKhoa('c5-2', 'lây'),
  // c5-3: anti-HBs
  antiHbs: tuKhoa('c5-3', 'anti-HBs'),
  daKhoiBenh: tuKhoa('c5-3', 'đã khỏi'),
  baoVe: tuKhoa('c5-3', 'bảo vệ'),
  // c5-4: anti-HBc
  antiHbc: tuKhoa('c5-4', 'anti-HBc'),
  duong4: tuKhoa('c5-4', 'dương'),
  tung: tuKhoa('c5-4', 'từng hoặc'),
  nguoiChi: tuKhoa('c5-4', 'người chỉ'),
  vacxin4: tuKhoa('c5-4', 'vắc-xin'),
  khongCo: tuKhoa('c5-4', 'không có'),
  // c5-5: cổng ba đèn
  moi: tuKhoa('c5-5', 'mỗi'),
  xetNghiem5: tuKhoa('c5-5', 'xét nghiệm'),
  cauHoi: tuKhoa('c5-5', 'câu hỏi'),
  khacNhau: tuKhoa('c5-5', 'khác nhau'),
  xemCung: tuKhoa('c5-5', 'xem cùng'),
  dangNhiem5: tuKhoa('c5-5', 'đang nhiễm'),
  daKhoi5: tuKhoa('c5-5', 'đã khỏi'),
  vacxinMien: tuKhoa('c5-5', 'đã có miễn'),
  chuaMien: tuKhoa('c5-5', 'chưa có miễn'),
  // c5-6: ba thiết bị
  dangNhiem6: tuKhoa('c5-6', 'đang nhiễm'),
  doLuong: tuKhoa('c5-6', 'đo lượng'),
  hbv: tuKhoa('c5-6', 'HBV'),
  thuMen: tuKhoa('c5-6', 'thử men'),
  tebao: tuKhoa('c5-6', 'tế bào'),
  sieuAm: tuKhoa('c5-6', 'siêu âm'),
  // c5-7: tuổi và thai kỳ
  cdc: tuKhoa('c5-7', 'CDC'),
  tu18: tuKhoa('c5-7', 'từ'),
  motLan: tuKhoa('c5-7', 'một lần'),
  phuNu: tuKhoa('c5-7', 'phụ nữ'),
  thai: tuKhoa('c5-7', 'thai'),
  // c5-8: ngã rẽ
  chuaMien8: tuKhoa('c5-8', 'chưa có miễn'),
  tuVan: tuKhoa('c5-8', 'tư vấn'),
  tiem8: tuKhoa('c5-8', 'tiêm'),
  dangNhiem8: tuKhoa('c5-8', 'đang nhiễm'),
  khongPhai: tuKhoa('c5-8', 'không phải'),
  dauCham: tuKhoa('c5-8', 'dấu chấm'),
  luc: tuKhoa('c5-8', 'lúc'),
  theoDoi8: tuKhoa('c5-8', 'theo dõi'),
};

/** Vị trí ngang (toạ độ thế giới) của các trạm Chương 5 */
export const X5 = {phong: 760, tram1: 1700, tram2: 2700, tram3: 3700, cong: 4800, binh: 6000, dongHo: 6700, sieuAm: 7400, bien18: 8300, bienThai: 9200, nga: 10000};

/** Cửa sổ chuyển 4→5: tường nhà có ô cửa, máy quay xuyên qua ô cửa vào phòng (xem ch-d-cua-so.tsx) */
export const CUA_SO = {tu: T5.c51 + 0.12, dai: 1.5};

/* ---------- 4 khách qua cổng ba đèn: thứ tự theo lời; trạng thái đèn theo bảng CDC (cdc.gov/hepatitis-b/hcp/diagnosis-testing) ----------
   Đèn: [HBsAg, anti-HBs, anti-HBc] (true = dương tính, đèn sáng). Bốn dòng của bảng dùng cho video: nhiễm (HBsAg+, anti-HBc+, anti-HBs-),
   đã khỏi tự nhiên (HBsAg-, anti-HBc+, anti-HBs+), miễn dịch do vắc-xin (HBsAg-, anti-HBc-, anti-HBs+), dễ nhiễm (cả ba âm tính). */
export type KhachCong = {ten: 'dangNhiem' | 'daKhoi' | 'vacxin' | 'chua'; den: [boolean, boolean, boolean]; tu: number; nhan: string};
export const KHACH_CONG: KhachCong[] = [
  {ten: 'dangNhiem', den: [true, false, true], tu: T5.dangNhiem5, nhan: C.d_dangNhiem},
  {ten: 'daKhoi', den: [false, true, true], tu: T5.daKhoi5, nhan: C.d_daKhoi},
  {ten: 'vacxin', den: [false, true, false], tu: T5.vacxinMien, nhan: C.d_mienDichVacxin},
  {ten: 'chua', den: [false, false, false], tu: T5.chuaMien, nhan: C.d_chuaMienDich},
];

/* ============================ Chương 6: mốc theo lời ============================ */
export const T6 = {
  c61: batDau('c6-1'),
  c62: batDau('c6-2'),
  c63: batDau('c6-3'),
  c64: batDau('c6-4'),
  c65: batDau('c6-5'),
  c66: batDau('c6-6'),
  c67: batDau('c6-7'),
  c68: batDau('c6-8'),
  c69: batDau('c6-9'),
  c610: batDau('c6-10'),
  // c6-1
  tiem1: tuKhoa('c6-1', 'tiêm'),
  vacxin1: tuKhoa('c6-1', 'vắc-xin'),
  du: tuKhoa('c6-1', 'đủ các mũi'),
  mui: tuKhoa('c6-1', 'mũi'),
  baoVe1: tuKhoa('c6-1', 'bảo vệ'),
  dayDu: tuKhoa('c6-1', 'đầy đủ'),
  // c6-2
  soSinh: tuKhoa('c6-2', 'sơ sinh'),
  to: tuKhoa('c6-2', 'tổ chức'),
  lieuDau: tuKhoa('c6-2', 'liều đầu'),
  som: tuKhoa('c6-2', 'càng sớm'),
  trongVong: tuKhoa('c6-2', 'trong vòng'),
  so24: tuKhoa('c6-2', '24'),
  // c6-3
  tiem3: tuKhoa('c6-3', 'tiêm'),
  hai: tuKhoa('c6-3', 'hai'),
  ba3: tuKhoa('c6-3', 'ba'),
  cachNhau: tuKhoa('c6-3', 'cách nhau'),
  itNhat: tuKhoa('c6-3', 'ít nhất'),
  so4: tuKhoa('c6-3', '4'),
  lieuDau3: tuKhoa('c6-3', 'liều đầu'),
  ngan: tuKhoa('c6-3', 'ngăn'),
  layTu: tuKhoa('c6-3', 'lây từ'),
  // c6-4
  nguoiMe: tuKhoa('c6-4', 'người mẹ'),
  bacSi4: tuKhoa('c6-4', 'bác sĩ'),
  bienPhap: tuKhoa('c6-4', 'biện pháp'),
  baoVeBe: tuKhoa('c6-4', 'bảo vệ'),
  ngaySau: tuKhoa('c6-4', 'ngay sau sinh'),
  thuocMe: tuKhoa('c6-4', 'thuốc kháng'),
  khiCan4: tuKhoa('c6-4', 'khi cần'),
  // c6-5
  nguoiLon: tuKhoa('c6-5', 'người lớn'),
  hoiBacSi: tuKhoa('c6-5', 'hỏi'),
  cdc: tuKhoa('c6-5', 'CDC'),
  tu19: tuKhoa('c6-5', '19'),
  so60: tuKhoa('c6-5', '60'),
  nguyCo: tuKhoa('c6-5', 'nguy'),
  // c6-6 (NGHIÊM)
  khongPhaiAi: tuKhoa('c6-6', 'không phải ai'),
  cungCan: tuKhoa('c6-6', 'cũng cần'),
  bacSi6: tuKhoa('c6-6', 'bác sĩ'),
  xetNghiem6: tuKhoa('c6-6', 'xét nghiệm'),
  khiCan6: tuKhoa('c6-6', 'khi cần'),
  thuocKv: tuKhoa('c6-6', 'thuốc kháng'),
  giamLuong: tuKhoa('c6-6', 'giảm lượng'),
  giamNguyCo: tuKhoa('c6-6', 'giảm nguy'),
  // c6-7
  kiemSoat: tuKhoa('c6-7', 'kiểm soát'),
  nhungThuong: tuKhoa('c6-7', 'nhưng'),
  chuaChua: tuKhoa('c6-7', 'chưa chữa'),
  khongNen: tuKhoa('c6-7', 'không nên'),
  hoi7: tuKhoa('c6-7', 'hỏi'),
  // c6-8 (NGHIÊM)
  dinhKy: tuKhoa('c6-8', 'định kỳ'),
  keCa: tuKhoa('c6-8', 'kể cả'),
  hiepHoi: tuKhoa('c6-8', 'hiệp hội'),
  khuyenCao8: tuKhoa('c6-8', 'khuyến cáo'),
  sieuAm8: tuKhoa('c6-8', 'siêu âm'),
  xnMau8: tuKhoa('c6-8', 'xét nghiệm máu'),
  afp: tuKhoa('c6-8', 'AFP'),
  khoang: tuKhoa('c6-8', 'khoảng'),
  motLan8: tuKhoa('c6-8', 'một lần'),
  // c6-9 (NGHIÊM)
  nhomCan: tuKhoa('c6-9', 'nhóm cần'),
  xoGan: tuKhoa('c6-9', 'xơ gan'),
  moiTuoi: tuKhoa('c6-9', 'mọi tuổi'),
  nam: tuKhoa('c6-9', 'nam trên'),
  nu: tuKhoa('c6-9', 'nữ trên'),
  vung: tuKhoa('c6-9', 'vùng bệnh'),
  chauA: tuKhoa('c6-9', 'châu'),
  nguoiThan: tuKhoa('c6-9', 'người thân'),
  bacMot: tuKhoa('c6-9', 'bậc một'),
  // c6-10
  sieuAm10: tuKhoa('c6-10', 'siêu âm'),
  boSot: tuKhoa('c6-10', 'bỏ sót'),
  kem: tuKhoa('c6-10', 'kèm'),
  mau10: tuKhoa('c6-10', 'máu'),
  aiThuoc: tuKhoa('c6-10', 'ai thuộc'),
  quyetDinh: tuKhoa('c6-10', 'quyết định'),
};

/** Vị trí ngang các trạm Chương 6 (mặt đất y = Y_SAN) */
export const X6 = {
  tiem: 700,
  dongHo: 1180,
  noi: 1760,
  lich: 1480,
  me: 2900,
  hopNoi: 3250,
  ke: 3560,
  bien19: 4100,
  bien60: 4850,
  phongKham: 5560,
  nhaA: 6150,
  nhaB: 6650,
  binhVirus: 7150,
  hopThuoc: 7550,
  lichTreo: 8220,
  manHinh: 8850,
  ongMau: 9200,
  cong1: 9900,
  cong2: 10700,
  cong3: 11500,
  ketThuc: 12300,
};

/* ============================ nhãn: một nguồn cho cảnh và test (sống 1,5-3 giây, tối đa 2 cùng lúc) ============================ */
export type NhanD = KhoangNhan & {id: string; text: string};
const nhan = (id: string, text: string, tu: number, den: number): NhanD => ({id, text, tu, den});

const KHACH_NHAN = KHACH_CONG.map((k, i) => nhan(`khach${i}`, k.nhan, k.tu - 0.05, i + 2 < KHACH_CONG.length ? KHACH_CONG[i + 2].tu - 0.1 : T5.c56 + 0.45));

export const NHAN5: NhanD[] = [
  nhan('xetNghiemMau', C.d_xetNghiemMau, T5.xet - 0.1, T5.c52 - 0.15),
  nhan('hbsag', C.d_hbsag, T5.hbsag, T5.duong - 0.1),
  nhan('dangCoVirus', C.d_dangCoVirus, T5.dangCo, T5.c53 - 0.2),
  nhan('antiHbs', C.d_antiHbs, T5.antiHbs, T5.daKhoiBenh - 0.2),
  nhan('khoiHoacVacxin', C.d_khoiHoacVacxin, T5.daKhoiBenh, T5.c54 - 0.2),
  nhan('antiHbc', C.d_antiHbc, T5.antiHbc, T5.tung - 0.2),
  nhan('tungHoacDang', C.d_tungHoacDang, T5.tung, T5.nguoiChi + 0.55),
  nhan('chiVacxin', C.d_chiVacxinKhongCo, T5.vacxin4, T5.c55 - 0.2),
  nhan('minhHoa5', C.d_hinhMinhHoa, T5.xemCung - 0.2, T5.dangNhiem5 + 0.7),
  ...KHACH_NHAN,
  nhan('hbvDna', C.d_hbvDna, T5.hbv, T5.thuMen + 0.3),
  nhan('menGan', C.d_menGan, T5.thuMen + 0.1, T5.sieuAm - 0.1),
  nhan('sieuAmGan', C.d_sieuAmGan, T5.sieuAm, T5.c57 + 1.0),
  nhan('minhHoa7', C.d_hinhMinhHoa, T5.c57 + 0.2, T5.cdc + 0.55),
  nhan('nguonCdc5', C.d_nguonCdc, T5.cdc, T5.tu18 + 0.35),
  nhan('tu18', C.d_tu18Tuoi, T5.tu18 + 0.1, T5.phuNu - 0.1),
  nhan('thaiKy', C.d_thaiKy, T5.thai - 0.15, T5.c58 - 0.1),
  nhan('minhHoa8', C.d_hinhMinhHoa, T5.c58 + 0.1, T5.tuVan - 0.1),
  nhan('chuaMien8', C.d_chuaMienDich, T5.chuaMien8, T5.tiem8 + 1.0),
  nhan('vacxin8', C.d_vacxin, T5.tiem8 + 0.1, T5.dangNhiem8 + 1.4),
  nhan('dangNhiem8', C.d_dangNhiem, T5.dangNhiem8, T5.dauCham + 1.0),
  nhan('theoDoi8', C.d_theoDoi, T5.theoDoi8, T5.c58 + 9.8),
];

export const NHAN6: NhanD[] = [
  nhan('vacxin1', C.d_vacxin, T6.vacxin1, T6.du + 0.1),
  nhan('duCacMui', C.d_duCacMui, T6.du, T6.baoVe1 + 0.8),
  nhan('nguonWho', C.d_nguonWho, T6.to, T6.lieuDau + 1.2),
  nhan('so24', C.d_24Gio, T6.so24, T6.c63 + 0.5),
  nhan('it4Tuan', C.d_it4Tuan, T6.itNhat, T6.lieuDau3 + 0.5),
  nhan('minhHoa4', C.d_hinhMinhHoa, T6.c64 + 0.1, T6.bacSi4 + 1.4),
  nhan('baoVeSauSinh', C.d_baoVeNgaySauSinh, T6.baoVeBe + 0.4, T6.thuocMe - 0.1),
  nhan('khiCan4', C.d_khiCan, T6.thuocMe + 0.1, T6.c65 - 0.2),
  nhan('minhHoa5', C.d_hinhMinhHoa, T6.c65 + 0.2, T6.cdc - 0.1),
  nhan('nguonCdc', C.d_nguonCdc, T6.cdc, T6.c66 - 0.2),
  nhan('tuoi19', C.d_tuoi19Den59, T6.tu19 - 0.2, T6.so60 - 0.4),
  nhan('tuoi60', C.d_tuoi60, T6.so60 - 0.2, T6.c66 - 0.2),
  nhan('bacSiChiDinh', C.d_bacSiChiDinh, T6.bacSi6, T6.khiCan6 + 0.6),
  nhan('thuocKv', C.d_thuocKhangVirus, T6.thuocKv, T6.giamNguyCo + 0.9),
  nhan('kiemSoat', C.d_kiemSoat, T6.kiemSoat, T6.khongNen - 0.15),
  nhan('hoiBacSi7', C.d_hoiBacSiTruocKhiNgung, T6.khongNen, T6.c68 - 0.15),
  nhan('nguonAasld', C.d_nguonAasld, T6.hiepHoi, T6.sieuAm8 - 0.2),
  nhan('sieuAmAfp', C.d_sieuAmAfp, T6.sieuAm8, T6.khoang - 0.1),
  nhan('khoang6', C.d_khoang6Thang, T6.khoang, T6.c69 + 0.35),
  nhan('minhHoa9', C.d_hinhMinhHoa, T6.c69 + 0.1, T6.xoGan + 0.5),
  nhan('xoGan', C.d_xoGanMoiTuoi, T6.xoGan, T6.nam + 0.4),
  nhan('nam40', C.d_nam40Nu50, T6.nam, T6.chauA - 0.45),
  nhan('vung', C.d_vungBenhPhoBien, T6.vung, T6.nguoiThan - 0.55),
  nhan('nguoiThan', C.d_nguoiThanBacMot, T6.nguoiThan, T6.c610 - 0.2),
];

export const toiDaNhan = (ds: NhanD[]) => nhanDongThoiToiDa(ds);

/* ============================ máy quay ============================ */
/** Chương 5: lia dọc dãy trạm xét nghiệm, một dòng chảy liên tục (cú đầu bắt đầu gần ô cửa rồi lùi ra) */
export const KEYS5: CamKey[] = [
  [T5.c51, 760, 590, 1.34],
  [T5.c51 + 2.8, 790, 580, 1.14],
  [T5.c52 - 0.3, 900, 585, 1.1],
  [T5.c52 + 1.8, 1600, 580, 1.26],
  [T5.hbsag + 0.4, 1700, 570, 1.34],
  [T5.c53 - 0.2, 1790, 575, 1.3],
  [T5.c53 + 1.6, 2560, 580, 1.2],
  [T5.c53 + 3.0, 2700, 575, 1.34],
  [T5.c54 - 0.3, 2780, 575, 1.3],
  [T5.c54 + 1.6, 3560, 580, 1.24],
  [T5.c54 + 3.2, 3700, 575, 1.36],
  [T5.c55 - 0.4, 3790, 575, 1.3],
  [T5.c55 + 1.5, 4620, 575, 1.14],
  [T5.c55 + 3.9, 4780, 565, 1.24],
  [T5.c56 - 0.5, 4900, 560, 1.16],
  [T5.c56 + 1.4, 5820, 575, 1.22],
  [T5.c56 + 2.4, 5960, 575, 1.36],
  [T5.c56 + 4.6, 6060, 575, 1.34],
  [T5.c56 + 5.3, 6650, 575, 1.34],
  [T5.c56 + 7.0, 6760, 575, 1.34],
  [T5.c56 + 8.3, 7380, 575, 1.32],
  [T5.c57 - 0.2, 7450, 575, 1.28],
  [T5.c57 + 1.0, 8000, 575, 1.12],
  [T5.c57 + 3.5, 8300, 570, 1.2],
  [T5.c57 + 5.5, 8500, 570, 1.12],
  [T5.c57 + 7.0, 9150, 570, 1.2],
  [T5.c58 - 0.2, 9300, 570, 1.12],
  [T5.c58 + 1.0, 9800, 570, 1.06],
  [T5.c58 + 3.5, 10250, 560, 1.0],
  [T5.c58 + 6.5, 10700, 555, 0.96],
  [GIAY_HET_CH5, 10950, 555, 0.92],
];
const cam5Goc = makeCamera(KEYS5);
/** Nhịp lắc chậm (ngang và độ phóng lệch pha 90 độ, chu kỳ 4,6 giây) để không cửa sổ 2 giây nào đứng yên, kể cả khi dừng ở một trạm. */
export const LAC_D = {chuKy: 4.6, ngang: 70, zoom: 0.06};
const lac = (goc: (t: number) => {x: number; y: number; z: number}) => (t: number) => {
  const b = goc(t);
  const w = (2 * Math.PI * t) / LAC_D.chuKy;
  return {x: b.x + LAC_D.ngang * Math.sin(w), y: b.y, z: b.z * (1 + LAC_D.zoom * Math.cos(w))};
};
export const cam5 = lac(cam5Goc);

/** Chương 6: đi dọc phố ban ngày qua các trạm */
export const KEYS6: CamKey[] = [
  [T6.c61, 540, 560, 1.12],
  [T6.tiem1 + 0.4, 700, 560, 1.34],
  [T6.dayDu + 0.2, 780, 560, 1.34],
  [T6.c62 - 0.1, 880, 560, 1.2],
  [T6.c62 + 1.4, 1520, 560, 1.2],
  [T6.lieuDau + 0.2, 1680, 560, 1.36],
  [T6.so24, 1620, 560, 1.28],
  [T6.c63 + 0.4, 1760, 560, 1.34],
  [T6.itNhat + 0.2, 1960, 560, 1.3],
  [T6.layTu + 0.6, 1880, 560, 1.4],
  [T6.c64 + 0.2, 2200, 560, 1.2],
  [T6.nguoiMe + 0.8, 2900, 560, 1.3],
  [T6.baoVeBe + 0.5, 3140, 560, 1.34],
  [T6.thuocMe + 0.7, 3480, 560, 1.34],
  [T6.c65 - 0.1, 3560, 560, 1.2],
  [T6.nguoiLon + 2.0, 4050, 560, 1.1],
  [T6.cdc + 0.8, 4200, 560, 1.12],
  [T6.so60 - 0.2, 4780, 560, 1.12],
  [T6.c66 - 0.2, 5150, 560, 1.12],
  [T6.c66 + 1.4, 5650, 560, 1.06],
  [T6.bacSi6 + 1.0, 6180, 560, 1.18],
  [T6.thuocKv + 0.4, 6420, 560, 1.28],
  [T6.c67 - 0.1, 6600, 560, 1.22],
  [T6.kiemSoat + 0.8, 7100, 565, 1.26],
  [T6.khongNen + 0.3, 7450, 565, 1.3],
  [T6.c68 - 0.1, 7800, 565, 1.16],
  [T6.dinhKy + 0.5, 8300, 565, 1.22],
  [T6.sieuAm8 - 0.4, 8700, 565, 1.28],
  [T6.afp + 0.6, 8980, 565, 1.3],
  [T6.c69 - 0.1, 9400, 565, 1.14],
  [T6.xoGan + 0.1, 9900, 565, 1.2],
  [T6.nam + 0.3, 10700, 565, 1.2],
  [T6.nguoiThan - 0.4, 11450, 565, 1.2],
  [T6.c610 - 0.1, 11900, 565, 1.1],
  [T6.boSot + 0.4, 12260, 565, 1.2],
  [T6.mau10 + 0.6, 12320, 560, 1.22],
  [T6.quyetDinh + 0.3, 12320, 540, 1.04],
  [GIAY_HET_CH6, 12400, 540, 0.98],
];
export const cam6 = lac(makeCamera(KEYS6));
