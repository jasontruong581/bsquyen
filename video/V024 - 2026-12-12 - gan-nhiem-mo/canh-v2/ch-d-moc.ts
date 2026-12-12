/* Mốc, vị trí trạm, máy quay và nhãn của khe D V024 (Chương 5 "Chẩn đoán", Chương 6 "Xử lý và phòng ngừa"). Mọi giây là giây TUYỆT ĐỐI trong video,
   lấy từ lời đọc qua tuKhoa (không đặt giây tay; số thứ tự chữ trong cảnh, tra bảng lời của timeline). Chương 5: dãy trạm xét nghiệm ven phố, máy quay lia dọc, không cắt.
   Chương 6: "Phố gan ban ngày", máy quay đi dọc phố qua các trạm lối sống, kho mỡ của các nhà vơi dần. Một nguồn cho cảnh và test: nhãn ở NHAN5/NHAN6 (vẽ bằng NhanNoi). */
import {makeCamera, nhanDongThoiToiDa, type CamKey, type KhoangNhan} from '../../src/dai/the-gioi/the-gioi-math';
import {CHU_D as C} from './chu-d';
import {canh, tuKhoa} from './moc-day-du';

const batDau = (id: string) => canh.find((c) => c.id === id)!.batDau;
const hetCanh = (id: string) => canh.find((c) => c.id === id)!.hetCanh;
const w = tuKhoa; // w('c5-2', 7): giây của chữ thứ 7 trong cảnh

export const GIAY_DAU_CH5 = batDau('c5-1');
export const GIAY_HET_CH5 = hetCanh('c5-8');
export const GIAY_DAU_CH6 = batDau('c6-1');
export const GIAY_HET_CH6 = hetCanh('c6-10');

export const HOME_D = {x: 960, y: 540};
export const Y_SAN = 800;

/* ============================ Chương 5 ============================ */
export const T5 = {
  c51: batDau('c5-1'),
  c52: batDau('c5-2'),
  c53: batDau('c5-3'),
  c54: batDau('c5-4'),
  c55: batDau('c5-5'),
  c56: batDau('c5-6'),
  c57: batDau('c5-7'),
  c58: batDau('c5-8'),
  hetC58: hetCanh('c5-8'),
  // c5-1: "...qua xét nghiệm máu và chẩn đoán hình ảnh"
  xet: w('c5-1', 13),
  mau: w('c5-1', 15),
  chan: w('c5-1', 17),
  // c5-2: "Xét nghiệm máu có thể cho thấy men gan tăng. Nhưng men gan bình thường chưa chắc là gan không sao."
  men: w('c5-2', 7),
  tang: w('c5-2', 9),
  nhung2: w('c5-2', 10),
  chuaChac: w('c5-2', 15),
  // c5-3: "Siêu âm gan thường thấy được mỡ trong gan. Nhưng siêu âm thường không cho biết gan có viêm hay xơ hoá hay không."
  mo3: w('c5-3', 6),
  nhung3: w('c5-3', 9),
  viem3: w('c5-3', 18),
  // c5-4: "Một việc bác sĩ cần đánh giá là gan có xơ hoá hay chưa. Bước đầu, họ có thể dùng điểm số tính từ xét nghiệm máu thường quy, gọi là FIB-4."
  xo4: w('c5-4', 10),
  buocDau: w('c5-4', 14),
  diemSo: w('c5-4', 20),
  xetNghiem4: w('c5-4', 24),
  goi: w('c5-4', 29),
  fib4: w('c5-4', 31),
  // c5-5: "Nếu cần xem kỹ hơn, có thể đo độ xơ cứng gan bằng một loại siêu âm đặc biệt. Kỹ thuật này không cần mổ."
  xem5: w('c5-5', 2),
  do5: w('c5-5', 7),
  xoCung5: w('c5-5', 9),
  sieuAm5: w('c5-5', 15),
  ky5: w('c5-5', 19),
  // c5-6: "Không phải ai cũng cần... Bác sĩ cân nhắc nếu bạn có tiểu đường type 2, hoặc béo bụng kèm thêm yếu tố nguy cơ chuyển hoá."
  bacSi6: w('c5-6', 10),
  tieuDuong6: w('c5-6', 17),
  beoBung6: w('c5-6', 22),
  // c5-7: "Sinh thiết gan chỉ dành cho một số trường hợp bác sĩ thấy cần. Đó là cách duy nhất để chứng minh viêm gan nhiễm mỡ và đánh giá mức độ nặng."
  sinh7: w('c5-7', 0),
  do7: w('c5-7', 14),
  viem7: w('c5-7', 22),
  // c5-8: "Nếu kết quả cho thấy gan nhiễm mỡ, đó không phải dấu chấm hết. Đó là lúc bắt đầu chăm sóc gan cùng bác sĩ."
  gan8: w('c5-8', 5),
  khongPhai8: w('c5-8', 9),
  luc8: w('c5-8', 16),
  cham8: w('c5-8', 19),
};

