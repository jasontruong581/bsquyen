/* Mốc, máy quay và nhãn của khe D (Chương 6 và 7). Mọi giây là giây TUYỆT ĐỐI trong video, lấy từ lời đọc qua tuKhoa (không đặt tay).
   Chương 6 "Một ngày trên con phố": máy quay đi dọc phố từ bếp tới phòng khám (tọa độ thế giới của Phố tế bào, xem the-gioi-pho.tsx).
   Chương 7 (ngoại lệ có chủ ý): máy quay gần như đứng, trôi 1-2% để vẫn có thị sai nhẹ, vì là thông tin cấp cứu. */
import {makeCamera, nhanDongThoiToiDa, type CamKey, type KhoangNhan} from '../../src/dai/the-gioi/the-gioi-math';
import {CHU_D as C} from './chu-d';
import {canh, tuKhoa} from './moc-day-du';

const batDau = (id: string) => canh.find((c) => c.id === id)!.batDau;
const hetCanh = (id: string) => canh.find((c) => c.id === id)!.hetCanh;
export const GIAY_DAU_CH6 = batDau('c6-1');
export const GIAY_HET_CH6 = hetCanh('c6-9');
export const GIAY_DAU_CH7 = batDau('c7-1');
export const GIAY_HET_CH7 = hetCanh('c7-9');

/* ---------- Chương 6: mốc theo lời ---------- */
export const T6 = {
  // c6-1, c6-2: bếp
  keHoach: tuKhoa('c6-1', 'kế hoạch'),
  nguoiBenh: tuKhoa('c6-2', 'người bệnh'),
  doRieng: tuKhoa('c6-2', 'đồ'),
  doNgot: tuKhoa('c6-2', 'đồ', 1),
  ngot: tuKhoa('c6-2', 'ngọt'),
  mienLa: tuKhoa('c6-2', 'miễn'),
  keHoach2: tuKhoa('c6-2', 'kế hoạch'),
  phanNho: tuKhoa('c6-2', 'phần'),
  // c6-3: công viên
  haiLa: tuKhoa('c6-3', 'hai'),
  vanDong: tuKhoa('c6-3', 'vận'),
  itNhat: tuKhoa('c6-3', 'ít nhất'),
  so150: tuKhoa('c6-3', '150'),
  muc: tuKhoa('c6-3', 'mức'),
  diBo: tuKhoa('c6-3', 'đi bộ'),
  // c6-4, c6-5: tủ thuốc
  baLa: tuKhoa('c6-4', 'ba'),
  thuoc: tuKhoa('c6-4', 'thuốc'),
  type1: tuKhoa('c6-4', 'type'),
  insulin: tuKhoa('c6-4', 'insulin'),
  tuy: tuKhoa('c6-4', 'tuỵ'),
  type2: tuKhoa('c6-4', 'type', 1),
  bacSi: tuKhoa('c6-4', 'bác'),
  tungNguoi: tuKhoa('c6-4', 'từng'),
  coThe: tuKhoa('c6-5', 'có thể'),
  khongCoNghia: tuKhoa('c6-5', 'không có nghĩa'),
  thatBai: tuKhoa('c6-5', 'thất bại'),
  tienTrien: tuKhoa('c6-5', 'tiến triển'),
  // c6-6: theo dõi
  bonLa: tuKhoa('c6-6', 'bốn'),
  hba1c: tuKhoa('c6-6', 'HbA1c'),
  duoi7: tuKhoa('c6-6', 'dưới'),
  caThe: tuKhoa('c6-6', 'cá'),
  hoi: tuKhoa('c6-6', 'hỏi'),
  rieng: tuKhoa('c6-6', 'riêng'),
  // c6-7: lịch khám
  khamDinhKy: tuKhoa('c6-7', 'khám'),
  mat: tuKhoa('c6-7', 'mắt'),
  than: tuKhoa('c6-7', 'thận'),
  banChan: tuKhoa('c6-7', 'bàn'),
  huyetAp: tuKhoa('c6-7', 'huyết áp'),
  moMau: tuKhoa('c6-7', 'mỡ'),
  // c6-8: thuyên giảm
  thuyenGiam: tuKhoa('c6-8', 'thuyên'),
  hba1cXuong: tuKhoa('c6-8', 'HbA1c'),
  xuongDuoi: tuKhoa('c6-8', 'xuống'),
  ngung: tuKhoa('c6-8', 'ngưng'),
  nhung: tuKhoa('c6-8', 'nhưng'),
  khoiHan: tuKhoa('c6-8', 'khỏi'),
  vanCan: tuKhoa('c6-8', 'vẫn'),
  // c6-9: phòng khám
  bacSi9: tuKhoa('c6-9', 'bác'),
  tiemChung: tuKhoa('c6-9', 'tiêm'),
  thaiKy: tuKhoa('c6-9', 'thai'),
  thuocLa: tuKhoa('c6-9', 'thuốc'),
  hoanCanh: tuKhoa('c6-9', 'hoàn'),
};

