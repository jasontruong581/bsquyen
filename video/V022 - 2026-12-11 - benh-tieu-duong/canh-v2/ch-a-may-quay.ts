/* Bố cục bàn giấy, mốc theo lời đọc và máy quay của khe A: Chương 0 "Mở đầu" (bàn giấy trong ánh đèn, kết bằng cách tờ giấy vẽ bếp lớn dần cho tới khi lấp kín khung, đúng khung đầu Chương 1)
   và Chương 8 "Kết" (tờ giấy con phố ban đêm co ra thành bàn giấy, dòng mực ba nghìn năm chạy tới "ngày nay", rồi các tờ giấy kể nốt ý kết). Toàn bộ là hàm thuần (giây tuyệt đối trong video) để có test.
   Toạ độ là toạ độ thế giới của lớp chủ thể (px ở độ phóng 1, khung 1920x1080); máy quay {x, y, z} theo the-gioi-math (makeCamera, tâm nhìn của lớp chủ thể). */
import {hermite, makeCamera, smooth, toScreen, type Cam, type CamKey, type Pt} from '../../src/dai/the-gioi';
import {HOME as HOME_BAN} from './ban-giay-hang';
import {chuongs, tuKhoa} from './moc-day-du';

export {HOME_BAN};
/** tờ giấy tranh (bếp, phố ban đêm) cùng tỉ lệ 1920x1080 nên 1500 x 843,75 */
export const TO_TRANH = {w: 1500, h: 843.75};
/** độ phóng làm tờ tranh 1500 px lấp đúng bề ngang khung 1920 */
export const Z_LAP_KHUNG = 1920 / TO_TRANH.w;

/** Khung (và giây) hết Chương 0 = đầu Chương 1. Khung cuối của Chương 0 là khung này trừ 1. */
const GIAY_HET_C0 = chuongs[1].start;
export const KHUNG_HET_C0 = Math.round(GIAY_HET_C0 * 30);
export const GIAY_KHUNG_CUOI_C0 = (KHUNG_HET_C0 - 1) / 30;

/** Trôi nhẹ liên tục của máy quay, tắt dần ở đoạn cuối để tờ tranh lấp khít khung */
const troiNhe = (t: number, hs: number): Pick<Cam, 'x' | 'y'> & {dz: number} => ({x: 6 * Math.sin(t * 0.8) * hs, y: 5.4 * Math.cos(t * 0.6) * hs, dz: 0.005 * Math.sin(t * 1.1) * hs});
const maySauTroi = (keys: CamKey[], tatTu: number, tatDen: number) => {
  const goc = makeCamera(keys, {troi: false});
  return (t: number): Cam => {
    const b = goc(t);
    const hs = 1 - smooth((t - tatTu) / Math.max(1e-6, tatDen - tatTu));
    const d = troiNhe(t, hs);
    return {x: b.x + d.x, y: b.y + d.y, z: b.z * (1 + d.dz)};
  };
};

/** Nội suy Hermite một chiều qua các mốc [giây, giá trị]; ngoài đoạn thì giữ giá trị mốc đầu/cuối (tăng đơn điệu khi các giá trị tăng, đủ cho vị trí đầu bút) */
export const noiSuy = (keys: [number, number][]) => {
  const ts = keys.map((k) => k[0]);
  const vs = keys.map((k) => k[1]);
  return (t: number) => {
    if (t <= ts[0]) return vs[0];
    if (t >= ts[ts.length - 1]) return vs[vs.length - 1];
    let i = 0;
    while (t >= ts[i + 1]) i++;
    return hermite(vs, ts, i, (t - ts[i]) / (ts[i + 1] - ts[i]));
  };
};

/* =========================== Chương 0 =========================== */
export const B0 = {
  giayCoi: {x: 700, y: 560, w: 1500, h: 330},
  /** dòng mực ba nghìn năm: từ mép phải giấy cói tới mép trái tờ lịch */
  duong: {x0: 1470, x1: 4300, y: 700},
  lich: {x: 4580, y: 520, w: 420, h: 520},
  be: {x: 5010, y: 770},
  ongTiem: {x: 5600, y: 640, goc: -28, s: 1.55},
  toTen: {x: 6900, y: 540, w: 1500, h: 820, goc: -1.2},
  tranhBep: {x: 8750, y: 540},
};