/** Vị trí ngang (toạ độ thế giới) của các trạm Chương 5, cách nhau 1000 để máy quay có đủ thời gian đi giữa hai cảnh */
export const X5 = {phong: 760, men: 1760, sieuAm: 2760, fib: 3760, xoCung: 4760, bien: 6000, sinhThiet: 7310, cuoi: 8310};

/** Cửa sổ chuyển 4→5: tường nhà có ô cửa, máy quay xuyên ô cửa vào phòng xét nghiệm (ch-d-cua-so.tsx) */
export const CUA_SO = {tu: T5.c51 + 0.12, dai: 1.5};

/* ============================ Chương 6 ============================ */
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
  // c6-1: "Chăm sóc gan nhiễm mỡ bắt đầu từ lối sống: ăn uống, vận động và cân nặng."
  an1: w('c6-1', 10),
  van1: w('c6-1', 12),
  can1: w('c6-1', 15),
  // c6-2: "Với người thừa cân, giảm cân giúp gan. Giảm khoảng 3 đến 5% cân nặng có thể giảm mỡ trong gan. Giảm 7 đến 10% có thể giúp giảm cả viêm."
  thuaCan2: w('c6-2', 2),
  giam2: w('c6-2', 8),
  so3: w('c6-2', 10),
  so5: w('c6-2', 12),
  mo2: w('c6-2', 18),
  giam2b: w('c6-2', 21),
  so7: w('c6-2', 22),
  so10: w('c6-2', 24),
  viem2: w('c6-2', 30),
  // c6-3: "Hãy giảm từ từ. Giảm cân quá nhanh, hoặc thiếu dinh dưỡng, có thể làm bệnh gan nặng hơn."
  tuTu3: w('c6-3', 2),
  nhanh3: w('c6-3', 7),
  // c6-4: "Về ăn uống, các hướng dẫn khuyên ăn theo kiểu Địa Trung Hải, hạn chế thực phẩm chế biến sẵn và tránh đồ uống có đường."
  dia4: w('c6-4', 10),
  han4: w('c6-4', 13),
  san4: w('c6-4', 19),
  tranh4: w('c6-4', 21),
  // c6-5: "Về vận động, nên hướng tới trên 150 phút mỗi tuần ở mức vừa phải, như đi bộ nhanh. Vận động có lợi ngay cả khi chưa giảm được cân."
  so150: w('c6-5', 7),
  di5: w('c6-5', 16),
  loi5: w('c6-5', 22),
  // c6-6: "Với rượu bia, người có gan nhiễm mỡ được khuyên nên hạn chế. Nếu đã có xơ hoá hoặc xơ gan, bác sĩ thường dặn bỏ hẳn rượu bia."
  ruou6: w('c6-6', 1),
  han6: w('c6-6', 11),
  xoHoa6: w('c6-6', 16),
  bo6: w('c6-6', 25),
  // c6-7: "Bạn cũng không cần kiêng khem quá khắt khe. Thỉnh thoảng ăn một chút món mình thích vẫn được, miễn là điều độ. Riêng rượu bia, ..."
  kiengKhem7: w('c6-7', 4),
  thinhThoang7: w('c6-7', 9),
  dieuDo7: w('c6-7', 21),
  rieng7: w('c6-7', 23),
  // c6-8: "Kiểm soát tiểu đường, huyết áp và mỡ máu cùng bác sĩ cũng là một phần chăm sóc gan, và bảo vệ cả tim mạch."
  duong8: w('c6-8', 2),
  huyetAp8: w('c6-8', 4),
  moMau8: w('c6-8', 7),
  chamSoc8: w('c6-8', 16),
  tim8: w('c6-8', 23),
  // c6-9: "Còn thuốc thì sao? Hiện không có thuốc thần kỳ nào chữa gan nhiễm mỡ cho mọi người. Có cần dùng thuốc hay không là do bác sĩ quyết định, ... Ăn uống và vận động vẫn là nền tảng."
  thuoc9: w('c6-9', 1),
  hien9: w('c6-9', 4),
  co9: w('c6-9', 18),
  bacSi9: w('c6-9', 26),
  sau9: w('c6-9', 30),
  an9: w('c6-9', 39),
  van9: w('c6-9', 42),
  nen9: w('c6-9', 46),
  // c6-10: "Đừng tự mua thuốc hay thảo dược để chữa gan nhiễm mỡ, vì một số thảo dược có thể làm gan tổn thương thêm. Hãy hỏi bác sĩ trước."
  dung10: w('c6-10', 0),
  thaoDuoc10: w('c6-10', 5),
  mot10: w('c6-10', 13),
  hay10: w('c6-10', 24),
  hoi10: w('c6-10', 25),
  hetC610: hetCanh('c6-10'),
};