/* ---------- Chương 7: mốc theo lời ---------- */
export const T7 = {
  haiTinhHuong: tuKhoa('c7-1', 'hai'),
  thuNhat: tuKhoa('c7-2', 'thứ'),
  haDuong: tuKhoa('c7-2', 'hạ'),
  duoi70: tuKhoa('c7-2', '70'),
  dauHieu: tuKhoa('c7-2', 'dấu'),
  run: tuKhoa('c7-2', 'run'),
  voMoHoi: tuKhoa('c7-2', 'vã'),
  doi: tuKhoa('c7-2', 'đói'),
  bonChon: tuKhoa('c7-2', 'bồn'),
  luLan: tuKhoa('c7-2', 'lú'),
  tim: tuKhoa('c7-2', 'tim'),
  conTinh: tuKhoa('c7-3', 'còn'),
  dung15: tuKhoa('c7-3', '15'),
  cho15: tuKhoa('c7-3', '15', 1),
  doLai: tuKhoa('c7-3', 'đo'),
  vanDuoi: tuKhoa('c7-3', 'vẫn'),
  lapLai: tuKhoa('c7-3', 'lặp'),
  uuTien: tuKhoa('c7-4', 'ưu'),
  tranh: tuKhoa('c7-4', 'tránh'),
  beo: tuKhoa('c7-4', 'béo'),
  dam: tuKhoa('c7-4', 'đạm'),
  luLanNang: tuKhoa('c7-5', 'lú'),
  khongUong: tuKhoa('c7-5', 'không'),
  batTinh: tuKhoa('c7-5', 'bất'),
  daLa: tuKhoa('c7-5', 'đó', 1),
  goiCapCuu: tuKhoa('c7-6', 'gọi'),
  so115: tuKhoa('c7-6', '115'),
  glucagon: tuKhoa('c7-6', 'glucagon'),
  huongDan: tuKhoa('c7-6', 'hướng'),
  thuHai: tuKhoa('c7-7', 'thứ'),
  toanCeton: tuKhoa('c7-7', 'nhiễm'),
  dauHieuCao: tuKhoa('c7-7', 'dấu'),
  khat: tuKhoa('c7-7', 'khát'),
  tieu: tuKhoa('c7-7', 'đi'),
  buonNon: tuKhoa('c7-7', 'buồn'),
  tho: tuKhoa('c7-7', 'thở'),
  denCapCuu: tuKhoa('c7-8', 'đến'),
  so300: tuKhoa('c7-8', '300'),
  troLen: tuKhoa('c7-8', 'trở'),
  nonNhieu: tuKhoa('c7-8', 'nôn'),
  khongGiu: tuKhoa('c7-8', 'không'),
  khiOm: tuKhoa('c7-9', 'ốm'),
  theoDoi: tuKhoa('c7-9', 'theo'),
  uong: tuKhoa('c7-9', 'uống'),
  hoi: tuKhoa('c7-9', 'hỏi'),
};

/* ---------- nhãn: một nguồn cho cả cảnh và test (mỗi nhãn sống 1,5-3 giây, tối đa 2 nhãn cùng lúc) ---------- */
export type NhanD = KhoangNhan & {id: string; text: string};
const nhan = (id: string, text: string, tu: number, dai = 1.8): NhanD => ({id, text, tu, den: tu + dai});