export const M0 = {
  /** giấy cói trải ra */
  traiTu: 0.2,
  traiDen: 3.4,
  nhanGiayCoi: tuKhoa('c0-1', 'Ai Cập'),
  /** nét mực chạy từ "hơn ba nghìn năm" tới "tháng một năm 1922" */
  mucTu: tuKhoa('c0-1', 'ba nghìn'),
  mucDen: tuKhoa('c0-2', '1922') - 0.2,
  nhanBaNghin: tuKhoa('c0-1', 'ba nghìn') + 0.3,
  lichHien: tuKhoa('c0-2', 'tháng') - 0.5,
  khoanhLich: tuKhoa('c0-2', '1922') + 0.1,
  toronto: tuKhoa('c0-2', 'Toronto'),
  be: tuKhoa('c0-2', 'cậu bé'),
  mui: tuKhoa('c0-2', 'mũi'),
  moiThu: tuKhoa('c0-2', 'mọi thứ'),
  doiXong: tuKhoa('c0-2', 'đổi') + 0.35,
  tenBenh: tuKhoa('c0-3', 'tiểu đường'),
  daiThao: tuKhoa('c0-3', 'đái'),
  haiChu: tuKhoa('c0-3', 'hai chữ'),
  /** cửa sổ trên tranh bếp sáng đèn lúc "để làm bạn sợ" */
  cuaSoSang: tuKhoa('c0-4', 'để làm'),
  cuaSoSangDen: tuKhoa('c0-4', 'sợ') + 0.2,
  /** từ lúc này tờ tranh lớn dần tới lấp kín khung */
  phongTu: tuKhoa('c0-4', 'Chỉ có'),
};

/** vị trí đầu bút (x thế giới) của dòng mực ở giây t */
export const dauMucC0 = noiSuy([
  [M0.mucTu, B0.duong.x0],
  [5.0, 2000],
  [6.0, 2640],
  [7.0, 3320],
  [8.0, 3900],
  [M0.mucDen, B0.duong.x1],
]);

const KHOA_C0: CamKey[] = [
  [0, 700, 540, 1.1],
  [3.0, 1250, 560, 1.08],
  [4.3, 1700, 620, 1.0],
  [5.6, 2400, 650, 0.98],
  [7.0, 3500, 640, 0.98],
  [8.2, 4150, 620, 1.05],
  [9.4, 4520, 580, 1.15],
  [10.9, 4600, 570, 1.2],
  [12.8, 4950, 640, 1.25],
  [13.9, 5450, 650, 1.42],
  [15.6, 5500, 650, 1.38],
  [16.5, 5700, 640, 1.25],
  [17.6, 6100, 620, 1.05],
  [19.2, 6650, 580, 0.95],
  [21.3, 6800, 560, 0.91],
  [23.3, 7000, 545, 0.95],
  [24.6, 7650, 560, 0.92],
  [26.3, 8600, 545, 0.92],
  [27.6, 8750, 540, 0.95],
  [29.6, 8750, 540, 1.08],
  [GIAY_KHUNG_CUOI_C0, 8750, 540, Z_LAP_KHUNG, 0],
];
export const mayC0 = maySauTroi(KHOA_C0, GIAY_KHUNG_CUOI_C0 - 2.2, GIAY_KHUNG_CUOI_C0 - 0.3);

/** Góc trái-trên và hệ số co (so với 1920 px) của tờ tranh trên màn hình, theo máy quay (lớp chủ thể): đúng cách PhanPho co cảnh vào tờ giấy */
export const khungTranh = (cam: Cam, tam: Pt) => {
  const goc = toScreen({x: tam.x - TO_TRANH.w / 2, y: tam.y - TO_TRANH.h / 2}, cam, 1, HOME_BAN);
  const dr = toScreen({x: tam.x + TO_TRANH.w / 2, y: tam.y + TO_TRANH.h / 2}, cam, 1, HOME_BAN);
  return {x: goc.x, y: goc.y, he: (dr.x - goc.x) / 1920, w: dr.x - goc.x, h: dr.y - goc.y};
};
/** tờ tranh có cắt vào khung 1920x1080 không (để khỏi dựng khi nằm ngoài) */
export const tranhTrongKhung = (cam: Cam, tam: Pt, le = 0) => {
  const k = khungTranh(cam, tam);
  return k.x < 1920 + le && k.x + k.w > -le && k.y < 1080 + le && k.y + k.h > -le;
};