/** Vị trí ngang các trạm Chương 6 (mặt đất y = Y_SAN), đặt sát nhau vừa đủ để máy quay đi mượt giữa hai cảnh */
export const X6 = {
  bep: 700,
  giay: 1250,
  can: 1800,
  bien3: 2700,
  bien7: 3600,
  thang: 4400,
  doc: 4950,
  rauCa: 5300,
  hop: 5750,
  ly1: 6200,
  chayTu: 6600,
  chayDen: 7500,
  dongHo: 7800,
  lyXa: 8450,
  banAn: 9200,
  nganDuong: 9700,
  gan8: 10250,
  tim8: 10800,
  phongKham: 11250,
  ke: 11800,
  an9: 12300,
  van9: 12600,
  can9: 12900,
  lo: 13400,
  nhaCuoi: [14000, 14350, 14700],
};

/* ============================ nhãn: một nguồn cho cảnh và test ============================ */
export type NhanD = KhoangNhan & {id: string; text: string; x: number; y: number; co: number; rong?: number; kieu: 'noi' | 'bien' | 'cd'};
const nhan = (id: string, text: string, tu: number, den: number, x: number, y: number, co: number, rong?: number, kieu: NhanD['kieu'] = 'noi'): NhanD => ({id, text, tu, den, x, y, co, rong, kieu});

export const NHAN5: NhanD[] = [
  nhan('xetNghiemMau', C.d_xetNghiemMau, T5.xet - 0.1, T5.chan + 0.7, X5.phong - 60, 226, 52),
  nhan('hinhAnh', C.d_chanDoanHinhAnh, T5.chan - 0.15, T5.c52 + 0.02, X5.phong + 390, 226, 48),
  nhan('menGan', C.d_menGan, T5.men - 0.1, T5.nhung2 + 1.7, X5.men, 226, 56),
  nhan('thayMo', C.d_thayMoChuaXoHoa, T5.mo3 - 0.1, T5.c54 - 0.45, X5.sieuAm, 170, 48, 640),
  nhan('fib4', C.d_fib4, T5.goi - 0.15, T5.c55 - 0.1, X5.fib, 226, 68),
  nhan('doXoCung', C.d_doDoXoCungGan, T5.do5 - 0.1, T5.ky5 + 0.7, X5.xoCung, 226, 52),
  // hai biển ở lối vào trạm (vẽ bằng biển gỗ, chữ nằm trong biển): kieu 'bien'
  nhan('bienTieuDuong', C.d_tieuDuongType2, T5.tieuDuong6 - 0.3, T5.c57 - 0.1, X5.bien - 550, 0, 46, undefined, 'bien'),
  nhan('bienBeoBung', C.d_beoBungYeuTo, T5.beoBung6 - 0.3, T5.c57 - 0.1, X5.bien + 550, 0, 40, undefined, 'bien'),
  nhan('nguonChauAu5', C.d_nguonChauAu2024, T5.tieuDuong6 - 0.3, T5.c57 - 0.15, 0, 0, 30, undefined, 'cd'),
  nhan('sinhThiet', C.d_sinhThiet, T5.sinh7 - 0.1, T5.sinh7 + 3.2, X5.sinhThiet - 110, 226, 58),
  nhan('chamSoc', C.d_batDauChamSoc, T5.luc8 - 0.1, T5.hetC58 - 0.6, X5.cuoi, 232, 58),
];