export const NHAN6: NhanD[] = [
  nhan('keHoachAn', C.keHoachAn, T6.keHoach - 0.1, 2.6),
  nhan('phanNho', C.phanNho, T6.phanNho, 2.2),
  nhan('hinhMinhHoa', C.hinhMinhHoa, T6.vanDong + 0.2, 2.35),
  nhan('insulin', C.insulin, T6.insulin, 1.9),
  nhan('thuocTheoNguoi', C.thuocTheoNguoi, T6.bacSi + 0.1, 2.4),
  nhan('hba1c', C.bienMucTieu.dong1, T6.hba1c, 1.7),
  nhan('mucTieuRieng', C.mucTieuRieng, T6.rieng - 1.1, 2.6),
  nhan('mat', C.mucKham.mat, T6.mat, 1.5),
  nhan('than', C.mucKham.than, T6.than, 1.5),
  nhan('banChan', C.mucKham.banChan, T6.banChan, 1.5),
  nhan('huyetAp', C.mucKham.huyetAp, T6.huyetAp, 1.45),
  nhan('moMau', C.mucKham.moMau, T6.moMau, 1.6),
  nhan('thuyenGiam', C.thuyenGiam, T6.thuyenGiam, 2),
  nhan('tiemChung', C.loiKhuyen.tiemChung, T6.tiemChung, 1.4),
  nhan('thaiKy', C.loiKhuyen.thaiKy, T6.thaiKy, 1.35),
  nhan('thuocLa', C.loiKhuyen.thuocLa, T6.thuocLa + 0.3, 1.6),
];
/** biển/bảng nổi trong thế giới (cũng tính là một nhãn khi đo): 150 phút, mục tiêu HbA1c, cảnh báo nhẹ */
export const BIEN6: NhanD[] = [
  {id: 'bien150', text: C.bien150.dong1, tu: T6.so150 - 0.1, den: T6.diBo + 2.6},
  {id: 'bienMucTieu', text: C.bienMucTieu.dong2, tu: T6.duoi7 - 0.2, den: T6.rieng - 1.15},
  {id: 'bienCanhBao', text: C.bienCanhBao.dong1, tu: T6.nhung + 0.2, den: T6.tiemChung - 0.1},
];

const NHAN7_THO: NhanD[] = [
  nhan('tieuDe1', C.thap, T7.haiTinhHuong + 0.3, 3),
  nhan('tieuDe2', C.caoNon.dong1, T7.haiTinhHuong + 0.9, 2.5),
  nhan('duoi70', C.duoi70, T7.duoi70 - 0.4, 6.4),
  nhan('run', C.dauHieuThap.run, T7.run, 1.4),
  nhan('voMoHoi', C.dauHieuThap.voMoHoi, T7.voMoHoi, 1.4),
  nhan('doi', C.dauHieuThap.doiBonChon, T7.doi, 1.2),
  nhan('luLan', C.dauHieuThap.luLan, T7.luLan, 1.2),
  nhan('tim', C.dauHieuThap.timDapNhanh, T7.tim, 1.7),
  nhan('glucose', C.glucose, T7.uuTien, 3.4),
  nhan('beoDam', C.beoDam, T7.tranh, 3.6),
  nhan('luLanNang', C.nangDau.luLan, T7.luLanNang, 1.5),
  nhan('khongUong', C.nangDau.khongUong, T7.khongUong, 1.5),
  nhan('batTinh', C.nangDau.batTinh, T7.batTinh, 1.4),
  nhan('thapNang', C.thapNang, T7.daLa, 3.2),
  nhan('goiCapCuu', C.goiCapCuu, T7.goiCapCuu, 2.6),
  nhan('glucagon', C.glucagon, T7.glucagon, 1.7),
  nhan('huongDan', C.huongDan, T7.huongDan, 2),
  nhan('toanCeton', C.toanCeton, T7.toanCeton, 2.6),
  nhan('khat', C.dauHieuCao.khat, T7.khat, 1.7),
  nhan('tieu', C.dauHieuCao.tieu, T7.tieu, 1.6),
  nhan('non', C.dauHieuCao.non, T7.buonNon, 1.8),
  nhan('tho', C.dauHieuCao.tho, T7.tho, 1.9),
  nhan('phongCapCuu', C.phongCapCuu, T7.denCapCuu, 3.2),
  nhan('nonNhieu', C.nonNhieu, T7.nonNhieu, 2.4),
  nhan('doDuong', C.viecKhiOm.doDuong, T7.theoDoi, 1.9),
  nhan('uongNuoc', C.viecKhiOm.uongNuoc, T7.uong, 1.2),
  nhan('hoiBacSi', C.viecKhiOm.hoiBacSi, T7.hoi, 2.1),
];
/** Các nhãn dùng chung một chỗ trên bảng thì nhãn trước nhường ngay khi nhãn sau bắt đầu (đúng như cảnh vẽ) */
const nhuong = (ds: NhanD[], ids: string[], cuoi = Infinity): NhanD[] =>
  ds.map((n) => {
    const i = ids.indexOf(n.id);
    if (i < 0) return n;
    const ke = i + 1 < ids.length ? ds.find((d) => d.id === ids[i + 1])!.tu - 0.05 : cuoi;
    return {...n, den: Math.min(n.den, ke)};
  });