/* =========================== Chương 8 =========================== */
const T8 = chuongs[8].start;
export const B8 = {
  giayCoi: {x: 2150, y: 640, w: 720, h: 300},
  duong: {x0: 2520, x1: 3950, y: 800},
  lich: {x: 3300, y: 560, w: 300, h: 380},
  tranhPho: {x: 4700, y: 540},
  toSoLieu: {x: 4700, y: 1560, w: 1250, h: 780},
  toGhiChu: {x: 4700, y: -440, w: 1100, h: 760},
};

export const M8 = {
  dauChuong: T8,
  nhanAiCap: T8 + 1.4,
  mucTu: tuKhoa('c8-1', 'người ta'),
  mocChia: tuKhoa('c8-1', 'insulin'),
  mucDen: tuKhoa('c8-2', 'tiểu đường'),
  nhanNgayNay: tuKhoa('c8-2', 'Ngày'),
  hangNguoi: tuKhoa('c8-3', 'mà là') - 0.5,
  dauHoi: tuKhoa('c8-3', 'không biết'),
  nguon: tuKhoa('c8-3', 'Theo'),
  hon4: tuKhoa('c8-3', 'hơn 4'),
  yeuTo: tuKhoa('c8-4', 'yếu tố'),
  khat: tuKhoa('c8-4', 'khát'),
  tieu: tuKhoa('c8-4', 'đi tiểu'),
  sut: tuKhoa('c8-4', 'sụt'),
  hoi: tuKhoa('c8-4', 'hãy hỏi'),
  xetNghiem: tuKhoa('c8-4', 'xét nghiệm'),
  khongLoi: tuKhoa('c8-5', 'không có lỗi'),
  khongDon: tuKhoa('c8-5', 'không đơn'),
};

/** vị trí đầu bút của dòng mực ở Chương 8 */
export const dauMucC8 = noiSuy([
  [M8.mucTu, B8.duong.x0],
  [M8.mocChia, 3300],
  [M8.mucDen + 0.1, B8.duong.x1],
]);

const u8 = (u: number) => T8 + u;
const KHOA_C8: CamKey[] = [
  [u8(0), 4700, 540, Z_LAP_KHUNG],
  [u8(1.3), 4380, 610, 1.1],
  [u8(2.9), 3000, 650, 0.8],
  [u8(5.6), 3080, 640, 0.82],
  [u8(8.0), 3650, 620, 0.9],
  [u8(10.6), 4300, 580, 1.0],
  [u8(12.8), 4700, 560, 1.1],
  [u8(14.3), 4700, 640, 1.04],
  [u8(16.2), 4520, 1500, 0.97],
  [u8(18.8), 4700, 1560, 1.01],
  [u8(21.0), 4850, 1550, 1.0],
  [u8(23.2), 4960, 1450, 1.0],
  [u8(25.9), 4560, -430, 0.98],
  [u8(28.6), 4700, -450, 1.02],
  [u8(31.5), 4880, -440, 1.02],
  [u8(33.0), 4950, -350, 1.04],
  [u8(35.3), 4700, 540, Z_LAP_KHUNG, 0],
  [u8(37.8), 4700, 540, Z_LAP_KHUNG * 1.07],
  [u8(44.1), 4700, 540, 0.46],
  [u8(47.0), 4700, 540, 0.42],
];
export const mayC8 = maySauTroi(KHOA_C8, 1e9, 1e9 + 1);

/** Máy quay BÊN TRONG tranh phố ban đêm (toạ độ phố tế bào), theo giây tuyệt đối; zoom vào hai ô cửa sổ lúc "không có lỗi, không đơn độc" */
export const mayPhoDem = makeCamera([
  [T8, 2650, 730, 0.86],
  [u8(14), 2750, 700, 0.9],
  [u8(28), 2800, 690, 0.98],
  [u8(33.5), 2800, 700, 1.0],
  [u8(37.2), 2790, 650, 1.3],
  [u8(44.1), 2790, 650, 1.22],
]);

/** Phần của một mốc tăng 0..1 trong [a, b] (làm mượt) */
export const tienMuot = (t: number, a: number, b: number) => smooth((t - a) / Math.max(1e-9, b - a));