/** Phòng nên có thẻ "Hình minh họa" cho cảnh có hạt đậu (không có ở Chương 5: hai bàn tay nét mực, không người) */
export const NHAN6: NhanD[] = [
  nhan('anUong', C.d_anUong, T6.an1 - 0.1, T6.can1 - 0.01, X6.bep, 252, 56),
  nhan('vanDong', C.d_vanDong, T6.van1 - 0.1, T6.can1 + 0.7, X6.giay, 252, 56),
  nhan('canNang', C.d_canNang, T6.can1 + 0.02, T6.c62 + 0.6, X6.can, 252, 56),
  nhan('bien3', C.d_giam3den5, T6.giam2 - 0.1, T6.c63 - 0.1, X6.bien3, 0, 46, undefined, 'bien'),
  nhan('bien7', C.d_giam7den10, T6.giam2b - 0.1, T6.c63 - 0.1, X6.bien7, 0, 44, undefined, 'bien'),
  nhan('nguonNiddk', C.d_nguonNiddkChauAu, T6.giam2 - 0.1, T6.c63 - 0.25, 0, 0, 30, undefined, 'cd'),
  nhan('tuTu', C.d_tuTu, T6.tuTu3 - 0.1, T6.nhanh3 - 0.05, X6.thang, 330, 66),
  nhan('diaTrungHai', C.d_diaTrungHai, T6.dia4 - 0.3, T6.han4 + 0.65, X6.rauCa, 380, 46, 430),
  nhan('hanCheCheBien', C.d_hanCheCheBien, T6.han4 - 0.05, T6.tranh4 + 0.1, X6.hop, 380, 46, 430),
  nhan('tranhDoUong', C.d_tranhDoUongDuong, T6.tranh4 - 0.05, T6.c65 - 0.05, X6.ly1, 380, 46, 430),
  nhan('150Phut', C.d_150Phut, T6.so150 - 0.15, T6.di5 + 0.7, X6.dongHo - 330, 380, 56),
  nhan('hanCheRuou', C.d_hanCheRuouBia, T6.han6 - 0.3, T6.bo6 - 0.8, X6.lyXa, 390, 56),
  nhan('dieuDo', C.d_dieuDo, T6.dieuDo7 - 0.2, T6.rieng7 + 1.5, X6.banAn, 330, 66),
  nhan('thuocHoiBacSi', C.d_thuocHoiBacSi, T6.co9 - 0.2, T6.sau9 + 1.6, X6.ke, 290, 54),
];

export const toiDaNhan = (ds: NhanD[]) => nhanDongThoiToiDa(ds);

/* ============================ máy quay ============================ */
/** Nhịp lắc chậm (ngang và độ phóng lệch pha 90 độ, chu kỳ 4,6 giây) để không cửa sổ 2 giây nào đứng yên, kể cả khi dừng ở một trạm. */
export const LAC_D = {chuKy: 4.6, ngang: 60, zoom: 0.05};
const lac = (goc: (t: number) => {x: number; y: number; z: number}) => (t: number) => {
  const b = goc(t);
  const wv = (2 * Math.PI * t) / LAC_D.chuKy;
  return {x: b.x + LAC_D.ngang * Math.sin(wv), y: b.y, z: b.z * (1 + LAC_D.zoom * Math.cos(wv))};
};