const NHOM7 = [
  ['run', 'voMoHoi', 'doi', 'luLan', 'tim'],
  ['luLanNang', 'khongUong', 'batTinh'],
  ['khat', 'tieu', 'non', 'tho'],
  ['doDuong', 'uongNuoc', 'hoiBacSi'],
];
export const NHAN7: NhanD[] = NHOM7.reduce((ds, ids) => nhuong(ds, ids), NHAN7_THO).map((n) => {
  if (n.id === 'duoi70') return {...n, den: T7.run - 0.05};
  if (n.id === 'beoDam') return {...n, den: Math.min(n.den, T7.luLanNang - 0.05)};
  if (n.id === 'tho') return {...n, den: Math.min(n.den, T7.denCapCuu - 0.05)};
  return n;
});


export const toiDaNhan = (ds: NhanD[]) => nhanDongThoiToiDa(ds);

/* ---------- máy quay Chương 6 ---------- */
export const HOME6 = {x: 1500, y: 700};
/** Vị trí các trạm trên phố (toạ độ thế giới, mặt đất y = 680) */
export const TRAM = {
  bep: -1500,
  congVien: -300,
  thuoc: 1160,
  theoDoi: 1700,
  tuLanh: 2150,
  nha: 2500,
  phongKham: 3760,
};

/** người đi bộ: vị trí ngang theo giây (c6-3), đi đều rồi dừng ở cuối công viên */
export const X_NGUOI_DI = (t: number) => {
  const a = T6.haiLa - 0.3;
  const b = T6.diBo + 1.0;
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return -1000 + 1580 * u;
};

const t6 = GIAY_DAU_CH6;
export const KEYS6: CamKey[] = [
  [t6, -1540, 430, 1.58],
  [T6.keHoach + 0.6, -1520, 440, 1.5],
  [T6.nguoiBenh + 0.5, -1500, 450, 1.38],
  [T6.mienLa + 0.4, -1450, 470, 1.3],
  [T6.haiLa + 0.3, -1250, 500, 1.32],
  [T6.itNhat, -450, 520, 1.3],
  [T6.diBo + 0.5, 470, 530, 1.36],
  [T6.thuoc + 0.9, 1090, 470, 1.62],
  [T6.type2 + 0.4, 1150, 450, 1.76],
  [T6.coThe, 1170, 440, 1.86],
  [T6.tienTrien + 0.4, 1230, 440, 2.0],
  [T6.bonLa + 0.4, 1700, 440, 1.78],
  [T6.duoi7, 1700, 440, 1.9],
  [T6.rieng + 0.4, 1710, 440, 2.0],
  [T6.khamDinhKy - 0.3, 2160, 290, 1.95],
  [T6.moMau + 0.6, 2165, 285, 2.08],
  [T6.thuyenGiam + 0.3, 2700, 540, 1.0],
  [T6.xuongDuoi, 2800, 520, 0.95],
  [T6.nhung + 0.6, 2900, 520, 0.9],
  [T6.bacSi9 + 0.3, 3050, 500, 0.95],
  [T6.tiemChung + 0.4, 3560, 470, 1.32],
  [GIAY_HET_CH6, 3730, 460, 1.5],
];
const may6Goc = makeCamera(KEYS6);
/** Máy quay Chương 6: mốc + một nhịp lắc chậm (ngang và độ phóng lệch pha 90 độ, chu kỳ 4,6 giây) để không cửa sổ 2 giây nào đứng yên, kể cả khi dừng ở một gian hàng. */
export const LAC6 = {chuKy: 4.6, ngang: 80, zoom: 0.06};
export const may6 = (t: number) => {
  const b = may6Goc(t);
  const w = (2 * Math.PI * t) / LAC6.chuKy;
  return {x: b.x + LAC6.ngang * Math.sin(w), y: b.y, z: b.z * (1 + LAC6.zoom * Math.cos(w))};
};

/* ---------- máy quay Chương 7: gần như đứng ---------- */
export const HOME7 = {x: 960, y: 540};
export const KEYS7: CamKey[] = [
  [GIAY_DAU_CH7, 960, 540, 1.0],
  [T7.thuNhat + 4, 968, 538, 1.006],
  [T7.cho15, 972, 534, 1.01],
  [T7.glucagon, 962, 538, 1.013],
  [T7.thuHai, 956, 540, 1.01],
  [T7.so300, 950, 544, 1.014],
  [GIAY_HET_CH7, 956, 541, 1.016],
];
export const may7 = makeCamera(KEYS7, {troi: {px: 2.5, zoom: 0.002}});