/** Chương 5: lia dọc dãy trạm xét nghiệm, một dòng chảy liên tục. Mỗi trạm: tới khoảng 0,5 giây sau đầu cảnh, ở lại tới 2 giây trước cảnh kế. */
export const KEYS5: CamKey[] = [
  [T5.c51, X5.phong, 545, 1.34],
  [T5.c51 + 1.8, X5.phong + 20, 540, 1.2],
  [T5.c52 + 0.5, X5.men, 540, 1.3],
  [T5.c53 - 2.2, X5.men + 30, 540, 1.28],
  [T5.c53 + 0.5, X5.sieuAm, 540, 1.3],
  [T5.c54 - 2.2, X5.sieuAm + 30, 540, 1.26],
  [T5.c54 + 0.5, X5.fib, 540, 1.28],
  [T5.fib4 + 0.2, X5.fib + 30, 540, 1.3],
  [T5.c55 + 0.35, X5.xoCung, 540, 1.3],
  [T5.c56 - 1.8, X5.xoCung + 30, 540, 1.26],
  [T5.c56 + 0.8, X5.bien, 540, 1.1],
  [T5.c57 - 2.0, X5.bien + 30, 540, 1.12],
  [T5.c57 + 0.7, X5.sinhThiet, 540, 1.28],
  [T5.c58 - 2.0, X5.sinhThiet + 30, 540, 1.26],
  [T5.c58 + 0.9, X5.cuoi, 540, 1.3],
  [T5.c58 + 5.5, X5.cuoi + 30, 535, 1.24],
  [GIAY_HET_CH5, X5.cuoi + 50, 530, 1.12],
];
export const cam5 = lac(makeCamera(KEYS5));

/** Chương 6: đi dọc phố ban ngày qua các trạm */
export const KEYS6: CamKey[] = [
  [T6.c61, 1130, 545, 1.12],
  [T6.c62 - 0.3, 1480, 540, 1.1],
  [T6.c62 + 1.8, X6.bien3, 540, 1.2],
  [T6.so5 + 0.4, X6.bien3 + 160, 540, 1.2],
  [T6.giam2b + 0.3, X6.bien7 - 80, 540, 1.2],
  [T6.c63 - 0.2, X6.bien7 + 130, 540, 1.2],
  [T6.c63 + 1.4, X6.thang - 40, 540, 1.24],
  [T6.c64 - 0.3, X6.thang + 220, 540, 1.2],
  [T6.dia4 - 0.6, X6.rauCa + 330, 540, 1.16],
  [T6.san4, X6.hop + 40, 540, 1.16],
  [T6.c65 - 0.1, X6.ly1 - 120, 540, 1.14],
  [T6.so150 + 0.3, X6.chayTu + 400, 540, 1.16],
  [T6.di5 + 1.0, X6.dongHo - 100, 540, 1.2],
  [T6.c66 - 0.5, X6.dongHo + 330, 540, 1.16],
  [T6.han6, X6.lyXa + 20, 540, 1.2],
  [T6.c67 - 0.3, X6.lyXa + 350, 540, 1.16],
  [T6.thinhThoang7, X6.banAn + 80, 540, 1.24],
  [T6.c68 - 0.3, X6.banAn + 520, 540, 1.1],
  [T6.huyetAp8, X6.gan8 - 90, 540, 1.16],
  [T6.c69 - 0.2, X6.gan8 + 60, 540, 1.14],
  [T6.thuoc9 + 1.4, X6.phongKham + 30, 540, 1.18],
  [T6.co9, X6.ke - 160, 540, 1.2],
  [T6.sau9 + 0.2, X6.ke - 130, 540, 1.2],
  [T6.an9 - 0.5, X6.van9, 540, 1.24],
  [T6.c610 - 0.1, X6.van9 + 380, 540, 1.2],
  [T6.dung10 + 1.5, X6.lo, 540, 1.28],
  [T6.mot10 + 2.2, X6.lo + 60, 540, 1.28],
  [T6.hoi10 + 0.3, X6.lo + 280, 540, 1.2],
  [T6.hetC610 - 1.7, X6.nhaCuoi[1], 535, 1.12],
  [GIAY_HET_CH6, X6.nhaCuoi[1] + 40, 530, 1.06],
];
export const cam6 = lac(makeCamera(KEYS6));
